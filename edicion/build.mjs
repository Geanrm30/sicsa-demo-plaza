import { transform } from 'esbuild'
import { readFileSync, writeFileSync } from 'node:fs'

const read = file => readFileSync(new URL(file, import.meta.url), 'utf8')
const base = read('src/base.js')
const marker = '__SICSA_COMPONENTS__();'
if (base.split(marker).length !== 2) throw new Error('Falta el punto de integración único de los componentes')

const { code } = await transform(read('src/obra.jsx'), {
  loader: 'jsx',
  jsxFactory: 'U.createElement',
  jsxFragment: 'U.Fragment'
})
const output = await transform(base.replace(marker, () => code), { minify: true })
writeFileSync(new URL('../assets/obra.js', import.meta.url), output.code)
await import('./integridad.mjs')
