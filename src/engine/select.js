// Picks the questions for a new session.
define('engine/select', ['util/rand', 'content/blueprint'], function (rand, bp) {
  function pool(all, source, history, flagged) {
    var kind = source.kind, id = source.id;
    return all.filter(function (q) {
      // Benchmark questions are seen only in benchmark mode.
      if (kind === 'benchmark' || q.bench) return kind === 'benchmark' && !!q.bench;
      if (kind === 'domain') return q.domain === Number(id);
      if (kind === 'objective') return q.objective === id;
      if (kind === 'flagged') return flagged.indexOf(q.id) >= 0;
      if (kind === 'unseen') return !history[q.id];
      if (kind === 'weak') return history[q.id] && history[q.id].missed > 0;
      return true;
    });
  }
  // Unseen questions come first; the full mix also follows the domain weights.
  function choose(list, length, source, history, rnd) {
    var fresh = rand.shuffle(list, rnd).sort(function (a, b) { return seen(a) - seen(b); });
    function seen(q) { return history[q.id] ? history[q.id].seen : 0; }
    var n = Math.min(length, fresh.length);
    if (source.kind !== 'all' && source.kind !== 'benchmark') return rand.shuffle(fresh.slice(0, n), rnd);
    var picked = [], taken = {};
    while (picked.length < n) {
      var best = null, bestNeed = -Infinity;
      bp.domains.forEach(function (d) {
        var have = picked.filter(function (q) { return q.domain === d.n; }).length;
        var next = fresh.filter(function (q) { return q.domain === d.n && !taken[q.id]; })[0];
        var need = d.weight / 100 * n - have;
        if (next && need > bestNeed) { best = next; bestNeed = need; }
      });
      taken[best.id] = true; picked.push(best);
    }
    return rand.shuffle(picked, rnd);
  }
  return { pool: pool, choose: choose };
});
