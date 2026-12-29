// Checks every question against the schema and the blueprint.
const need = require('./load');
const questions = need('content/questions');
const objectives = new Set(need('content/blueprint').objectives.map((o) => o.id));
const errors = [];
const ids = new Set(), stems = new Set();
for (const q of questions) {
  const bad = (m) => errors.push(`${q.id}: ${m}`);
  const options = (q.options || []).map((o) => o.id);
  if (ids.has(q.id)) bad('duplicate id');
  ids.add(q.id);
  const stem = q.stem.toLowerCase().replace(/\W+/g, ' ') + (q.code || '') + (q.data || '') + JSON.stringify([q.table, q.exhibit]);
  if (stems.has(stem)) bad('duplicate stem');
  stems.add(stem);
  if (!objectives.has(q.objective)) bad('unknown objective ' + q.objective);
  if (!['single', 'multi'].includes(q.type)) bad('unsupported type ' + q.type);
  if (q.spare !== 0) bad('number of reasons does not match the wrong options');
  if (q.answer.length !== q.pick || (q.type === 'single') !== (q.pick === 1)) bad('pick, type and answer disagree');
  if (options.length > 6 || new Set(options).size !== options.length) bad('bad option ids');
  if (q.answer.some((a) => !options.includes(a))) bad('answer is not an option');
  for (const o of options) if (!q.answer.includes(o) && !q.why[o]) bad(`option ${o} has no reason`);
  if (!q.explanation.length) bad('no explanation');
  if (q.audited) {
    if (!q.mistake || !q.takeaway) bad('audited question needs a common mistake and a key takeaway');
    if (![1, 2, 3].includes(q.difficulty)) bad('audited difficulty is 1, 2 or 3');
    for (const r of q.related) if (!objectives.has(r)) bad('unknown related objective ' + r);
  }
  if (q.bench && !q.audited) bad('only audited questions can be reserved for the benchmark');
  if (q.exhibit) {
    const nodes = new Set(q.exhibit.nodes.map((n) => n.id));
    if (!q.exhibit.label) bad('exhibit has no label');
    for (const n of q.exhibit.nodes) if (!['router', 'switch', 'pc', 'server', 'cloud', 'phone', 'ap'].includes(n.type)) bad('unknown icon ' + n.type);
    for (const l of q.exhibit.links) if (!l.ends.every((e) => nodes.has(e))) bad('link to a missing node');
  }
}
// Wording from docs/WRITING-STYLE.md. These are warnings: read each one and rewrite it unless it is right.
const WORDING = [/\u2014/, / \u2013 | -- /, /\b(it'?s (important|worth)( to)? not(e|ing)|keep in mind|essentially|ultimately|in summary|in conclusion)\b/i,
  /\b(delve|crucial|vital|robust|seamless(ly)?|leverage[sd]?|utili[sz]e[sd]?|ensures? that|plays? a (key|vital|crucial) role)\b/i,
  /\b(honestly|simply|of course|tempting|the catch|here'?s why|whether you'?re|not just)\b|!(\s|$)/i];
let warnings = 0;
for (const q of questions) {
  const texts = [q.stem, ...q.options.map((o) => o.text), ...q.explanation.flat().filter((e) => typeof e === 'string'), ...Object.values(q.why), ...[q.mistake, q.takeaway].filter(Boolean)];
  for (const t of texts) {
    for (const re of WORDING) { const m = t.match(re); if (m) { warnings++; console.warn(`warning ${q.id}: wording "${m[0].trim()}"`); } }
    if (/\b([Oo]ption|[Aa]nswer|[Cc]hoice) [A-F]\b/.test(t)) errors.push(`${q.id}: refers to an option letter, but options are shuffled`);
  }
}
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
if (warnings) console.warn(`${warnings} wording warnings`);
const per = [1, 2, 3, 4, 5, 6].map((d) => questions.filter((q) => q.domain === d).length);
const missing = [...objectives].filter((o) => !questions.some((q) => q.objective === o));
console.log(`${questions.length} questions valid. By domain: ${per.join(', ')}. Objectives with none: ${missing.join(' ') || 'none'}`);
