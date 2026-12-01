import fs from 'node:fs';
import path from 'node:path';

const required = [
  'src/layouts/main.pug',
  'src/pages/index.pug',
  'src/data/site.pug',
  'src/styles/main.scss',
  'src/styles/abstracts/_tokens.scss',
  'vite.config.js',
  'postcss.config.js',
  '.stylelintrc.json',
  '.husky/pre-commit',
];
const missing = required.filter((file) => !fs.existsSync(file));
const imageDir = 'public/assets';
const formats = ['jpg', 'webp', 'avif'];
const names = [...Array(9)]
  .map((_, i) => `work-${String(i + 1).padStart(2, '0')}`)
  .concat(
    [...Array(4)].map((_, i) => `journal-${String(i + 1).padStart(2, '0')}`),
    ['avatar-01'],
  );
for (const name of names) {
  for (const width of [400, 800]) {
    for (const ext of formats) {
      const filename = path.join(imageDir, `${name}-${width}.${ext}`);
      if (!fs.existsSync(filename)) missing.push(filename);
    }
  }
}
if (missing.length) {
  console.error('Missing files:\n' + missing.join('\n'));
  process.exitCode = 1;
} else {
  console.log('OK: project files and 84 responsive image variants are present.');
}
