// Small helpers for question batches: x() for the audited fields, D() N() L() for diagrams, C() and T() for code and tables.
define('content/kit', [], function () {
  return {
    // x(bench, Volume 1 chapter or 0, common mistake, key takeaway, extra fields)
    x: function (bench, chapter, mistake, takeaway, more) {
      return Object.assign({ audited: true, bench: !!bench, mistake: mistake, takeaway: takeaway, ref: chapter ? 'Odom, Volume 1, chapter ' + chapter : null }, more || {});
    },
    D: function (w, h, label, nodes, links) { return { label: label, w: w, h: h, nodes: nodes, links: links }; },
    N: function (id, type, px, py, name, note) { return { id: id, type: type, x: px, y: py, name: name, note: note || [] }; },
    L: function (a, b, aa, bb, mid) { return { ends: [a, b], a: aa || [], b: bb || [], mid: mid || '' }; },
    C: function () { return { code: [].slice.call(arguments) }; },
    T: function () { return { table: [].slice.call(arguments) }; }
  };
});
