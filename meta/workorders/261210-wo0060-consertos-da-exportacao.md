# WO 0060 — Consertos da exportacao (C1, C5, C6, C9, C4, C8) e saida de src/v1-v4

> **Por que WO:** operacao de git arriscada (`git rm` de 8 arquivos em `src/v1`-`src/v4`, que o chat nao apaga) e codigo do produto com build.
> **Forma:** conferencia · **Tipo:** codigo
> **Ancoras lidas em:** HEAD `75576aa` («docs(meta): registra o fecho do merge do kit v1.172.0»), com `GIT_OPTIONAL_LOCKS=0 git log -3 --oneline` em 2026-12-10; `git status --short` de partida: os 7 do inventario (6 ` M` e 1 `??`) mais esta WO, e nada mais.
> **Verificado pelo chat:** numa copia do HEAD (`git archive`) com os 7 arquivos por cima e `npm ci` limpo: `npm run build` verde (`dist/assets/index-*.js` 316.18 kB, gzip 93.34 kB). C1 provado com o codigo de producao empacotado (esbuild): o exclusivo de classe do amuleto aparece no texto em 0 de 152 casos no HEAD e em 152 de 152 com o `App.jsx` novo. C9 em cinco nomes («Lâmina Fúria» → `lamina_furia-stats.png`; nome em branco → `build-stats.png`). Sem `navigator.clipboard` fora do `copyToClipboard`; sem `px` literal no trecho da imagem fora do `IMG_FS`. `src/logic.js` nao mudou, entao o `npm run medir:link` nao foi rodado.
> **Aprovacao do dono:** «Lote: C1, C5, C6, C9, C4, C8 e docs C2/C3. C7: manter. C10: apagar» — 2026-12-10 11:38 (DEC-045).

## Inventario

`+ / −` medido na VM do chat com `git -c core.autocrlf=true diff --numstat`; EOL da arvore por `git ls-files --eol`.

| Arquivo | O que muda | + / − | EOL | sha1sum |
|---|---|---|---|---|
| `src/App.jsx` | C1 amuleto efetivo no texto; C5 link atrelado a build e ✗ no Texto quando nao pronto; C6 `copyToClipboard`; C9 nome do PNG; C4 `IMG_FS.ultName`/`sign` e `keycap`; C8 JSDoc duplicado fora | 44 / 20 | crlf | `a8562a7fcbea15fbd81012f206257b0ba5f45181` |
| `meta/DECISIONS.md` | DEC-022 «emendada por DEC-045» com nota; DEC-045 no fim | 40 / 1 | crlf | `435b984b39d62badeae08e90649ef3bc407a0a1d` |
| `meta/STATUS.md` | registro da `/sondar` e deste lote; backlog da exportacao; «Pendente de Aplicacao» | 17 / 2 | crlf | `1af6907bdfd22b50f5f84f621779e02c5561c692` |
| `meta/CHANGELOG.md` | `[Nao lancado]`: Corrigido (4) e `src/v1`-`v4` em Removido | 7 / 0 | crlf | `403e34815ad8682163d94531fb71ba3dc13ba435` |
| `meta/CONTEXT.md` | armadilha 7: o texto exportado caiu nela (C1) | 1 / 1 | lf | `c5c6fd7695c70319892d1a4d8c484b23bd67678d` |
| `meta/GLOSSARY.md` | assinatura de `generateBuildText` com `shareLink` (C3) | 1 / 1 | crlf | `6d34cf483445f02e42543b0974d48419ba339afd` |
| `logs/2026-12-10.md` | novo: raia do chat (`/sondar` e este lote) e o roteiro de tela | 37 linhas | lf | `db591071f1608a7644498c7935f754f0777e9545` |

**Removidos por voce (passo 4):** os 8 arquivos de `git ls-files src/v1 src/v2 src/v3 src/v4` — `src/v1/App - versão funcional.jsx`, `src/v1/consol.txt`, `src/v1/estrag.txt`, `src/v2/App.jsx`, `src/v2/icons.js`, `src/v3/App.jsx`, `src/v3/icons.js`, `src/v4/App.jsx`. Nenhum e importado (`grep -rn "from './v" src/*.jsx src/*.js` → vazio).

## Passos

1. `git pull --ff-only`; HEAD = `75576aa`. Diferente: PARE.
2. `git status --short` = exatamente os 7 do inventario mais esta WO (`??`). Faltou ou sobrou: PARE.
3. `sha1sum` dos 7 = a coluna do inventario; `git diff --numstat` = a coluna `+ / −`; `wc -l logs/2026-12-10.md` = 37; o fim de linha por `git ls-files --eol`. Diferente: PARE.
4. `git rm -r -- src/v1 src/v2 src/v3 src/v4` → 8 linhas `rm`. Confira: `git ls-files src | grep -c "^src/v[1-4]/"` → 0; `grep -rn "from './v" src/*.jsx src/*.js` → vazio.
5. Leia o diff inteiro do `src/App.jsx` e dos `meta/`, sem cortar linha. `npm run build` → verde. Vermelho: PARE.
6. `git add` dos 7 caminhos do inventario e desta WO (as remocoes ja estao no indice pelo `git rm`); `git diff --cached --stat` conferido caminho a caminho: os 7, esta WO e as 8 remocoes, nada mais. Commit; push; relatorio. Mensagem (sem acento):

````
fix(export): amuleto efetivo no texto, link da build atual e copia segura

C1 o texto le o amuleto efetivo; C5 link atrelado a build e X no Texto quando nao pronto; C6 copyToClipboard; C9 nome do PNG sem acento; C4 e C8 limpeza; sai src/v1-v4 (DEC-045).
````

7. Para devolver o fim de linha, nunca o checkout do git: converta por script e confira o `sha1sum` contra `git show :<arquivo>`.

**Nao escreva em doc** (metodo C): o que voce vir e mereceria registro vai no relatorio da pasta-pai.

**Proximo comando:** nenhum. Depois do push, o dono faz o roteiro de tela do `logs/2026-12-10.md`.
