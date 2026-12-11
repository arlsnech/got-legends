// ─── medir-texto — o texto exportado contra uma mensagem do Discord ───
// Linha de base reexecutável (DEC-046), irmã do medir-link. Mede o texto que o
// botão «Texto» copia — o `generateBuildText` de PRODUÇÃO — em N builds
// aleatórias por classe, nos três níveis, em PT e EN, com e sem o link, e
// confere que cada parte de `splitForMessage` cabe numa mensagem (2.000).
// Testa também a `splitForMessage` em casos montados à mão.
//
// Uso:   npm run medir:texto
//        npm run medir:texto -- --n 500 --semente 7 --nome "Outra Build"
// Saída: tabela em texto. Código de saída: 0 se toda parte cabe e todo caso
//        da splitForMessage passa; 1 se algum falha; 2 com argumento inválido
//        ou sem o esbuild / o CompressionStream('deflate-raw').
//
// O `generateBuildText` mora no `App.jsx` (JSX, com React): o script o
// empacota com o esbuild que vem com o Vite, acrescentando o export só na
// memória — o arquivo do produto não muda. Mesma semente = mesmos números.

import { tmpdir } from 'node:os'
import { join, dirname } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { readFileSync } from 'node:fs'
import { CLASSES } from '../src/data.js'
import { createEmptyBuild, randomBuild, computeStats, encodeBuildLink, splitForMessage, MESSAGE_MAX } from '../src/logic.js'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
// Origem do link: a do GitHub Pages, o link do README (a mais longa conhecida).
const ORIGIN = 'https://arlsnech.github.io/got-legends/#b='

/** Erro de uso ou de ambiente: mensagem curta e código 2, sem pilha. */
function sair(mensagem) {
  console.error(`medir-texto: ${mensagem}`)
  process.exit(2)
}

/** Lê --n, --semente e --nome; os padrões são os do medir-link. */
function lerArgs(argv) {
  const args = { n: 200, semente: 1, nome: 'Minha Build de Teste' }
  for (let i = 0; i < argv.length; i++) {
    const valor = argv[i + 1]
    if (argv[i] === '--n')            { args.n = Number(valor); i++ }
    else if (argv[i] === '--semente') { args.semente = Number(valor); i++ }
    else if (argv[i] === '--nome')    { args.nome = valor ?? ''; i++ }
  }
  if (!Number.isInteger(args.n) || args.n < 1) sair('--n precisa ser um inteiro >= 1')
  if (!Number.isInteger(args.semente)) sair('--semente precisa ser um inteiro')
  return args
}

/** Gerador mulberry32, o mesmo do medir-link. */
function mulberry32(semente) {
  let a = semente >>> 0
  return function () {
    a = (a + 0x6D2B79F5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** Empacota o App.jsx com o export do gerador e devolve a função. */
async function carregarGerador() {
  let esbuild
  try { esbuild = await import('esbuild') } catch { sair('esbuild não encontrado (rode npm install)') }
  const saida = join(tmpdir(), `medir-texto-${process.pid}.mjs`)
  await esbuild.build({
    entryPoints: [join(ROOT, 'src/App.jsx')],
    bundle: true, platform: 'node', format: 'esm', jsx: 'automatic',
    outfile: saida, logLevel: 'error',
    loader: { '.css': 'empty' },
    define: { 'import.meta.env': '{"BASE_URL":"/"}' },
    plugins: [{
      name: 'exporta-gerador',
      setup(b) {
        b.onLoad({ filter: /[\\/]src[\\/]App\.jsx$/ }, args => ({
          contents: readFileSync(args.path, 'utf8') + '\nexport { generateBuildText }\n',
          loader: 'jsx',
        }))
      },
    }],
  })
  return (await import(pathToFileURL(saida).href)).generateBuildText
}

/** Casos montados à mão da splitForMessage: [nome, ok]. */
function casosDoCorte() {
  const linhas = Array.from({ length: 60 }, (_, i) => `  • linha ${i} ` + 'x'.repeat(40))
  const longo = linhas.join('\n')
  const semQuebra = Array.from({ length: 500 }, () => 'palavra').join(' ')
  const semEspaco = 'y'.repeat(2500)
  const emoji = 'z'.repeat(MESSAGE_MAX - 1) + '😀' + 'w'.repeat(10)
  const cabe = (ps) => ps.every(p => p.length <= MESSAGE_MAX)
  const r = []
  r.push(['texto vazio volta uma parte vazia', JSON.stringify(splitForMessage('')) === '[""]'])
  r.push(['texto que cabe volta intacto', splitForMessage('a\nb')[0] === 'a\nb'])
  const p1 = splitForMessage(longo)
  r.push(['corte por linha: cabe e não perde linha', cabe(p1) && p1.join('\n') === longo])
  r.push(['corte por linha: a indentação fica', p1.every(p => p.startsWith('  • '))])
  const p2 = splitForMessage(semQuebra)
  r.push(['linha sem quebra: corta no espaço', cabe(p2) && p2.join(' ') === semQuebra])
  const p3 = splitForMessage(semEspaco)
  r.push(['sem espaço: corta no teto', cabe(p3) && p3.join('') === semEspaco])
  const p4 = splitForMessage(emoji)
  r.push(['não parte um emoji ao meio', cabe(p4) && p4.join('') === emoji && !/[\uD800-\uDBFF]$/.test(p4[0])])
  return r
}

async function main() {
  try { new CompressionStream('deflate-raw') } catch { sair(`este Node (${process.version}) não tem CompressionStream('deflate-raw').`) }
  const args = lerArgs(process.argv.slice(2))
  const gerar = await carregarGerador()
  Math.random = mulberry32(args.semente)

  console.log(`medir-texto — caracteres do texto exportado (generateBuildText) contra ${MESSAGE_MAX} por mensagem`)
  console.log(`node ${process.version} · ${args.n} builds por classe · semente ${args.semente} · nome «${args.nome}» · link ${ORIGIN}…`)
  console.log('')

  const linhas = {}
  let falhas = 0
  for (const cls of CLASSES) for (let i = 0; i < args.n; i++) {
    const build = randomBuild(createEmptyBuild(cls.id))
    const stats = computeStats(build)
    const link = ORIGIN + await encodeBuildLink(build, args.nome)
    for (const mode of ['build', 'detailed', 'stats']) for (const lang of ['pt', 'en']) for (const comLink of [false, true]) {
      const texto = gerar({ build, stats, lang, buildName: args.nome, mode, includeShareCode: comLink, shareLink: comLink ? link : '' })
      const partes = splitForMessage(texto)
      const k = `${mode}|${lang}|${comLink ? 'com' : 'sem'}`
      const r = linhas[k] ??= { n: 0, max: 0, acima: 0, maxPartes: 0, maxParte: 0 }
      r.n++
      r.max = Math.max(r.max, texto.length)
      if (texto.length > MESSAGE_MAX) r.acima++
      r.maxPartes = Math.max(r.maxPartes, partes.length)
      const maior = Math.max(...partes.map(p => p.length))
      r.maxParte = Math.max(r.maxParte, maior)
      if (maior > MESSAGE_MAX) falhas++
    }
  }

  const c = (x, w = 8) => String(x).padStart(w)
  console.log('nivel     idioma link       n   texto max  acima do teto  partes max  maior parte')
  for (const [k, r] of Object.entries(linhas)) {
    const [m, l, lk] = k.split('|')
    console.log(`${m.padEnd(9)} ${l.padEnd(6)} ${lk.padEnd(4)} ${c(r.n, 6)} ${c(r.max, 11)} ${c(r.acima, 14)} ${c(r.maxPartes, 11)} ${c(r.maxParte, 12)}`)
  }
  console.log('')
  console.log(`partes acima de ${MESSAGE_MAX}: ${falhas}`)

  const casos = casosDoCorte()
  const ruins = casos.filter(([, ok]) => !ok)
  console.log(`splitForMessage: ${casos.length - ruins.length}/${casos.length} casos certos`)
  for (const [nome] of ruins) console.error(`  falhou: ${nome}`)

  if (falhas || ruins.length) process.exit(1)
}

main()
