// Decides whether a kind='question' submission is really a NOTE: a solved paper or a question analysis.
//
// Shared on purpose. prepare-queue.js (note pipeline) admits exactly the rows that
// place-question-banks.js refuses. When each decided alone, #349 was refused by one and never
// queued by the other, so it stayed pending forever.

// "Solution" as chemistry, not as an answer key: "Colloids and Colloidal Solution" (#412).
const CHEMISTRY_SOLUTION =
  /\b(?:colloid(?:al)?|buffer|ideal|non-?ideal|aqueous|solid|dilute|electrolyt(?:e|ic)|polymer|dye|saturated|standard)\s+solutions?\b/gi;

/** @param {{ subject_name?: string, topic_name?: string, content_type?: string }} row */
const isSolveOrAnalysis = (row) => {
  const type = String(row.content_type || "").trim();
  if (/^question solve$/i.test(type)) return true;

  const text = [row.subject_name, row.topic_name]
    .map((f) => String(f || "").replace(/\s+/g, " ").trim())
    .join(" | ")
    .replace(CHEMISTRY_SOLUTION, " ");

  // solve / solved / solving, but not solvent, solvation or Solvay.
  if (/\bsolv(?!ent|at|ay)/i.test(text)) return true;
  if (/\b(?:questions?|ques|qb)\b[^|]*\banalys/i.test(text)) return true;

  // Weaker words. The submitter's own "Question Bank" answer outranks them.
  if (/^question bank$/i.test(type)) return false;
  return /\bsolution|\banalys/i.test(text);
};

module.exports = { isSolveOrAnalysis };
