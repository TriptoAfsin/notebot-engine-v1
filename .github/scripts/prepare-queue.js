// Reads pending-and-resolved submissions from the staging Postgres and writes them to
// .ingest/pending.json for the cloud ingest agent to consume. The cloud agent's sandbox
// can only reach GitHub, so it cannot query Postgres directly — this script runs on a
// GitHub Actions runner (full network egress) and stages the queue as a repo file.
//
// Env: DATABASE_URL (Railway staging DB connection string). Run by .github/workflows/notebot-prepare-queue.yml
const fs = require("fs");
const { Client } = require("pg");
const { isSolveOrAnalysis } = require("./lib/question-kind");

(async () => {
  const c = new Client({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false },
  });
  await c.connect();
  // kind='question' (QBs) are excluded because they have no v1 placement: v1 exposes question banks
  // only as links to shared Drive *folders* (see qb_flow), so there is nothing per-file for the cloud
  // agent to edit and nothing for a PR to change.
  //
  // This comment used to claim they were "handled by n8n copying to the QB Drive folder". They were
  // not — the Level-2 QB folder tree held nothing newer than 2025, question_banks gained no row after
  // 2026-02-03, and not one question submission had ever left status='pending'. They are now placed
  // straight into v2's question_banks by .github/scripts/place-question-banks.js, which runs in the
  // same workflow as this script.
  //
  // Except solved papers and question analyses: those are notes, and that script refuses them, so
  // they are admitted here (as kind='note') or nothing would ever place them.
  const r = await c.query(
    "SELECT id, submitted_at, name, batch, department, level, subject_name, topic_name, kind, content_type, public_url " +
    "FROM submissions WHERE status='pending' AND resolve_status='ok' ORDER BY submitted_at"
  );
  await c.end();
  const queue = r.rows
    .filter((row) => row.kind !== "question" || isSolveOrAnalysis(row))
    .map((row) => (row.kind === "question" ? { ...row, kind: "note" } : row));
  fs.mkdirSync(".ingest", { recursive: true });
  fs.writeFileSync(".ingest/pending.json", JSON.stringify(queue, null, 2) + "\n");
  console.log(`wrote .ingest/pending.json with ${queue.length} row(s)`);
})().catch((e) => { console.error("prepare-queue failed:", e.message); process.exit(1); });
