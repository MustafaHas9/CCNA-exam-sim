// DOM building from nodes and text only.
define('util/dom', [], function () {
  var SVG = 'http://www.w3.org/2000/svg';
  function fill(node, attrs, kids) {
    Object.keys(attrs || {}).forEach(function (k) {
      var v = attrs[k];
      if (v === null || v === undefined || v === false) return;
      if (k.slice(0, 2) === 'on') node.addEventListener(k.slice(2), v);
      else node.setAttribute(k, v === true ? '' : v);
    });
    [].concat(kids === undefined || kids === null ? [] : kids).forEach(function (c) {
      if (c === null || c === undefined || c === false) return;
      if (Array.isArray(c)) c.forEach(function (x) { if (x) node.appendChild(x); });
      else node.appendChild(typeof c === 'object' ? c : document.createTextNode(String(c)));
    });
    return node;
  }
  function h(tag, attrs, kids) { return fill(document.createElement(tag), attrs, kids); }
  function s(tag, attrs, kids) { return fill(document.createElementNS(SVG, tag), attrs, kids); }
  function clear(node) { while (node.firstChild) node.removeChild(node.firstChild); return node; }
  return { h: h, s: s, clear: clear };
});
