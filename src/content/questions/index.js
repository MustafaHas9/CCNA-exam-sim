// The question bank: every batch file, with the short form expanded.
// A batch entry is [id, difficulty, stem, options, answerLetters, explanation, reasonsForWrongOptionsInOrder, extra].
// The objective is the part of the id before the dash. extra = { code: [lines], exhibit: {...} }.
define('content/questions', [], function () {
  var all = [];
  define.ids.filter(function (id) { return id.indexOf('content/batch-') === 0; }).forEach(function (id) { all = all.concat(need(id)); });
  return all.map(function (e) {
    var answer = e[4].split(''), why = {}, next = 0, extra = e[7] || {};
    var options = e[3].map(function (text, i) {
      var letter = 'abcdef'.charAt(i);
      if (answer.indexOf(letter) < 0) why[letter] = e[6][next++];
      return { id: letter, text: text };
    });
    var objective = e[0].split('-')[0];
    return {
      id: e[0], objective: objective, domain: Number(objective.split('.')[0]), difficulty: e[1], stem: e[2], options: options,
      answer: answer, pick: answer.length, type: answer.length === 1 ? 'single' : 'multi', explanation: e[5], why: why, spare: e[6].length - next,
      code: extra.code ? extra.code.join('\n') : null, exhibit: extra.exhibit || null, jitlDay: null, reviewed: false
    };
  });
});
