// The screens shown inside the pane. Each takes the app object and returns a list of nodes.
define('ui/views', ['util/dom', 'ui/graphics', 'content/blueprint', 'analytics/stats', 'engine/scoring', 'engine/select'],
  function (dom, gfx, bp, stats, scoring, select) {
    var h = dom.h;
    var PRESETS = [5, 10, 25, 50, 100];
    function clock(sec) {
      function two(n) { return (n < 10 ? '0' : '') + n; }
      sec = Math.max(0, Math.round(sec));
      return Math.floor(sec / 3600) + ':' + two(Math.floor(sec % 3600 / 60)) + ':' + two(sec % 60);
    }
    function table(head, rows) {
      return h('div', { class: 'tablewrap' }, h('table', {}, [
        h('thead', {}, h('tr', {}, head.map(function (c) { return h('th', { class: c.n ? 'n' : null, scope: 'col' }, c.t || c); }))),
        h('tbody', {}, rows)
      ]));
    }
    function rate(g) {
      var p = Math.round(g.right / g.total * 100);
      return [h('td', {}, h('span', { class: 'bar', 'aria-hidden': 'true' }, h('i', { style: 'width:' + p + '%' }))),
        h('td', { class: 'n' }, p + '% (' + g.right + ' of ' + g.total + ')')];
    }

    // `command` in question text is IOS text and gets the CLI font. Nothing else does.
    function rich(text) { return text.split('`').map(function (part, i) { return i % 2 ? h('code', {}, part) : document.createTextNode(part); }); }
    function cli(text) { return h('pre', { class: 'ios', tabindex: '0', 'aria-label': 'Output or configuration' }, text); }
    // The first row is the heading row.
    function grid(rows) {
      return h('div', { class: 'tablewrap fit' }, h('table', {}, [
        h('thead', {}, h('tr', {}, rows[0].map(function (c) { return h('th', { scope: 'col' }, c); }))),
        h('tbody', {}, rows.slice(1).map(function (r) { return h('tr', {}, r.map(function (c) { return h('td', {}, rich(c)); })); }))
      ]));
    }
    // An explanation entry is a paragraph, a list of bullet points, { code: [lines] } or { table: [rows] }.
    function block(entry) {
      if (Array.isArray(entry)) return h('ul', {}, entry.map(function (x) { return h('li', {}, rich(x)); }));
      if (entry.code) return cli(entry.code.join('\n'));
      if (entry.table) return grid(entry.table);
      return h('p', {}, rich(entry));
    }

    function question(app) {
      var s = app.session(), q = app.byId[s.order[s.index]], chosen = s.answers[q.id] || [];
      var shown = !!(s.revealed[q.id] || s.finishedAt), multi = q.pick > 1;
      var options = s.optionOrder[q.id].map(function (id, i) {
        var o = q.options.filter(function (x) { return x.id === id; })[0], letter = 'ABCDEF'.charAt(i);
        var input = h('input', { type: multi ? 'checkbox' : 'radio', name: 'opt', value: id, onchange: function () { app.choose(id); } });
        input.checked = chosen.indexOf(id) >= 0;
        // A locked input stays clearly ticked: disabling it would grey out the reader's own choice.
        if (shown) { input.setAttribute('aria-disabled', 'true'); input.addEventListener('click', function (e) { e.preventDefault(); }); }
        return { id: id, letter: letter, node: h('label', { class: 'opt' + (shown ? ' locked' : '') + (shown && q.answer.indexOf(id) >= 0 ? ' answer' : '') },
          [h('span', { class: 'k' }, letter + '.'), input, h('span', { class: 't' }, rich(o.text))]) };
      });
      var kids = [
        h('p', { class: 'stem' }, rich(q.stem).concat('  ' + (multi ? '(Select ' + q.pick + ' choices.)' : '(Select the best answer.)'))),
        q.exhibit ? h('div', { class: 'exwrap' }, gfx.exhibit(q.exhibit)) : null,
        q.table ? grid(q.table) : null,
        q.data ? h('pre', { class: 'data', tabindex: '0', 'aria-label': 'Data' }, q.data) : null,
        q.code ? cli(q.code) : null,
        h('fieldset', { class: 'opts', 'aria-label': 'Answer options' }, options.map(function (o) { return o.node; }))
      ];
      if (shown) {
        var right = scoring.score(q, chosen, s.mode);
        var verdict = right.correct ? 'Correct' : !chosen.length ? 'Not answered' : right.partial > 0 ? 'Partly correct' : 'Incorrect';
        var wrong = options.filter(function (o) { return q.why[o.id]; });
        kids.push(h('section', { class: 'result', 'aria-live': 'polite' }, [
          h('p', { class: 'verdict' + (right.correct ? '' : ' bad') }, verdict),
          h('h2', {}, 'Explanation:'),
          q.explanation.map(block),
          wrong.map(function (o) { return block(q.why[o.id]); }),
          q.mistake ? [h('h3', {}, 'Common mistake'), block(q.mistake)] : null,
          q.takeaway ? [h('h3', {}, 'Key takeaway'), block(q.takeaway)] : null,
          q.ref ? [h('h3', {}, 'Reference'), block(q.ref)] : null,
          h('p', { class: 'objective' }, 'Objective ' + q.objective + ', ' + bp.objectives.filter(function (o) { return o.id === q.objective; })[0].title + '. Question ' + q.id)
        ]));
      }
      return kids;
    }

    function start(app) {
      var data = app.data, form = app.form, history = stats.history(data.sessions);
      function radio(name, value, label) {
        var i = h('input', { type: 'radio', name: name, value: value, onchange: function () { form[name] = value; app.render(); } });
        i.checked = form[name] === value;
        return h('label', {}, [i, label]);
      }
      var source = { kind: form.kind, id: form.kind === 'domain' ? form.domain : form.objective };
      var available = select.pool(app.questions, source, history, data.flagged).length;
      var kind = h('select', { id: 'kind', 'aria-label': 'Questions from', onchange: function (e) { form.kind = e.target.value; app.render(); } },
        [['all', 'Full exam mix'], ['domain', 'One domain'], ['objective', 'One objective'], ['weak', 'Questions I last missed'], ['flagged', 'Marked questions'], ['unseen', 'Unseen only'], ['benchmark', 'Benchmark (reserved questions)']]
          .map(function (o) { return h('option', { value: o[0], selected: form.kind === o[0] }, o[1]); }));
      var sub = null;
      if (form.kind === 'domain' || form.kind === 'objective') {
        var list = form.kind === 'domain' ? bp.domains.map(function (d) { return [String(d.n), d.n + ' ' + d.name]; })
          : bp.objectives.map(function (o) { return [o.id, o.id + ' ' + o.title]; });
        sub = h('select', { 'aria-label': form.kind, onchange: function (e) { form[form.kind] = e.target.value; app.render(); } },
          list.map(function (o) { return h('option', { value: o[0], selected: form[form.kind] === o[0] }, o[1]); }));
      }
      var length = h('input', { type: 'number', min: 1, value: form.length, 'aria-label': 'Number of questions', onchange: function (e) { form.length = Math.max(1, Math.floor(Number(e.target.value)) || 1); app.render(); } });
      var timer = h('input', { type: 'checkbox', onchange: function (e) { form.timer = e.target.checked; } });
      timer.checked = form.timer;
      var n = Math.min(form.length, available), active = data.active;
      return [
        h('p', { class: 'stem' }, 'New session'),
        active ? h('div', { class: 'notice' }, ['A ' + active.mode + ' session is in progress at question ' + (active.index + 1) + ' of ' + active.order.length + '.',
          h('div', { class: 'row' }, [h('button', { class: 'btn', onclick: app.resume }, 'Resume'), h('button', { class: 'btn', onclick: app.discard }, 'Discard')])]) : null,
        h('fieldset', {}, [h('legend', {}, 'Mode'), radio('mode', 'study', 'Study: answers and explanations as you go'), radio('mode', 'exam', 'Exam: forward only, graded at the end')]),
        h('fieldset', {}, [h('legend', {}, 'Questions from'), h('div', { class: 'row' }, [kind, sub])]),
        h('fieldset', {}, [h('legend', {}, 'Number of questions'), h('div', { class: 'row' }, [length].concat(PRESETS.map(function (p) {
          return h('button', { class: 'btn', 'aria-pressed': String(form.length === p), onclick: function () { form.length = p; app.render(); } }, p);
        })))]),
        h('fieldset', {}, [h('legend', {}, 'Timer'), h('label', {}, [timer, 'Countdown, 72 seconds per question'])]),
        form.kind === 'benchmark' ? h('p', {}, 'Benchmark questions appear nowhere else. Each one is a fresh measure only the first time, so use exam mode and take them when you want a score.') : null,
        h('p', {}, available ? available + ' available; this session will have ' + n + '.' : 'No questions match that choice yet.'),
        h('button', { class: 'btn', id: 'start', disabled: !available, onclick: app.begin }, 'Start')
      ];
    }

    // Grid of every question in the running session.
    function review(app) {
      var s = app.session(), locked = s.mode === 'exam' && !s.finishedAt;
      return [
        h('p', { class: 'stem' }, 'Question review'),
        locked ? h('p', {}, 'Exam mode is forward only, so earlier questions cannot be reopened.') : h('p', {}, 'Choose a question to open it.'),
        h('div', { class: 'grid' }, s.order.map(function (id, i) {
          var state = s.marked[id] ? 'marked' : (s.answers[id] || []).length ? 'answered' : 'blank';
          return h('button', { disabled: locked && i < s.index, 'aria-current': String(i === s.index), onclick: function () { app.jump(i); } }, (i + 1) + ' ' + state);
        })),
        h('button', { class: 'btn', onclick: function () { app.jump(s.index); } }, 'Back to question')
      ];
    }

    function results(app) {
      var s = app.shown, attempts = s.attempts, right = attempts.filter(function (a) { return a.correct; }).length;
      var seconds = s.elapsedMs / 1000;
      var by = stats.group(attempts, app.byId, function (q) { return q.domain; });
      return [
        h('p', { class: 'stem' }, (s.mode === 'exam' ? 'Exam' : 'Study') + ' results'),
        h('p', { class: 'bigscore' }, Math.round(s.score * 100) + '%'),
        h('p', {}, right + ' of ' + attempts.length + ' fully correct. Time used ' + clock(seconds) + (s.timerSeconds ? ' of ' + clock(s.timerSeconds) : '') + '.'),
        h('p', {}, 'Estimated scaled score ' + s.scaled + ' of 1000. Cisco does not publish its scoring scale, so this is only a guide. ' +
          (s.mode === 'exam' ? 'Multiple-answer questions were all-or-nothing.' : 'Multiple-answer questions earned partial credit.')),
        table(['Domain', 'Score', { t: 'Correct', n: true }], bp.domains.filter(function (d) { return by[d.n]; }).map(function (d) {
          return h('tr', {}, [h('td', {}, d.n + ' ' + d.name)].concat(rate(by[d.n])));
        })),
        table([{ t: '#', n: true }, 'Result', 'Objective', 'Question', { t: 'Time', n: true }], attempts.map(function (a, i) {
          var q = app.byId[a.qid];
          var stem = q ? q.stem.replace(/`/g, '') : '';
          return h('tr', {}, [h('td', { class: 'n' }, i + 1), h('td', { class: a.correct ? 'ok' : 'no' }, (a.correct ? 'Correct' : a.chosen.length ? 'Wrong' : 'Blank') + (a.flagged ? ', marked' : '')),
            h('td', {}, q ? q.objective : ''), h('td', {}, q ? h('button', { class: 'link', onclick: function () { app.inspect(i); } }, stem.length > 90 ? stem.slice(0, 90) + '...' : stem) : a.qid),
            h('td', { class: 'n' }, Math.round(a.ms / 1000) + ' s')]);
        })),
        h('button', { class: 'btn', onclick: app.home }, 'New session')
      ];
    }

    function performance(app) {
      var sessions = app.data.sessions, attempts = [];
      sessions.forEach(function (s) { (s.attempts || []).forEach(function (a) { if (a.chosen.length) attempts.push(a); }); });
      if (!attempts.length) return [h('p', { class: 'stem' }, 'Performance'), h('p', {}, 'Finish a session to see your results by domain and objective.')];
      var byD = stats.group(attempts, app.byId, function (q) { return q.domain; });
      var byO = stats.group(attempts, app.byId, function (q) { return q.objective; });
      var weak = bp.objectives.filter(function (o) { return byO[o.id]; }).sort(function (a, b) { return byO[a.id].right / byO[a.id].total - byO[b.id].right / byO[b.id].total; });
      return [
        h('p', { class: 'stem' }, 'Performance'),
        table(['Domain', { t: 'Weight', n: true }, 'Accuracy', { t: 'Correct', n: true }], bp.domains.filter(function (d) { return byD[d.n]; }).map(function (d) {
          return h('tr', {}, [h('td', {}, d.n + ' ' + d.name), h('td', { class: 'n' }, d.weight + '%')].concat(rate(byD[d.n])));
        })),
        table(['Objective, weakest first', 'Accuracy', { t: 'Correct', n: true }], weak.map(function (o) {
          return h('tr', {}, [h('td', {}, o.id + ' ' + o.title)].concat(rate(byO[o.id])));
        })),
        table(['Session', 'Mode', { t: 'Questions', n: true }, { t: 'Score', n: true }], sessions.slice().reverse().map(function (s) {
          return h('tr', {}, [h('td', {}, h('button', { class: 'link', onclick: function () { app.open(s.id); } }, new Date(s.finishedAt).toLocaleString())),
            h('td', {}, s.mode), h('td', { class: 'n' }, s.order.length), h('td', { class: 'n' }, Math.round(s.score * 100) + '%')]);
        }))
      ];
    }
    return { question: question, start: start, review: review, results: results, performance: performance, clock: clock };
  });
