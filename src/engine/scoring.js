// Scoring. Exam mode is all-or-nothing; study mode gives partial credit on pick-N items.
define('engine/scoring', [], function () {
  function score(question, chosen, mode) {
    var right = 0, wrong = 0;
    (chosen || []).forEach(function (id) { if (question.answer.indexOf(id) >= 0) right++; else wrong++; });
    var exact = wrong === 0 && right === question.answer.length;
    var partial = exact ? 1 : mode === 'exam' ? 0 : Math.max(0, right - wrong) / question.answer.length;
    return { correct: exact, partial: partial };
  }
  return { score: score };
});
