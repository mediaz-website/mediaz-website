// Real shoot photos are stored as .b64 text (binary push limits) and
// decoded into dist/images at build time, like the PWA icons.
import { mkdirSync, readFileSync, writeFileSync, readdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const srcDir = join(root, 'scripts', 'photos')
const outDir = join(root, 'dist', 'images')
mkdirSync(outDir, { recursive: true })
for (const file of readdirSync(srcDir)) {
  if (!file.endsWith('.webp.b64')) continue
  const base64 = readFileSync(join(srcDir, file), 'utf8').replace(/\s/g, '')
  writeFileSync(join(outDir, file.replace(/\.b64$/, '')), Buffer.from(base64, 'base64'))
}
console.log('Shoot photos generated in dist/images')
