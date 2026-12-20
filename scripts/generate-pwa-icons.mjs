// PWA icons build time par decode hote hain (source .b64 text me rakha hai,
// taaki binary file ke bina bhi repo se seedha deploy ho sake).
// Icons asal Mediazz Hub logo (public/mediazz-logo.png) se bane hain.
import { mkdirSync, readFileSync, writeFileSync, readdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const srcDir = join(root, 'scripts', 'pwa-icons')
const outDir = join(root, 'dist', 'icons')
mkdirSync(outDir, { recursive: true })
for (const file of readdirSync(srcDir)) {
  if (!file.endsWith('.png.b64')) continue
  const base64 = readFileSync(join(srcDir, file), 'utf8').replace(/\s/g, '')
  writeFileSync(join(outDir, file.replace(/\.b64$/, '')), Buffer.from(base64, 'base64'))
}
console.log('PWA icons generated in dist/icons')
