// Independent check of the answer key.
//   node tools/blind.js <id regex>            writes dist/blind.txt: questions with shuffled options and no key
//   node tools/blind.js check <answers file>  compares answers such as "1.6-1701 3" or "2.5-1702 1,4" (one per line) with the key
const fs = require('fs');
const path = require('path');
const qs = require('./load')('content/questions');
const dist = path.join(__dirname, '..', 'dist');
function shuffled(q) { // the same order every time for one question, so that check needs no saved map
  let seed = 7; for (const c of q.id) seed = (seed * 31 + c.charCodeAt(0)) % 2147483647;
  const o = q.options.slice();
  for (let i = o.length - 1; i > 0; i--) { seed = (seed * 48271) % 2147483647; const j = seed % (i + 1); [o[i], o[j]] = [o[j], o[i]]; }
  return o;
}
if (process.argv[2] === 'check') {
  let n = 0, bad = 0;
  for (const line of fs.readFileSync(process.argv[3], 'utf8').split('\n').filter((l) => l.trim())) {
    const [id, picks] = line.trim().split(/\s+/), q = qs.find((x) => x.id === id);
    if (!q) { console.log(id, 'not found'); bad++; continue; }
    const mine = picks.split(',').map((p) => shuffled(q)[p - 1].id).sort().join('');
    n++; if (mine !== q.answer.slice().sort().join('')) { bad++; console.log(id, 'differs: chose', mine, 'key', q.answer.join('')); }
  }
  console.log(n + ' compared, ' + bad + ' to look at'); process.exitCode = bad ? 1 : 0;
} else {
  const re = new RegExp(process.argv[2] || '.'), out = [];
  for (const q of qs.filter((x) => re.test(x.id))) {
    out.push(`${q.id}${q.pick > 1 ? ' (pick ' + q.pick + ')' : ''} ${q.stem}`);
    if (q.code) out.push(q.code); if (q.data) out.push(q.data); if (q.table) out.push(q.table.map((r) => r.join(' | ')).join('\n'));
    if (q.exhibit) out.push('nodes: ' + q.exhibit.nodes.map((n) => `${n.name || n.type} ${(n.note || []).join(' ')}`).join('; '), 'links: ' + q.exhibit.links.map((l) => `${l.ends.join('-')} [${(l.a || []).join(' ')} | ${l.mid || ''} | ${(l.b || []).join(' ')}]`).join('; '));
    shuffled(q).forEach((o, i) => out.push(`${i + 1}) ${o.text}`)); out.push('');
  }
  fs.mkdirSync(dist, { recursive: true }); fs.writeFileSync(path.join(dist, 'blind.txt'), out.join('\n')); console.log('dist/blind.txt');
}
