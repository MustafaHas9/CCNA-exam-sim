// Saved progress in localStorage, with backup and restore.
define('store/store', [], function () {
  var KEY = 'ccnaPracticeExams.v1', memory = null;
  function blank() { return { version: 1, sessions: [], active: null, flagged: [], notes: {}, settings: { theme: 'light' } }; }
  function valid(d) { return !!d && d.version === 1 && Array.isArray(d.sessions) && Array.isArray(d.flagged) && typeof d.notes === 'object'; }
  function load() {
    try { var d = JSON.parse(window.localStorage.getItem(KEY)); if (valid(d)) return d; } catch (e) { /* storage blocked or damaged */ }
    return memory || blank();
  }
  function save(d) {
    memory = d;
    try { window.localStorage.setItem(KEY, JSON.stringify(d)); return true; } catch (e) { return false; }
  }
  function merge(current, incoming) {
    if (!valid(incoming)) throw new Error('This file is not a backup from this app.');
    var byId = {};
    current.sessions.concat(incoming.sessions).forEach(function (s) { byId[s.id] = s; });
    current.sessions = Object.keys(byId).sort().map(function (k) { return byId[k]; });
    incoming.flagged.forEach(function (id) { if (current.flagged.indexOf(id) < 0) current.flagged.push(id); });
    Object.keys(incoming.notes).forEach(function (k) { current.notes[k] = incoming.notes[k]; });
    return current;
  }
  return { load: load, save: save, merge: merge };
});
