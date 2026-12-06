import fs from 'node:fs'
import path from 'node:path'
import esbuild from 'esbuild-wasm'
import postcss from 'postcss'
import tailwindcss from 'tailwindcss'
import autoprefixer from 'autoprefixer'

fs.mkdirSync('dist', { recursive: true })

const cssInput = fs.readFileSync('src/index.css', 'utf8')
const css = await postcss([tailwindcss(), autoprefixer]).process(cssInput, {
  from: 'src/index.css',
  to: 'dist/styles.css',
})
fs.writeFileSync('dist/styles.css', css.css)

await esbuild.build({
  entryPoints: ['src/main.jsx'],
  outfile: 'dist/app.js',
  bundle: true,
  format: 'iife',
  platform: 'browser',
  target: ['es2020'],
  minify: true,
  loader: { '.jsx': 'jsx' },
  jsx: 'automatic',
})

let html = fs.readFileSync('index.html', 'utf8')
html = html
  .replace('<link rel="preconnect" href="https://fonts.googleapis.com"/>', '')
  .replace(/<link href="https:\/\/fonts\.googleapis\.com[^>]+>/, '<link rel="stylesheet" href="./styles.css"/><link rel="stylesheet" href="./app.css"/>')
  .replace('<script type="module" src="/src/main.jsx"></script>', '<script src="./app.js"></script>')
fs.writeFileSync('dist/index.html', html)
