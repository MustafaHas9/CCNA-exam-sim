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

  function arrow(x1, y1, x2, y2) {
    var a = Math.atan2(y2 - y1, x2 - x1), r = 4.2;
    return 'M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + 'M' + (x2 - r * Math.cos(a - 0.6)) + ' ' + (y2 - r * Math.sin(a - 0.6)) + 'L' + x2 + ' ' + y2 +
      'L' + (x2 - r * Math.cos(a + 0.6)) + ' ' + (y2 - r * Math.sin(a + 0.6));
  }
  var SYMBOLS = {
    router: function () {
      return [s('circle', { r: 22, fill: 'var(--sym)' }), path(arrow(-5, 0, -16, 0) + arrow(5, 0, 16, 0) + arrow(0, -16, 0, -5) + arrow(0, 16, 0, 5), '#fff', 2.2)];
    },
    switch: function () {
      return [s('rect', { x: -26, y: -16, width: 52, height: 32, rx: 4, fill: 'var(--sym)' }),
        path(arrow(-4, -6, -19, -6) + arrow(4, -6, 19, -6) + arrow(-19, 6, -4, 6) + arrow(19, 6, 4, 6), '#fff', 2.2)];
    },
    pc: function () { return [s('rect', { x: -17, y: -15, width: 34, height: 23, rx: 2, fill: 'var(--sym)' }), path('M-9 15H9M0 8v7', 'var(--sym)', 3)]; },
    server: function () { return [s('rect', { x: -13, y: -19, width: 26, height: 38, rx: 3, fill: 'var(--sym)' }), path('M-7 -9H7M-7 0H7M-7 9H7', '#fff', 2)]; }
  };
  // ex = { label, nodes: [{id,type,x,y,label,sub}], links: [[a,b]] }
  function exhibit(ex) {
    var at = {}, kids = [];
    ex.nodes.forEach(function (n) { at[n.id] = n; });
    ex.links.forEach(function (l) { var a = at[l[0]], b = at[l[1]]; kids.push(path('M' + a.x + ' ' + a.y + 'L' + b.x + ' ' + b.y, 'var(--ink-2)', 1.8)); });
    ex.nodes.forEach(function (n) {
      var low = n.type === 'switch';
      kids.push(s('g', { transform: 'translate(' + n.x + ' ' + n.y + ')' }, SYMBOLS[n.type]().concat([
        s('text', { y: low ? 34 : -44, 'text-anchor': 'middle', class: 'lbl' }, n.label),
        n.sub ? s('text', { y: low ? 50 : -29, 'text-anchor': 'middle', class: 'lbl-sub' }, n.sub) : null
      ])));
    });
    return s('svg', { class: 'exhibit', viewBox: '0 0 480 ' + (Math.max.apply(null, ex.nodes.map(function (n) { return n.y; })) + 60), role: 'img', 'aria-label': ex.label }, kids);
  }
  return { icon: icon, exhibit: exhibit };
});
