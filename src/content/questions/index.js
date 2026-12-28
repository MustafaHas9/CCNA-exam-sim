// The question bank: every batch, with the short form expanded. Answers are option letters in the order written here.
define('content/questions', ['content/batch-01'], function () {
  var batches = [].slice.call(arguments);
  return [].concat.apply([], batches).map(function (o) {
    o.domain = Number(o.objective.split('.')[0]);
    o.options = o.options.map(function (text, i) { return { id: 'abcdef'.charAt(i), text: text }; });
    o.answer = o.answer.split('');
    o.pick = o.answer.length;
    o.type = o.pick === 1 ? 'single' : 'multi';
    o.code = o.code ? o.code.join('\n') : null;
    o.jitlDay = null;
    o.reviewed = false;
    return o;
  });
});
