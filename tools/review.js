// Writes dist/review.md: every question in order with the answer marked, for checking a batch.
const fs = require('fs');
const path = require('path');
const need = require('./load');
const out = ['# Question review', ''];
const table = (rows) => [rows[0], rows[0].map(() => '---'), ...rows.slice(1)].map((r) => `| ${r.join(' | ')} |`).join('\n');
// Benchmark questions are left out so that reading the sheet does not spoil them. `node tools/review.js bench` writes those.
const bench = process.argv[2] === 'bench';
const file = bench ? 'review-benchmark.md' : 'review.md';
for (const q of need('content/questions').filter((q) => q.bench === bench)) {
  out.push(`## ${q.id}`, '', q.stem, '');
  if (q.exhibit) {
    const name = Object.fromEntries(q.exhibit.nodes.map((n) => [n.id, n.name || n.id]));
    out.push(`Exhibit: ${q.exhibit.label}`, '', ...q.exhibit.nodes.filter((n) => n.note).map((n) => `- ${name[n.id]}: ${n.note.join(', ')}`),
      ...q.exhibit.links.map((l) => `- ${name[l.ends[0]]} ${(l.a || []).join(' ')} to ${name[l.ends[1]]} ${(l.b || []).join(' ')} ${l.mid || ''}`), '');
  }
  if (q.table) out.push(table(q.table), '');
  if (q.data) out.push('```', q.data, '```', '');
  if (q.code) out.push('```', q.code, '```', '');
  for (const o of q.options) out.push(`- ${q.answer.includes(o.id) ? '**[correct]** ' : ''}${o.text}`);
  out.push('');
  for (const e of q.explanation) out.push(Array.isArray(e) ? e.map((x) => `- ${x}`).join('\n') : e.code ? '```\n' + e.code.join('\n') + '\n```' : e.table ? table(e.table) : e, '');
  for (const o of q.options) if (q.why[o.id]) out.push(q.why[o.id], '');
  if (q.mistake) out.push(`Common mistake: ${q.mistake}`, '', `Key takeaway: ${q.takeaway}`, '');
  if (q.ref) out.push(`Reference: ${q.ref}`, '');
}
fs.mkdirSync(path.join(__dirname, '..', 'dist'), { recursive: true });
fs.writeFileSync(path.join(__dirname, '..', 'dist', file), out.join('\n'));
console.log('dist/' + file);
