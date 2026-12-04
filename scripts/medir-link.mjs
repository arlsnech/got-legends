// ─── medir-link — tamanho do link de compartilhamento ───────────
// Linha de base reexecutável do projeto (DEC-043). Mede o código do link
// `#b=` (encodeBuildLink) de N builds aleatórias por classe e confere a ida e
// volta de cada uma (decodeBuildLink devolve a mesma build e o mesmo nome).
//
// Uso:   npm run medir:link
//        npm run medir:link -- --n 500 --semente 7 --nome "Outra Build"
// Saída: tabela em texto. Código de saída: 0 se toda ida e volta bateu,
//        1 se alguma falhou, 2 se o argumento é inválido ou o Node não tem
//        CompressionStream('deflate-raw').
//
// Mesma semente = mesmos números: o Math.random é trocado por um gerador com
// semente ANTES de sortear, porque o randomBuild usa o Math.random global.
// Os padrões repetem a medição da análise 261116 (M2): 200 por classe e o
// nome «Minha Build de Teste».

import { CLASSES } from '../src/data.js';
import { createEmptyBuild, randomBuild, encodeBuildLink, decodeBuildLink } from '../src/logic.js';

/** Erro de uso ou de ambiente: mensagem curta e código 2, sem pilha. */
function sair(mensagem) {
  console.error(`medir-link: ${mensagem}`);
  process.exit(2);
}

/** Lê --n, --semente e --nome da linha de comando; o resto fica no padrão. */
function lerArgs(argv) {
  const args = { n: 200, semente: 1, nome: 'Minha Build de Teste' };
  for (let i = 0; i < argv.length; i++) {
    const valor = argv[i + 1];
    if (argv[i] === '--n')       { args.n = Number(valor); i++; }
    else if (argv[i] === '--semente') { args.semente = Number(valor); i++; }
    else if (argv[i] === '--nome')    { args.nome = valor ?? ''; i++; }
  }
  if (!Number.isInteger(args.n) || args.n < 1) sair('--n precisa ser um inteiro >= 1');
  if (!Number.isInteger(args.semente)) sair('--semente precisa ser um inteiro');
  return args;
}

/** Gerador mulberry32: rápido, com semente, bom o bastante para sortear builds. */
function mulberry32(semente) {
  let a = semente >>> 0;
  return function () {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** mín, mediana, p90, máx e média de uma lista de números. */
function resumo(valores) {
  const v = [...valores].sort((x, y) => x - y);
  const q = p => v[Math.min(v.length - 1, Math.floor(p * v.length))];
  const media = v.reduce((s, x) => s + x, 0) / v.length;
  return { min: v[0], mediana: q(0.5), p90: q(0.9), max: v[v.length - 1], media: Math.round(media) };
}

/** Uma linha da tabela, com colunas de largura fixa. */
function linha(rotulo, vazia, r) {
  const c = x => String(x).padStart(8);
  return rotulo.padEnd(10) + c(vazia) + c(r.min) + c(r.mediana) + c(r.p90) + c(r.max) + c(r.media);
}

async function main() {
  // O navegador tem deflate-raw há anos; o Node, só nas versões recentes.
  try { new CompressionStream('deflate-raw'); }
  catch {
    sair(`este Node (${process.version}) não tem CompressionStream('deflate-raw').`);
  }

  const args = lerArgs(process.argv.slice(2));
  Math.random = mulberry32(args.semente);

  console.log('medir-link — caracteres do código do link #b= (encodeBuildLink)');
  console.log(`node ${process.version} · ${args.n} builds por classe · semente ${args.semente} · nome «${args.nome}»`);
  console.log('');
  console.log('classe'.padEnd(10) + ['vazia', 'mín', 'mediana', 'p90', 'máx', 'média'].map(s => s.padStart(8)).join(''));

  const todos = [];
  const falhas = [];
  for (const cls of CLASSES) {
    const vazia = (await encodeBuildLink(createEmptyBuild(cls.id), args.nome)).length;
    const tamanhos = [];
    for (let i = 0; i < args.n; i++) {
      const build = randomBuild(createEmptyBuild(cls.id));
      const codigo = await encodeBuildLink(build, args.nome);
      tamanhos.push(codigo.length);
      // Ida e volta: o que sai do link tem de ser a build que entrou, sem ajuste nem aviso
      const r = await decodeBuildLink(codigo);
      const igual = r.ok && r.name === args.nome && !r.dropped && !r.fixed
        && JSON.stringify(r.build) === JSON.stringify(build);
      if (!igual) falhas.push({ classe: cls.id, i, codigo, r });
    }
    todos.push(...tamanhos);
    console.log(linha(cls.id, vazia, resumo(tamanhos)));
  }
  console.log(linha('todas', '—', resumo(todos)));
  console.log('');
  console.log(`ida e volta: ${todos.length - falhas.length}/${todos.length} iguais`);

  if (falhas.length) {
    const f = falhas[0];
    console.error(`primeira falha: ${f.classe} #${f.i} → ok=${f.r.ok} dropped=${f.r.dropped ?? '-'} fixed=${f.r.fixed ?? '-'} code=${f.r.code ?? '-'}`);
    console.error(`código: ${f.codigo}`);
    process.exit(1);
  }
}

main();
