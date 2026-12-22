// Внутри node_modules Nuxt не подставляет авто-импорты, а витрина (playground)
// берёт src/ напрямую и подставляет — поэтому забытый `import { computed }`
// на витрине работает, а в приложении падает. Скрипт ищет такие пропуски.
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'

const GLOBALS = [
  // vue
  'ref', 'computed', 'watch', 'watchEffect', 'reactive', 'onMounted', 'onBeforeUnmount', 'onUnmounted',
  'onBeforeMount', 'nextTick', 'toRef', 'toRefs', 'useSlots', 'useAttrs', 'useId', 'shallowRef', 'provide',
  'inject', 'h', 'readonly', 'unref', 'isRef', 'markRaw', 'useTemplateRef', 'resolveComponent',
  // nuxt
  'useRoute', 'useRouter', 'navigateTo', 'useNuxtApp', 'useHead', 'useState', 'useCookie', 'useRuntimeConfig',
  // свои
  'useTlToast', 'tlToastManager', 'useTlPagedSort', 'useTlAttrs', 'tlPaint', 'tlControl', 'tlBox',
  'tlColorByName', 'tlMoney', 'tlNumber', 'tlDate', 'tlInitials',
]
const COMPONENTS = ['NuxtLink']

const files = []
const walk = (d) => readdirSync(d).forEach((n) => {
  const p = join(d, n)
  if (statSync(p).isDirectory()) walk(p)
  else if (/\.(vue|ts)$/.test(n)) files.push(p)
})
walk('src/runtime')

const strip = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '')
let bad = 0
for (const f of files) {
  const src = readFileSync(f, 'utf8')
  const script = f.endsWith('.ts') ? src : (src.match(/<script[^>]*setup[^>]*>([\s\S]*?)<\/script>/)?.[1] ?? '')
  const template = f.endsWith('.vue') ? (src.match(/<template>([\s\S]*)<\/template>/)?.[1] ?? '') : ''
  const code = strip(script)
  const known = new Set()
  for (const m of code.matchAll(/import\s+(?:type\s+)?\{([^}]*)\}\s+from/g))
    m[1].split(',').forEach((n) => { const k = n.replace(/\btype\s+/, '').split(/\s+as\s+/).pop().trim(); if (k) known.add(k) })
  for (const m of code.matchAll(/import\s+(\w+)\s+from/g)) known.add(m[1])
  for (const m of code.matchAll(/(?:function|const|let)\s+(\w+)/g)) known.add(m[1])
  const miss = new Set()
  for (const n of GLOBALS) {
    if (known.has(n)) continue
    const re = new RegExp(`(?<![\\w.$-])${n}\\s*[(<]`)
    if (re.test(code) || (f.endsWith('.vue') && !/^(ref|h)$/.test(n) && re.test(template))) miss.add(n)
  }
  for (const c of COMPONENTS) if (!known.has(c) && new RegExp(`<${c}[\\s>/]`).test(template)) miss.add(c)
  if (miss.size) { bad++; console.error(`${f}: нет импорта ${[...miss].join(', ')}`) }
}
if (bad) { console.error(`\nФайлов с пропущенными импортами: ${bad}`); process.exit(1) }
console.log(`Импорты в порядке (${files.length} файлов)`)
