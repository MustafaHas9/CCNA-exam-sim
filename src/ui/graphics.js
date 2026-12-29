// Toolbar icons and network exhibits, drawn as original SVG.
define('ui/graphics', ['util/dom'], function (dom) {
  var s = dom.s;
  function path(d, stroke, width, fill) { return s('path', { d: d, stroke: stroke, 'stroke-width': width, fill: fill || 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }); }
  function disc(d) { return [s('circle', { cx: 16, cy: 16, r: 13, fill: '#12861f', stroke: '#075c10', 'stroke-width': 1.5 }), path(d, '#fff', 3.5)]; }
  var ICONS = {
    prev: function () { return disc('M23 16H10M15 10l-6 6 6 6'); },
    next: function () { return disc('M9 16h13M17 10l6 6-6 6'); },
    show: function () { return [path('M7 4h14l5 5v19H7z', '#8a93a3', 1.2, '#fff'), s('circle', { cx: 15, cy: 17, r: 6, fill: '#cfe6fb', stroke: '#3b6ea8', 'stroke-width': 2 }), path('M20 22l6 6', '#3b6ea8', 3)]; },
    notes: function () { return [path('M5 5h22v17l-6 6H5z', '#b79a14', 1.2, '#fbe35a'), path('M27 22h-6v6', '#b79a14', 1.2, '#fff3a6'), path('M9 11h14M9 16h14', '#b79a14', 1.5)]; },
    print: function () { return [path('M10 4h12v9H10z', '#6b7280', 1.2, '#fff'), s('rect', { x: 4, y: 13, width: 24, height: 10, rx: 2, fill: '#b9c0ca', stroke: '#6b7280' }), path('M9 19h14v9H9z', '#6b7280', 1.2, '#fff')]; },
    review: function () { return [path('M6 5h17v23H6z', '#8a93a3', 1.2, '#fff'), path('M10 12h9M10 17h9M10 22h6', '#8a93a3', 1.4), path('M27 5L15 21', '#c98a12', 4), path('M25 25L13 12', '#4b6f9c', 2.5)]; },
    end: function () { return [path('M6 4h18v24H6z', '#8a93a3', 1.2, '#fff'), path('M10 16l6 8L28 5', '#c4161c', 4)]; }
  };
  function icon(name) { return s('svg', { viewBox: '0 0 32 32', 'aria-hidden': 'true', focusable: 'false' }, ICONS[name]()); }

  // Network exhibits. Original drawings in the style of the usual Cisco topology icons.
  // ex = { label, w, h, nodes: [{ id, type, x, y, name, note: [lines], up }], links: [{ ends: [id, id], a: [lines], b: [lines], mid, off }] }
  // a and b are printed beside the first and second end of a link; off shifts a link sideways to draw parallel links.
  function arrow(x1, y1, x2, y2) {
    var a = Math.atan2(y2 - y1, x2 - x1), r = 6;
    return 'M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + 'M' + (x2 - r * Math.cos(a - 0.6)) + ' ' + (y2 - r * Math.sin(a - 0.6)) + 'L' + x2 + ' ' + y2 +
      'L' + (x2 - r * Math.cos(a + 0.6)) + ' ' + (y2 - r * Math.sin(a + 0.6));
  }
  function shape(d, fill) { return s('path', { d: d, fill: fill || '#1a86c8', stroke: '#0c5684', 'stroke-width': 1.2, 'stroke-linejoin': 'round' }); }
  var SYMBOLS = {
    router: function () {
      return [shape('M-42 -9V12A42 14 0 0 0 42 12V-9Z'), s('ellipse', { cx: 0, cy: -9, rx: 42, ry: 14, fill: '#3aa3dd', stroke: '#0c5684', 'stroke-width': 1.2 }),
        path(arrow(-27, -17, -7, -11) + arrow(27, -1, 7, -7) + arrow(7, -12, 27, -17) + arrow(-7, -6, -27, -1), '#fff', 2)];
    },
    switch: function () {
      return [shape('M-44 -6L-30 -22H46L32 -6Z', '#3aa3dd'), shape('M32 -6L46 -22V6L32 22Z', '#126a9f'), shape('M-44 -6H32V22H-44Z'),
        path(arrow(3, -18, 30, -18) + arrow(-5, -10, 22, -10) + arrow(-6, -18, -28, -18) + arrow(-12, -10, -35, -10), '#fff', 1.8)];
    },
    pc: function () {
      return [shape('M-22 -22H22V8H-22Z'), s('rect', { x: -17, y: -17, width: 34, height: 20, fill: '#bfe3f8' }), shape('M-5 8H5L8 17H-8Z', '#126a9f'), shape('M-16 17H16V21H-16Z', '#126a9f')];
    },
    server: function () {
      return [shape('M-15 -20L-8 -26H18L11 -20Z', '#3aa3dd'), shape('M11 -20L18 -26V16L11 22Z', '#126a9f'), shape('M-15 -20H11V22H-15Z'), path('M-10 -12H6M-10 -5H6M-10 2H6', '#fff', 2)];
    },
    phone: function () {
      return [shape('M-22 14L-16 -16H16L22 14Z'), s('rect', { x: -9, y: -11, width: 18, height: 8, fill: '#bfe3f8' }), path('M-9 3H9M-10 9H10', '#fff', 2)];
    },
    cloud: function () {
      return [shape('M-30 20C-50 20 -52 -6 -32 -8C-34 -26 -8 -32 2 -18C14 -30 38 -22 34 -6C52 -4 50 20 30 20Z', '#d7ecfa')];
    },
    ap: function () {
      return [shape('M-30 4H30V18H-30Z'), path('M-9 -5Q0 -14 9 -5M-16 -12Q0 -28 16 -12', '#1a86c8', 2.5), s('circle', { cx: 0, cy: 0, r: 3, fill: '#1a86c8' })];
    }
  };
  var ENDS = { pc: 1, server: 1, phone: 1, ap: 1 };
  function text(x, y, value, cls, anchor) { return s('text', { x: Math.round(x), y: Math.round(y), 'text-anchor': anchor || 'middle', class: cls }, value); }
  function drawNode(n) {
    var parts = SYMBOLS[n.type](), notes = n.note || [], y;
    if (ENDS[n.type]) {
      y = n.up ? -34 - notes.length * 15 : 37;
      if (n.name) parts.push(text(0, y, n.name, 'lbl'));
      notes.forEach(function (t, i) { parts.push(text(0, y + 15 * (i + 1), t, 'lbl-sub')); });
    } else {
      if (n.name) parts.push(text(n.type === 'switch' ? -6 : 0, n.type === 'switch' ? 13 : n.type === 'cloud' ? 8 : 18, n.name, n.type === 'cloud' ? 'on-cloud' : 'on-icon'));
      y = n.up ? -30 - notes.length * 15 : 40;
      notes.forEach(function (t, i) { parts.push(text(0, y + 15 * i, t, 'lbl-sub')); });
    }
    return s('g', { transform: 'translate(' + n.x + ' ' + n.y + ')' }, parts);
  }
  function exhibit(ex) {
    var at = {}, lines = [], labels = [], w = ex.w || 520, h = ex.h || 140;
    ex.nodes.forEach(function (n) { at[n.id] = n; });
    ex.links.forEach(function (l) {
      var a = at[l.ends[0]], b = at[l.ends[1]], len = Math.sqrt((b.x - a.x) * (b.x - a.x) + (b.y - a.y) * (b.y - a.y));
      var ux = (b.x - a.x) / len, uy = (b.y - a.y) / len, nx = -uy, ny = ux, off = l.off || 0;
      if (ny > 0 || (ny === 0 && nx < 0)) { nx = -nx; ny = -ny; }
      lines.push(path('M' + (a.x + nx * off) + ' ' + (a.y + ny * off) + 'L' + (b.x + nx * off) + ' ' + (b.y + ny * off), 'var(--ink-2)', 1.8));
      [[a, ux, uy, l.a], [b, -ux, -uy, l.b]].forEach(function (end) {
        if (!end[3]) return;
        var n = end[0], dx = end[1], dy = end[2], flat = Math.abs(dy) < 0.2;
        var d = Math.min(50 / (Math.abs(dx) || 0.01), 34 / (Math.abs(dy) || 0.01)) + 6;
        var x = n.x + dx * d + nx * off, y = n.y + dy * d + ny * off;
        end[3].forEach(function (t, i) {
          if (!t) return;
          if (flat) labels.push(text(x, y + (i ? 16 + (i - 1) * 14 : -7), t, 'lbl-sub', dx > 0 ? 'start' : 'end'));
          else {
            var right = nx > 0.2 || (Math.abs(nx) <= 0.2 && n.x >= w / 2);
            labels.push(text(x + (right ? 9 : -9), y + 4 + i * 14, t, 'lbl-sub', right ? 'start' : 'end'));
          }
        });
      });
      // The label for the whole link sits above it, or below it when the ends already have labels above.
      if (l.mid) {
        var side = l.a && l.b ? -1 : 1, gap = side > 0 ? off + 9 : 14 - off;
        labels.push(text((a.x + b.x) / 2 + side * nx * gap, (a.y + b.y) / 2 + side * ny * gap + (side > 0 ? -1 : 4), l.mid, 'lbl-sub', nx > 0.3 ? 'start' : nx < -0.3 ? 'end' : 'middle'));
      }
    });
    return s('svg', { class: 'exhibit', viewBox: '0 0 ' + w + ' ' + h, style: 'max-width:' + w + 'px', role: 'img', 'aria-label': ex.label },
      lines.concat(ex.nodes.map(drawNode), labels));
  }
  return { icon: icon, exhibit: exhibit };
});
