// Unit tests for scoring, sessions and selection.
const test = require('node:test');
const assert = require('node:assert');
const need = require('./load');
const scoring = need('engine/scoring'), session = need('engine/session'), select = need('engine/select'), rand = need('util/rand');
const questions = need('content/questions');
const byId = Object.fromEntries(questions.map((q) => [q.id, q]));
const multi = questions.find((q) => q.pick === 2);
const make = (mode) => session.create({ mode, source: { kind: 'all' }, questions, timer: true, seed: 1, now: 0 });

test('exam mode is all or nothing, study mode gives partial credit', () => {
  const half = [multi.answer[0]];
  assert.strictEqual(scoring.score(multi, half, 'exam').partial, 0);
  assert.strictEqual(scoring.score(multi, half, 'study').partial, 0.5);
  assert.strictEqual(scoring.score(multi, multi.answer, 'exam').correct, true);
});
test('a pick-two question takes no third choice', () => {
  const s = make('study');
  for (const o of multi.options) session.toggle(s, multi, o.id);
  assert.strictEqual(s.answers[multi.id].length, 2);
});
test('exam mode is forward only; study mode can go back', () => {
  const exam = make('exam'), study = make('study');
  session.goTo(exam, 2); session.goTo(study, 2);
  assert.strictEqual(session.goTo(exam, 1), false);
  assert.strictEqual(session.canGoBack(exam), false);
  assert.strictEqual(session.canReveal(exam), false);
  assert.strictEqual(session.goTo(study, 1), true);
});
test('grading counts blanks as wrong', () => {
  const s = make('exam');
  s.answers[s.order[0]] = byId[s.order[0]].answer.slice();
  session.grade(s, byId, 0);
  assert.strictEqual(s.attempts.filter((a) => a.correct).length, 1);
  assert.ok(Math.abs(s.score - 1 / questions.length) < 1e-9);
});
test('selection has no repeats and respects the source', () => {
  const all = select.choose(questions, 100, { kind: 'all' }, {}, rand.make(3));
  assert.strictEqual(all.length, 100);
  assert.strictEqual(new Set(all.map((q) => q.id)).size, 100);
  assert.strictEqual(all.filter((q) => q.domain === 3).length, 25);
  assert.ok(select.pool(questions, { kind: 'domain', id: '1' }, {}, []).every((q) => q.domain === 1));
});
