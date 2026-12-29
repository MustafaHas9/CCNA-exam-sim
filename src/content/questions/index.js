// The question bank: every batch file, with the short form expanded.
// A batch entry is [id, difficulty, stem, options, answerLetters, explanation, reasonsForWrongOptionsInOrder, extra].
// The objective is the part of the id before the dash.
// extra = { code: [IOS lines], data: [other preformatted lines], table: [rows, heading first], exhibit: {...} }.
// A question written to the full standard also has { audited: true, mistake, takeaway, ref, rel: [objectives], bench }.
// `bench` reserves it for benchmark mode. Difficulty: audited questions use 1 easy, 2 moderate, 3 hard.
// 'content/all-questions' includes retired questions, which only the results of earlier sessions need. 'content/questions' is the bank.
define('content/all-questions', [], function () {
  var all = [], audit = need('content/audit');
  define.ids.filter(function (id) { return id.indexOf('content/batch-') === 0; }).forEach(function (id) { all = all.concat(need(id)); });
  return all.map(function (e) {
    var answer = e[4].split(''), why = {}, next = 0, extra = e[7] || {}, a = audit.keep[e[0]];
    if (a) { extra = Object.assign({}, extra, { audited: true, mistake: a[2], takeaway: a[3], ref: a[1] ? 'Odom, Volume 1, chapter ' + a[1] : null }); }
    var options = e[3].map(function (text, i) {
      var letter = 'abcdef'.charAt(i);
      if (answer.indexOf(letter) < 0) why[letter] = e[6][next++];
      return { id: letter, text: text };
    });
    var objective = e[0].split('-')[0];
    return {
      id: e[0], objective: objective, domain: Number(objective.split('.')[0]), difficulty: a ? a[0] : e[1], retired: audit.retired.indexOf(e[0]) >= 0, stem: e[2], options: options,
      answer: answer, pick: answer.length, type: answer.length === 1 ? 'single' : 'multi', explanation: e[5], why: why, spare: e[6].length - next,
      code: extra.code ? extra.code.join('\n') : null, data: extra.data ? extra.data.join('\n') : null, table: extra.table || null, exhibit: extra.exhibit || null, related: extra.rel || [], ref: extra.ref || null, mistake: extra.mistake || null, takeaway: extra.takeaway || null,
      audited: !!extra.audited, bench: !!extra.bench, jitlDay: null, reviewed: false
    };
  });
});
define('content/questions', ['content/all-questions'], function (all) { return all.filter(function (q) { return !q.retired; }); });
