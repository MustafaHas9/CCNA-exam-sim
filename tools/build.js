// Builds dist/ccna-practice-exams.html from src/.
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');

const css = read('src/ui/styles.css');
const js = require('./files').map(read).join('\n').replace(/<\/script/gi, '<\\/script');
const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>CCNA Practice Exams</title>
<style>
${css}</style>
</head>
<body>
<div id="app" style="height:100%"></div>
<script>
${js}</script>
</body>
</html>
`;
fs.mkdirSync(path.join(root, 'dist'), { recursive: true });
fs.writeFileSync(path.join(root, 'dist', 'ccna-practice-exams.html'), html);
console.log(`dist/ccna-practice-exams.html ${(html.length / 1024).toFixed(0)} KB`);
if (html.length > 8 * 1024 * 1024) process.exit(1);
