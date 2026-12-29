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
test('benchmark questions appear only in benchmark mode', () => {
  const list = [{ id: 'a', domain: 1, objective: '1.1', bench: true }, { id: 'b', domain: 1, objective: '1.1', bench: false }];
  const history = { a: { seen: 1, missed: 1 } };
  for (const kind of ['all', 'domain', 'objective', 'weak', 'flagged', 'unseen']) {
    assert.ok(!select.pool(list, { kind, id: kind === 'domain' ? '1' : '1.1' }, history, ['a']).some((q) => q.bench), kind);
  }
  assert.deepStrictEqual(select.pool(list, { kind: 'benchmark' }, {}, []).map((q) => q.id), ['a']);
});
test('selection has no repeats and respects the source', () => {
  const all = select.choose(questions, 100, { kind: 'all' }, {}, rand.make(3));
  assert.strictEqual(all.length, 100);
  assert.strictEqual(new Set(all.map((q) => q.id)).size, 100);
  assert.strictEqual(all.filter((q) => q.domain === 3).length, 25);
  assert.ok(select.pool(questions, { kind: 'domain', id: '1' }, {}, []).every((q) => q.domain === 1));
});
test('retired questions are not asked but can still be looked up', () => {
  const every = need('content/all-questions'), retired = every.filter((q) => q.retired);
  assert.ok(retired.length > 0);
  assert.strictEqual(every.length, questions.length + retired.length);
  assert.ok(!retired.some((q) => byId[q.id]));
});
test('the bank and the benchmark pool have the planned size', () => {
  const count = (list) => [1, 2, 3, 4, 5, 6].map((d) => list.filter((q) => q.domain === d).length);
  assert.deepStrictEqual(count(questions), [120, 120, 150, 60, 90, 60]);
  assert.deepStrictEqual(count(questions.filter((q) => q.bench)), [24, 24, 30, 12, 18, 12]);
});
