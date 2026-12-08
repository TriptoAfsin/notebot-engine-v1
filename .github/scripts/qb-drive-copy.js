// Copies a question-bank submission into the level's question-bank Drive folder.
//
// WHY: every NoteBot surface students actually use (v1 bot + web app, the website's Q-Bank page,
// the Android app) sends them to one shared Drive folder per level. A QB that only exists in v2's
// question_banks table, or only in the contributor's own Drive, is invisible to them - which is
// how 20 QBs were "published" and thanked for while no student could find them (Dec 2026).
//
// HOW: Drive is reached through the n8n webhook `notebot-drive-proxy`, which holds the NoteBot
// Google Drive OAuth login (the runner has no Google credentials of its own). The proxy only
// allows GET/POST on drive/v3 `about` and `files`, and never touches permissions: copies inherit
// the level folder's "anyone with the link" sharing.
//
// Layout written: <Level N folder>/<year folder>/<"Subject (Name, DEPT-batch)">
//   - a Drive folder submission becomes a folder of copied files (sub-folders kept, 3 deep)
//   - a single Drive file becomes one copied file with that name
// Re-running is safe: an existing destination folder/file with the same name is reused, and a
// file already copied into a destination folder is not copied twice.
//
// Env: NOTEBOT_DRIVE_PROXY_URL, NOTEBOT_DRIVE_PROXY_KEY

const FOLDER_MIME = "application/vnd.google-apps.folder";
const SHORTCUT_MIME = "application/vnd.google-apps.shortcut";
const API = "https://www.googleapis.com/drive/v3";

/** The per-level QB folders the apps link to (same IDs as notebot-web-v2 Q_BANK_FOLDERS). */
const LEVEL_QB_FOLDERS = {
  1: "1Fu7l9FBq3gdWUKNnTix6RibLvy3e25Ra",
  2: "1KZvgEL3f1kDY54H5Ha218l7yZfPn6jM6",
  3: "1mbygPQPSEDkP6NoRxJxJATWI8aBgzxsZ",
  4: "17QQ6mXUYe3FL7sf4VMzdBBkRbJAId0VT",
};

const configured = () => Boolean(process.env.NOTEBOT_DRIVE_PROXY_URL && process.env.NOTEBOT_DRIVE_PROXY_KEY);

async function drive(method, path, body) {
  const res = await fetch(process.env.NOTEBOT_DRIVE_PROXY_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-NoteBot-Proxy-Key": process.env.NOTEBOT_DRIVE_PROXY_KEY },
    body: JSON.stringify({ method, url: API + path, body }),
  });
  if (!res.ok) throw new Error(`drive proxy HTTP ${res.status}`);
  const out = await res.json();
  if (!out || out.status >= 400) {
    const msg = out?.body?.error?.message || JSON.stringify(out?.body || out).slice(0, 160);
    throw new Error(`drive ${method} ${path.split("?")[0]} -> ${out?.status}: ${msg}`);
  }
  return out.body;
}

const q = (s) => encodeURIComponent(s);
const lit = (s) => String(s).replace(/\\/g, "\\\\").replace(/'/g, "\\'");
const ALL = "supportsAllDrives=true&includeItemsFromAllDrives=true";

/** { kind: 'file'|'folder', id } for a Drive link, or null for anything else (Dropbox, text...). */
function driveSource(url) {
  const s = String(url || "");
  if (!/drive\.google\.com|docs\.google\.com/.test(s)) return null;
  const folder = s.match(/\/folders\/([\w-]{10,})/);
  if (folder) return { kind: "folder", id: folder[1] };
  const file = s.match(/\/d\/([\w-]{10,})/) || s.match(/[?&]id=([\w-]{10,})/);
  return file ? { kind: "file", id: file[1] } : null;
}

async function listChildren(parentId) {
  const out = [];
  let pageToken = "";
  do {
    const body = await drive(
      "GET",
      `/files?q=${q(`'${parentId}' in parents and trashed=false`)}&fields=${q("nextPageToken,files(id,name,mimeType)")}` +
        `&pageSize=1000&${ALL}${pageToken ? `&pageToken=${q(pageToken)}` : ""}`
    );
    out.push(...(body.files || []));
    pageToken = body.nextPageToken || "";
  } while (pageToken);
  return out;
}

async function findChild(parentId, name, folderOnly) {
  const cond = `'${parentId}' in parents and trashed=false and name='${lit(name)}'` + (folderOnly ? ` and mimeType='${FOLDER_MIME}'` : "");
  const body = await drive("GET", `/files?q=${q(cond)}&fields=${q("files(id,name,mimeType)")}&${ALL}`);
  return (body.files || [])[0] || null;
}

async function ensureFolder(parentId, name) {
  const existing = await findChild(parentId, name, true);
  if (existing) return existing.id;
  const made = await drive("POST", `/files?fields=id&supportsAllDrives=true`, { name, mimeType: FOLDER_MIME, parents: [parentId] });
  return made.id;
}

/** The year folder inside a level folder, matching that level's existing naming ("🟦2025" vs "2025"). */
const yearCache = new Map();
async function yearFolder(level, year) {
  const key = `${level}:${year}`;
  if (yearCache.has(key)) return yearCache.get(key);
  const levelId = LEVEL_QB_FOLDERS[level];
  if (!levelId) throw new Error(`no QB folder for level ${level}`);
  const folders = (await listChildren(levelId)).filter((f) => f.mimeType === FOLDER_MIME);
  const yearOf = (n) => (String(n).match(/(?:^|\D)(20\d{2})\s*$/) || [])[1];
  let id = folders.find((f) => yearOf(f.name) === String(year))?.id;
  if (!id) {
    // Borrow the prefix of the level's newest year folder so the new one sorts and looks the same.
    const latest = folders.filter((f) => yearOf(f.name)).sort((a, b) => yearOf(b.name) - yearOf(a.name))[0];
    const prefix = latest ? latest.name.slice(0, latest.name.lastIndexOf(yearOf(latest.name))) : "";
    id = await ensureFolder(levelId, `${prefix}${year}`);
  }
  yearCache.set(key, id);
  return id;
}

/** @returns {{ copied: number, present: number }} files newly copied / files the destination now holds */
async function copyFolderContents(srcId, destId, depth) {
  const have = new Set((await listChildren(destId)).map((f) => `${f.mimeType === FOLDER_MIME ? "d" : "f"}:${f.name}`));
  let copied = 0, present = 0;
  for (const f of await listChildren(srcId)) {
    if (f.mimeType === SHORTCUT_MIME) continue;
    if (f.mimeType === FOLDER_MIME) {
      if (depth >= 3) continue;
      const sub = await ensureFolder(destId, f.name);
      const r = await copyFolderContents(f.id, sub, depth + 1);
      copied += r.copied;
      present += r.present;
      continue;
    }
    present++;
    if (have.has(`f:${f.name}`)) continue;
    await drive("POST", `/files/${f.id}/copy?fields=id&supportsAllDrives=true`, { name: f.name, parents: [destId] });
    copied++;
  }
  return { copied, present };
}

/**
 * Copy one submission into its level's QB folder.
 * @returns {{ url: string, id: string, files: number, name: string }}
 */
async function copyQuestionBank({ url, level, year, title }) {
  const src = driveSource(url);
  if (!src) throw new Error("not a Drive link - cannot copy automatically");
  const parent = await yearFolder(String(level).trim(), year);
  const name = title.replace(/[\\/]/g, "-").slice(0, 200);

  if (src.kind === "folder") {
    const dest = await ensureFolder(parent, name);
    // Counted from the source listing, not by re-listing dest: Drive search lags fresh copies.
    const { copied, present } = await copyFolderContents(src.id, dest, 0);
    if (present === 0) throw new Error("source folder is empty or not readable by the NoteBot Drive account");
    return { id: dest, url: `https://drive.google.com/drive/folders/${dest}?usp=sharing`, files: copied, name };
  }

  const meta = await drive("GET", `/files/${src.id}?fields=${q("id,name,mimeType")}&supportsAllDrives=true`);
  if (meta.mimeType === FOLDER_MIME) return copyQuestionBank({ url: `https://drive.google.com/drive/folders/${src.id}`, level, year, title });
  const ext = (String(meta.name).match(/\.[a-z0-9]{2,5}$/i) || [""])[0];
  const fileName = name + ext;
  const existing = await findChild(parent, fileName, false);
  const id = existing ? existing.id : (await drive("POST", `/files/${src.id}/copy?fields=id&supportsAllDrives=true`, { name: fileName, parents: [parent] })).id;
  return { id, url: `https://drive.google.com/file/d/${id}/view?usp=sharing`, files: existing ? 0 : 1, name: fileName };
}

/** "12/6/2026 18:52:06" (form timestamp) -> 2026; falls back to the current year. */
const submissionYear = (submittedAt) => {
  const m = String(submittedAt || "").match(/\b(20\d{2})\b/);
  return m ? Number(m[1]) : new Date().getUTCFullYear();
};

module.exports = { configured, copyQuestionBank, driveSource, submissionYear, LEVEL_QB_FOLDERS };
