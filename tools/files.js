// Source files in load order. Question batch files are picked up automatically.
const batches = require('fs').readdirSync(require('path').join(__dirname, '../src/content/questions'))
  .filter((f) => /^batch-\d+\.js$/.test(f)).sort().map((f) => 'src/content/questions/' + f);
module.exports = [
  'src/boot/loader.js', 'src/content/blueprint.js', 'src/content/questions/kit.js', ...batches, 'src/content/questions/audit.js', 'src/content/questions/index.js', 'src/util/rand.js', 'src/util/dom.js',
  'src/engine/scoring.js', 'src/engine/select.js', 'src/engine/session.js', 'src/analytics/stats.js', 'src/store/store.js',
  'src/ui/graphics.js', 'src/ui/views.js', 'src/ui/app.js', 'src/boot/main.js'
];
