// The window: title, menus, strip, pane and toolbar, and what each command does.
define('ui/app', ['util/dom', 'util/rand', 'ui/graphics', 'ui/views', 'engine/session', 'engine/select', 'analytics/stats', 'store/store', 'content/questions', 'content/all-questions'],
  function (dom, rand, gfx, views, sessions, select, stats, store, questions, everyQuestion) {
    var h = dom.h;
    function start(root) {
      var app = { questions: questions, byId: {}, data: store.load(), view: 'start', shown: null, running: null,
        form: { mode: 'study', kind: 'all', domain: '1', objective: '1.1', length: 10, timer: false } };
      everyQuestion.forEach(function (q) { app.byId[q.id] = q; }); // retired ones too, for earlier results
      var lastTick = null, saveFailed = false;

      // The session on screen: the one in progress, or a finished one being reviewed.
      app.session = function () { return app.view === 'inspect' ? app.shown : app.running; };
      function live() { return app.view === 'question' || app.view === 'review'; }
      function persist() { saveFailed = !store.save(app.data); }
      function tick() {
        var now = Date.now(), s = app.running;
        if (s && lastTick && live() && !document.hidden) {
          var id = s.order[s.index];
          s.elapsedMs += now - lastTick; s.ms[id] = (s.ms[id] || 0) + now - lastTick;
        }
        lastTick = now;
      }
      function go(view) { tick(); app.view = view; app.render(); pane.scrollTop = 0; }

      function ask(title, body, buttons) {
        var box = h('dialog', { 'aria-label': title });
        function close() { box.close(); box.remove(); }
        box.appendChild(h('h2', {}, title));
        box.appendChild(h('form', { method: 'dialog', onsubmit: function (e) { e.preventDefault(); } }, [body,
          h('div', { class: 'row' }, buttons.map(function (b) { return h('button', { class: 'btn', type: 'button', onclick: function () { close(); if (b[1]) b[1](); } }, b[0]); }))]));
        box.addEventListener('cancel', function () { setTimeout(function () { box.remove(); }, 0); });
        document.body.appendChild(box); box.showModal();
      }
      function say(title, text) { ask(title, h('p', {}, text), [['OK']]); }

      app.begin = function () {
        var f = app.form, history = stats.history(app.data.sessions), now = Date.now(), rnd = rand.make(now);
        var source = { kind: f.kind, id: f.kind === 'domain' ? f.domain : f.kind === 'objective' ? f.objective : null };
        var list = select.choose(select.pool(questions, source, history, app.data.flagged), f.length, source, history, rnd);
        if (!list.length) return;
        app.running = app.data.active = sessions.create({ mode: f.mode, source: source, questions: list, timer: f.timer, seed: now + 1, now: now });
        persist(); lastTick = now; go('question');
      };
      app.resume = function () {
        var s = app.data.active;
        if (!s.order.every(function (id) { return app.byId[id]; })) return say('Resume', 'Some questions in that session no longer exist. Discard it and start again.');
        app.running = s; lastTick = Date.now(); go('question');
      };
      app.discard = function () {
        ask('Discard session', h('p', {}, 'Discard the session in progress? Its answers will be lost.'), [['Discard', function () { app.data.active = app.running = null; persist(); app.render(); }], ['Cancel']]);
      };
      app.home = function () { persist(); go('start'); };
      app.choose = function (optionId) { var s = app.running; sessions.toggle(s, app.byId[s.order[s.index]], optionId); persist(); app.render(); };
      app.jump = function (i) {
        var s = app.session();
        if (i !== s.index && !sessions.goTo(s, i)) return;
        persist(); go(s === app.shown && s.finishedAt ? 'inspect' : 'question');
      };
      app.inspect = function (i) { app.shown.index = i; go('inspect'); };
      app.open = function (id) { app.shown = app.data.sessions.filter(function (s) { return s.id === id; })[0]; go('results'); };

      function move(step) {
        var s = app.session(); if (!s || (app.view !== 'question' && app.view !== 'inspect')) return;
        if (step < 0 && !sessions.canGoBack(s)) return;
        var next = s.index + step;
        if (next < 0 || next >= s.order.length) return;
        var id = s.order[s.index];
        if (step > 0 && s.mode === 'exam' && !s.finishedAt && (s.answers[id] || []).length < app.byId[id].pick) {
          return ask('Next question', h('p', {}, 'This question is not fully answered and you cannot come back to it.'), [['Continue', function () { app.jump(next); }], ['Stay']]);
        }
        app.jump(next);
      }
      function reveal() {
        var s = app.running; if (app.view !== 'question' || !sessions.canReveal(s)) return;
        s.revealed[s.order[s.index]] = true; persist(); app.render();
        var r = pane.querySelector('.result'); if (r) r.scrollIntoView({ block: 'nearest' });
      }
      function mark(on) {
        var s = app.running; if (app.view !== 'question') return;
        var id = s.order[s.index], at = app.data.flagged.indexOf(id);
        s.marked[id] = on;
        if (on && at < 0) app.data.flagged.push(id); else if (!on && at >= 0) app.data.flagged.splice(at, 1);
        persist(); app.render();
      }
      function notes() {
        var s = app.session(); if (!s || (app.view !== 'question' && app.view !== 'inspect')) return;
        var id = s.order[s.index], area = h('textarea', { 'aria-label': 'Note for this question' }, app.data.notes[id] || '');
        ask('Notes', area, [['Save', function () { if (area.value.trim()) app.data.notes[id] = area.value; else delete app.data.notes[id]; persist(); }], ['Cancel']]);
      }
      function finish() {
        tick();
        var s = sessions.grade(app.running, app.byId, Date.now());
        app.data.sessions.push(s); app.data.active = app.running = null; app.shown = s; persist(); go('results');
      }
      function end() {
        var s = app.running; if (!live()) return;
        var blank = s.order.filter(function (id) { return !(s.answers[id] || []).length; }).length;
        ask('End and grade', h('p', {}, blank ? blank + ' of ' + s.order.length + ' questions are unanswered. End the session and grade it?' : 'End the session and grade it?'), [['End and Grade', finish], ['Cancel']]);
      }

      function backup() {
        var a = h('a', { href: URL.createObjectURL(new Blob([JSON.stringify(app.data)], { type: 'application/json' })), download: 'ccna-practice-backup-' + new Date().toISOString().slice(0, 10) + '.json' });
        document.body.appendChild(a); a.click(); a.remove();
      }
      function restore() {
        var input = h('input', { type: 'file', accept: '.json,application/json', onchange: function () {
          var reader = new FileReader();
          reader.onload = function () {
            try { app.data = store.merge(app.data, JSON.parse(reader.result)); persist(); app.render(); say('Restore', 'Backup restored.'); } catch (e) { say('Restore', 'Could not restore: ' + e.message); }
          };
          reader.readAsText(input.files[0]);
        } });
        input.click();
      }
      function theme() {
        app.data.settings.theme = app.data.settings.theme === 'dark' ? 'light' : 'dark';
        persist(); app.render();
      }

      var menus = [
        ['File', [['New session', app.home], ['Download backup', backup], ['Restore backup', restore]]],
        ['Exam', [['Question review', function () { if (live()) go('review'); }, live], ['End and grade', end, live], ['Save and exit', app.home, live]]],
        ['Results', [['Performance', function () { go('performance'); }]]],
        ['View', [['Light or dark', theme]]],
        ['Help', [['Keyboard shortcuts', function () { say('Keyboard shortcuts', 'A to F choose an answer. Right arrow or N: next. Left arrow or P: previous. S: show answer. M: mark for review.'); }],
          ['About', function () { say('About', 'CCNA 200-301 v1.1 practice exams. All questions are original. Not affiliated with or endorsed by Cisco or Boson.'); }]]]
      ];
      var openMenu = null;
      function closeMenus() { if (openMenu) { openMenu.list.hidden = true; openMenu.button.setAttribute('aria-expanded', 'false'); openMenu = null; } }
      var menubar = h('nav', { class: 'menubar', 'aria-label': 'Menu' }, menus.map(function (m) {
        var list = h('ul', { hidden: true }), entry;
        var button = h('button', { type: 'button', 'aria-expanded': 'false', onclick: function (e) {
          e.stopPropagation();
          var was = openMenu === entry; closeMenus(); if (was) return;
          dom.clear(list);
          m[1].forEach(function (item) {
            list.appendChild(h('li', {}, h('button', { type: 'button', disabled: item[2] ? !item[2]() : false, onclick: function () { closeMenus(); item[1](); } }, item[0])));
          });
          list.hidden = false; button.setAttribute('aria-expanded', 'true'); openMenu = entry;
        } }, m[0]);
        entry = { list: list, button: button };
        return h('div', { class: 'menu' }, [button, list]);
      }));

      var tools = {};
      var toolbar = h('div', { class: 'toolbar', role: 'toolbar', 'aria-label': 'Exam commands' }, [
        ['prev', 'Previous', function () { move(-1); }], ['next', 'Next', function () { move(1); }], ['show', 'Show Answer', reveal], ['notes', 'Notes', notes],
        ['print', 'Print', function () { window.print(); }], ['review', 'Question Review', function () { go('review'); }], ['end', 'End and Grade', end]
      ].map(function (t) { return (tools[t[0]] = h('button', { class: 'tb', type: 'button', id: 'tb-' + t[0], onclick: t[2] }, [gfx.icon(t[0]), t[1]])); }));

      var title = h('span'), strip = h('div', { class: 'strip' }), pane = h('main', { class: 'pane', tabindex: '-1' }), timeCell = null;
      root.appendChild(h('div', { class: 'win' }, [
        h('header', { class: 'titlebar' }, [h('i', { 'aria-hidden': 'true' }), title]), menubar,
        h('div', { class: 'band' }, 'CCNA 200-301 v1.1 Practice Exams'),
        h('div', { class: 'frame' }, [strip, pane]), toolbar
      ]));

      function renderStrip() {
        dom.clear(strip); timeCell = null;
        var s = app.session(), on = app.view === 'question' || app.view === 'inspect';
        strip.hidden = !on && app.view !== 'review';
        if (strip.hidden) return;
        strip.appendChild(h('span', {}, 'Question ' + (s.index + 1) + ' of ' + s.order.length));
        if (s.mode === 'study' && !s.finishedAt) strip.appendChild(h('span', {}, sessions.percent(s, app.byId) + '% correct'));
        if (app.view === 'question') {
          var box = h('input', { type: 'checkbox', id: 'mark', onchange: function (e) { mark(e.target.checked); } });
          box.checked = !!s.marked[s.order[s.index]];
          strip.appendChild(h('label', {}, [box, 'Mark for review']));
        }
        if (app.view === 'inspect') strip.appendChild(h('button', { class: 'link', onclick: function () { go('results'); } }, 'Back to results'));
        if (s.timerSeconds && !s.finishedAt) { timeCell = h('span', { class: 'time', role: 'timer' }); strip.appendChild(timeCell); showTime(); }
      }
      function showTime() { if (timeCell) timeCell.textContent = 'Time left ' + views.clock(app.running.timerSeconds - app.running.elapsedMs / 1000); }

      app.render = function () {
        var focused = document.activeElement, keep = focused && (focused.id || (focused.name === 'opt' && focused.value));
        var top = pane.scrollTop;
        document.documentElement.setAttribute('data-theme', app.data.settings.theme);
        renderStrip();
        dom.clear(pane);
        var draw = views[app.view === 'inspect' ? 'question' : app.view];
        draw(app).forEach(function (n) { if (n) pane.appendChild(n); });
        if (saveFailed) pane.appendChild(h('p', { class: 'no' }, 'Progress could not be saved in this browser. Use File, Download backup.'));
        pane.scrollTop = top;
        if (keep) { var again = document.getElementById(keep) || pane.querySelector('input[name=opt][value="' + keep + '"]'); if (again) again.focus(); }
        var s = app.session(), q = app.view === 'question' || app.view === 'inspect';
        toolbar.hidden = !(q || app.view === 'review');
        tools.prev.disabled = !(q && sessions.canGoBack(s));
        tools.next.disabled = !(q && s.index < s.order.length - 1);
        tools.show.disabled = !(app.view === 'question' && sessions.canReveal(s));
        tools.notes.disabled = tools.print.disabled = !q;
        tools.review.disabled = tools.end.disabled = !live();
        title.textContent = 'CCNA Practice Exam Environment' + (s && (q || app.view === 'review') ? ' :: ' + (s.mode === 'exam' ? 'Exam mode' : 'Study mode') : '');
      };

      document.addEventListener('click', closeMenus);
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') return closeMenus();
        if (e.ctrlKey || e.metaKey || e.altKey || document.querySelector('dialog[open]')) return;
        var t = e.target, typing = t.tagName === 'SELECT' || t.tagName === 'TEXTAREA' || (t.tagName === 'INPUT' && t.type === 'number');
        if (typing || (app.view !== 'question' && app.view !== 'inspect')) return;
        var k = e.key.toLowerCase(), arrows = e.key === 'ArrowRight' || e.key === 'ArrowLeft';
        if (arrows && (t.tagName === 'PRE' || t.type === 'radio')) return;
        if (e.key === 'ArrowRight' || k === 'n') { e.preventDefault(); move(1); }
        else if (e.key === 'ArrowLeft' || k === 'p') { e.preventDefault(); move(-1); }
        else if (k === 's') reveal();
        else if (k === 'm') mark(!app.running.marked[app.running.order[app.running.index]]);
        else if (k.length === 1 && 'abcdef'.indexOf(k) >= 0 && app.view === 'question') {
          var s = app.running, id = s.optionOrder[s.order[s.index]]['abcdef'.indexOf(k)];
          if (id) app.choose(id);
        }
      });
      setInterval(function () {
        tick(); showTime();
        var s = app.running;
        if (s && live() && s.timerSeconds && s.elapsedMs / 1000 >= s.timerSeconds) {
          [].forEach.call(document.querySelectorAll('dialog'), function (d) { d.remove(); });
          finish(); say('Time is up', 'The session has been graded.');
        }
      }, 500);
      window.addEventListener('pagehide', function () { if (app.running) { tick(); persist(); } });
      app.render();
      return app;
    }
    return { start: start };
  });
