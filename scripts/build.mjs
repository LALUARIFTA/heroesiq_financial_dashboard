import fs from 'node:fs/promises';
import path from 'node:path';
import postcss from 'postcss';
import tailwindcss from 'tailwindcss';
import autoprefixer from 'autoprefixer';

const root = process.cwd();
const dist = path.join(root, 'dist');
await fs.rm(dist, { recursive: true, force: true });
await fs.mkdir(path.join(dist, 'assets/css'), { recursive: true });
await fs.mkdir(path.join(dist, 'assets/js'), { recursive: true });

const input = await fs.readFile(path.join(root, 'src/assets/css/styles.css'), 'utf8');
const result = await postcss([tailwindcss({ config: path.join(root, 'tailwind.config.cjs') }), autoprefixer]).process(input, {
  from: path.join(root, 'src/assets/css/styles.css'),
  to: path.join(dist, 'assets/css/styles.css')
});
await fs.writeFile(path.join(dist, 'assets/css/styles.css'), result.css);
await fs.copyFile(path.join(root, 'src/index.html'), path.join(dist, 'index.html'));
await fs.copyFile(path.join(root, 'src/assets/js/app.js'), path.join(dist, 'assets/js/app.js'));
console.log(`Built static site in ${path.relative(root, dist)}/`);
