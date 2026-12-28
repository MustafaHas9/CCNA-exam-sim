// Tiny module loader: define(id, deps, factory) and need(id). Factories run once, on first use.
(function (root) {
  var defs = {}, done = {};
  root.define = function (id, deps, factory) { defs[id] = { deps: deps, factory: factory }; root.define.ids.push(id); };
  root.define.ids = [];
  root.need = function need(id) {
    if (!(id in done)) {
      var d = defs[id];
      if (!d) throw new Error('Unknown module: ' + id);
      done[id] = d.factory.apply(null, d.deps.map(need));
    }
    return done[id];
  };
})(typeof window !== 'undefined' ? window : globalThis);
