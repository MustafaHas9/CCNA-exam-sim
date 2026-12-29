// Loads the non-UI modules in Node for validation and tests.
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const context = vm.createContext({ console });
for (const f of require('./files')) {
  if (/src\/(ui|store)\/|main\.js$|dom\.js$/.test(f)) continue;
  vm.runInContext(fs.readFileSync(path.join(__dirname, '..', f), 'utf8'), context, { filename: f });
}
module.exports = (id) => context.need(id);
