const fs = require('node:fs');
const path = require('node:path');

const source = path.dirname(require.resolve('@fontsource/poppins/package.json'));
const target = path.resolve(__dirname, '..', 'public', 'fonts');
fs.mkdirSync(target, { recursive: true });

const css = [];
for (const weight of [400, 500, 600, 700]) {
  const file = `poppins-latin-${weight}-normal.woff2`;
  fs.copyFileSync(path.join(source, 'files', file), path.join(target, file));
  css.push(`@font-face{font-family:'Poppins';font-style:normal;font-weight:${weight};font-display:swap;src:url('./${file}') format('woff2');}`);
}
fs.writeFileSync(path.join(target, 'poppins.css'), css.join('\n') + '\n');
fs.copyFileSync(path.join(source, 'LICENSE'), path.join(target, 'OFL.txt'));
console.log('Font Poppins 400, 500, 600, dan 700 disiapkan di public/fonts.');
