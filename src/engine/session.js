// One exam or study session: a plain object that can be saved, plus the rules for moving through it.
define('engine/session', ['engine/scoring', 'util/rand'], function (scoring, rand) {
  var SECONDS_PER_QUESTION = 72; // 120 minutes for 100 questions
  function create(cfg) {
    var rnd = rand.make(cfg.seed), optionOrder = {};
    cfg.questions.forEach(function (q) { optionOrder[q.id] = rand.shuffle(q.options.map(function (o) { return o.id; }), rnd); });
    return {
      id: 's' + cfg.now, mode: cfg.mode, source: cfg.source, order: cfg.questions.map(function (q) { return q.id; }),
      optionOrder: optionOrder, index: 0, answers: {}, revealed: {}, marked: {}, ms: {},
      timerSeconds: cfg.timer ? cfg.questions.length * SECONDS_PER_QUESTION : 0, elapsedMs: 0, startedAt: new Date(cfg.now).toISOString(), finishedAt: null
    };
  }
  function toggle(s, q, optionId) {
    if (s.revealed[q.id] || s.finishedAt) return;
    var cur = (s.answers[q.id] || []).slice(), at = cur.indexOf(optionId);
    if (q.pick === 1) cur = [optionId];
    else if (at >= 0) cur.splice(at, 1);
    else if (cur.length < q.pick) cur.push(optionId);
    s.answers[q.id] = cur;
  }
  function canGoBack(s) { return s.index > 0 && (s.mode === 'study' || !!s.finishedAt); }
  function canReveal(s) { return s.mode === 'study' && !s.finishedAt && !s.revealed[s.order[s.index]]; }
  function goTo(s, i) {
    if (i < 0 || i >= s.order.length) return false;
    if (s.mode === 'exam' && !s.finishedAt && i < s.index) return false;
    s.index = i; return true;
  }
  function percent(s, byId) {
    var total = 0, got = 0;
    s.order.forEach(function (id) {
      if (!s.revealed[id]) return;
      total++; got += scoring.score(byId[id], s.answers[id], s.mode).partial;
    });
    return total ? Math.round(got / total * 100) : 0;
  }
  function grade(s, byId, now) {
    s.finishedAt = new Date(now).toISOString();
    s.attempts = s.order.map(function (id) {
      var r = scoring.score(byId[id], s.answers[id], s.mode);
      return { qid: id, chosen: s.answers[id] || [], correct: r.correct, partial: r.partial, ms: s.ms[id] || 0, flagged: !!s.marked[id], at: s.finishedAt };
    });
    var sum = s.attempts.reduce(function (a, x) { return a + x.partial; }, 0);
    s.score = s.attempts.length ? sum / s.attempts.length : 0;
    s.scaled = Math.round(300 + 700 * s.score);
    return s;
  }
  return { create: create, toggle: toggle, canGoBack: canGoBack, canReveal: canReveal, goTo: goTo, percent: percent, grade: grade };
});
