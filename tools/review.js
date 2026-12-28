// Writes dist/review.md: every question in order with the answer marked, for checking a batch.
const fs = require('fs');
const path = require('path');
const need = require('./load');
const out = ['# Question review', ''];
for (const q of need('content/questions')) {
  out.push(`## ${q.id}`, '', q.stem, '');
  if (q.exhibit) out.push(`Exhibit: ${q.exhibit.label}`, '');
  if (q.code) out.push('```', q.code, '```', '');
  for (const o of q.options) out.push(`- ${q.answer.includes(o.id) ? '**[correct]** ' : ''}${o.text}`);
  out.push('');
  for (const e of q.explanation) out.push(Array.isArray(e) ? e.map((x) => `- ${x}`).join('\n') : e, '');
  for (const o of q.options) if (q.why[o.id]) out.push(q.why[o.id], '');
}
fs.mkdirSync(path.join(__dirname, '..', 'dist'), { recursive: true });
fs.writeFileSync(path.join(__dirname, '..', 'dist', 'review.md'), out.join('\n'));
console.log('dist/review.md');
