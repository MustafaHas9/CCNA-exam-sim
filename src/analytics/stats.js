// Figures derived from finished sessions. Nothing here is stored.
define('analytics/stats', [], function () {
  function history(sessions) {
    var h = {};
    sessions.forEach(function (s) {
      (s.attempts || []).forEach(function (a) {
        if (!a.chosen.length) return;
        var e = h[a.qid] || (h[a.qid] = { seen: 0, missed: 0 });
        e.seen++; e.missed = a.correct ? 0 : e.missed + 1;
      });
    });
    return h;
  }
  // Groups attempts by keyOf(question): { key: { right, total, ms } }
  function group(attempts, byId, keyOf) {
    var out = {};
    attempts.forEach(function (a) {
      var q = byId[a.qid]; if (!q) return;
      var k = keyOf(q), g = out[k] || (out[k] = { right: 0, total: 0, ms: 0 });
      g.total++; g.ms += a.ms; if (a.correct) g.right++;
    });
    return out;
  }
  return { history: history, group: group };
});
