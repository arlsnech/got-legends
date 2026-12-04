# wo0058 — Linha de base do link (C6) e saida do `npm run deploy`

**Data:** 2026-12-04 · **Autora:** raia de planejamento (chat) · **Executor:** Claude Code
**Tipo:** WO de CODIGO (`package.json`, `package-lock.json`, `src/logic.js` so comentario, `scripts/medir-link.mjs` novo) + registro (`meta/DECISIONS.md`, `meta/CHANGELOG.md`, `meta/STATUS.md`, `logs/2026-12-04.md`). **Build:** SIM, `npm run build` antes do commit.
**Config sugerida:** Sonnet, `/effort` medio (diff exato, ja simulado; o `npm install` mexe no lock).
**Pre-requisito:** `main` @ `3db2374` = `origin/main`; fora desta WO, a arvore so tem modificados ou novos os doze arquivos da Ed. 0.
**Base:** pedido do dono em 2026-12-04 09:03: «Vamos de 3: C6 como script versionado e remoção do npm run deploy, numa WO só.» Relatorio `../261203-1716-…-apply-wo0057.txt` lido inteiro pelo chat.
**Depende de:** `wo0057` (`3db2374`).

> **Ancoras lidas em:** 2026-12-04, neste turno, do disco em `3db2374` (com os arquivos da Ed. 0 ja gravados), linhas inteiras comparadas sem `\r`, cada ancora com **1** ocorrencia como bloco contiguo:
> - Ed. 1a — `package.json` (LF), 2 linha(s), contendo: `    "deploy":  "npm run build && npx gh-pages -d dist"`
> - Ed. 1b — `package.json` (LF), 2 linha(s), contendo: `    "gh-pages":             "^6.1.1",`
> - Ed. 3 — `src/logic.js` (CRLF), 2 linha(s), contendo: ` * base64url, com prefixo de versão. Medido: ~530 caracteres, contra ~1.480 do`
> - Ed. 5a — `meta/DECISIONS.md` (CRLF), 3 linha(s), contendo: `## DEC-016 — Deploy pelo Netlify porque ʼnpm run deployʼ quebra no Windows`
> - Ed. 5b — `meta/DECISIONS.md` (CRLF), 1 linha(s), contendo: `- Medido na simulação ʼ[medido pelo chat, Node]ʼ: 1.200 builds de ʼrandomBuildʼ passam…`
> - Ed. 6 — `meta/CHANGELOG.md` (CRLF), 1 linha(s), contendo: `_Nada ainda._`
> - Ed. 7a — `meta/STATUS.md` (CRLF), 3 linha(s), contendo: `- [ ] **C6 — o «~530 caracteres» do link não tem comando que o reproduza** …`
> - Ed. 7b — `meta/STATUS.md` (CRLF), 1 linha(s), contendo: `**Pendente:** escolher a próxima frente (backlog), na conversa que abre pelo brief de 2026-12-03. Nada pendente de aplicação.`
>
> **Simulada pelo chat** em 2026-12-04 numa copia da arvore do dono (`npm ci` limpo), lendo os blocos DESTE arquivo: as 8 edicoes casaram em ordem (1a, 1b, 3, 5a, 5b, 6, 7a, 7b); `npm install` removeu 29 pacotes e o lock deu `0	400`; `npm run medir:link` saiu 0 com a tabela da Ed. 4 identica e 800/800; `npm run build` verde; as contagens da secao 2 bateram todas; o `git add` da secao 3 cobre exatamente os 18 arquivos mudados.
>
> **Ancora semantica:** trecho que nao bater EXATAMENTE → **PARE e reporte**. As ancoras de varias linhas sao um bloco contiguo. **Idempotencia pelos dois lados:** texto novo presente **e** ancora fora. Na Ed. 5b e na Ed. 7b o texto novo COMECA pela ancora — ali confira que ela aparece **uma** vez e que o titulo novo (`## DEC-043`, `### 2026-12-04`) aparece zero vezes antes de aplicar.
> **Ed. 1b e 7a sao REMOCOES:** o texto novo e um pedaco da ancora e ja existe antes de aplicar — nao pule por isso. Ali a idempotencia e so a ancora: presente, aplique; ausente, pule e diga.
>
> **Canal dos meta neste ciclo = CODE** (esta WO), menos os arquivos da Ed. 0, gravados inteiros pelo chat. **Ela faz o papel do fecho: NAO rode `/wrap` depois dela.**
>
> **Proximo comando:** nenhum.

---

## 1. Por que

O «~530 caracteres» do link `#b=` nao tinha comando que o reproduzisse (C6), e o projeto nao tinha nenhuma linha de base reexecutavel. O `npm run deploy` quebra no Windows (DEC-016) e nao faz falta desde o workflow do GitHub Pages (DEC-037). O dono pediu os dois numa WO so. Decisao: DEC-043 (Ed. 5b).

O chat ja gravou o script novo e os documentos que ele autora (Ed. 0). Esta WO poe o script no `package.json`, tira o `deploy` e o pacote `gh-pages`, atualiza o lock, troca o numero solto do comentario de `encodeBuildLink` pelo comando, roda a linha de base e registra.

## Edicao 0 — conferir os arquivos gravados pelo chat

Rode `sha1sum` nos doze e compare. **Hash diferente → PARE e reporte.**

````
3be8c3a9ae0e30632474cde7730d0d2c01886a4c  scripts/medir-link.mjs
42d5e8be24d31dd591c190e6fbfd1fcd3082272c  .claude/settings.json
473738cc90394922b4370c7bdb5a4d7aa35329e2  CLAUDE.md
db77b0ce629b089ab7da3ae98265ea2c3e46fe5f  INSTRUCOES-DO-PROJETO.md
e3e74ba292950c6fed764cb90e70945eb48a8a57  README.md
93f542d0d0d0a88e73e704f4990b10f83c4c2e22  meta/CONTEXT.md
4641d454971803f0c30750ebe82c8241cedbfe8d  meta/CEREBRO.md
f86eb893cc035547bb07e8911e5f0d58ec68b77d  meta/GLOSSARY.md
2e99ee0c0c640f782b79c350cb452c5dc23c4131  meta/SETUP.md
e5fb9756fe0e287fe7f2f18d2bc9f2ae97635f6c  meta/STATUS.md
1e6025935200163f2471b8f3084aba3563d34663  meta/STATUS-archive.md
ffa9c79698045130cbbebcdb8df19985649783ca  logs/2026-12-04.md
````

`scripts/medir-link.mjs` e `logs/2026-12-04.md` sao novos, em LF. Os outros mantiveram o fim de linha que tinham (`CONTEXT` e `SETUP` em LF; o resto em CRLF). `git -c core.autocrlf=true diff --stat` esperado nos dez ja versionados: `.claude/settings.json` 2+/3-, `CLAUDE.md` 2+/1-, `INSTRUCOES-DO-PROJETO.md` 1+/1-, `README.md` 2+, `meta/CEREBRO.md` 1+/1-, `meta/CONTEXT.md` 5+/3-, `meta/GLOSSARY.md` 2+/1-, `meta/SETUP.md` 2+/2-, `meta/STATUS.md` 1+/66-, `meta/STATUS-archive.md` 71+.

## Edicao 1a — `package.json` · o script novo no lugar do `deploy`

**Ancora:**

````
    "preview": "vite preview",
    "deploy":  "npm run build && npx gh-pages -d dist"
````

**Substituir por:**

````
    "preview": "vite preview",
    "medir:link": "node scripts/medir-link.mjs"
````

## Edicao 1b — `package.json` · sai o pacote `gh-pages`

**Ancora:**

````
    "autoprefixer":         "^10.4.20",
    "gh-pages":             "^6.1.1",
````

**Substituir por:**

````
    "autoprefixer":         "^10.4.20",
````

Confira que o `package.json` continua JSON valido: `node -e "JSON.parse(require('fs').readFileSync('package.json','utf8'))"` sai sem erro.

## Edicao 2 — `package-lock.json` · `npm install` (portao)

Rode `npm install --no-audit --no-fund`. Ele tira o `gh-pages` do lock e do `node_modules`.

**Portao — confira ANTES de seguir:**
1. `git diff --numstat package-lock.json` → a primeira coluna (linhas acrescentadas) tem de ser **0**. Simulado: `0	400`.
2. `grep -c '"node_modules/gh-pages"' package-lock.json` → **0**.
3. `"version": "1.1.2"` continua nas duas primeiras ocorrencias do lock (topo e pacote raiz).

Se a primeira coluna nao for 0 (o `npm` desta maquina reescreveu o lock em outro formato, ou trouxe versao nova de algum pacote) → **PARE**: nao edite mais nada, grave o relatorio com a saida crua do `git diff --numstat` e as primeiras 40 linhas do `git diff package-lock.json`, e feche com o menu.

## Edicao 3 — `src/logic.js` · o comentario de `encodeBuildLink` aponta para o comando

**Ancora:**

````
 * base64url, com prefixo de versão. Medido: ~530 caracteres, contra ~1.480 do
 * código Base64 antigo (análise 261116, M2).
````

**Substituir por:**

````
 * base64url, com prefixo de versão. O tamanho se mede com `npm run medir:link`
 * (DEC-043); o código Base64 antigo dava ~1.480 (análise 261116, M2).
````

## Edicao 4 — rodar a linha de base (portao)

Rode `node -v` e depois `npm run medir:link`. **Copie as duas saidas, cruas e inteiras, para o relatorio e para a Ed. 8.**

**Portao:** codigo de saida **0** e a linha `ida e volta: 800/800 iguais`. Codigo 1 (alguma ida e volta falhou) ou 2 (o Node desta maquina nao tem `CompressionStream('deflate-raw')`) → **PARE** e reporte com a saida crua; nao commite.

Os numeros podem diferir um pouco dos da simulacao do chat se a versao do Node for outra (o `zlib` embutido muda). **Diferenca de numero nao e parada** — so o codigo de saida decide. Simulacao do chat, Node v22.23.5:

````
classe       vazia     mín mediana     p90     máx   média
samurai        244     534     565     581     597     565
hunter         241     534     561     580     592     563
ronin          240     528     562     578     590     562
assassin       244     529     566     580     592     565
todas            —     528     564     580     597     564

ida e volta: 800/800 iguais
````

## Edicao 5a — `meta/DECISIONS.md` · DEC-016 emendada

**Ancora:**

````
## DEC-016 — Deploy pelo Netlify porque `npm run deploy` quebra no Windows

**Data do registro:** 2026-07-23 · **Data da decisão:** desconhecida (anterior à adoção do KCM) · **Status:** aceita
````

**Substituir por:**

````
## DEC-016 — Deploy pelo Netlify porque `npm run deploy` quebra no Windows

**Data do registro:** 2026-07-23 · **Data da decisão:** desconhecida (anterior à adoção do KCM) · **Status:** aceita — emendada por DEC-043
````

## Edicao 5b — `meta/DECISIONS.md` · DEC-043, no fim do arquivo

**Ancora** (ultima linha da DEC-042, ultima do arquivo):

````
- Medido na simulação `[medido pelo chat, Node]`: 1.200 builds de `randomBuild` passam sem nenhuma mudança e sem aviso; cada um dos onze casos montados à mão conta exatamente 1; o link do README abre com 0.
````

**Substituir por:**

````
- Medido na simulação `[medido pelo chat, Node]`: 1.200 builds de `randomBuild` passam sem nenhuma mudança e sem aviso; cada um dos onze casos montados à mão conta exatamente 1; o link do README abre com 0.

---

## DEC-043 — Linha de base do link de compartilhamento e saída do `npm run deploy`

**Data:** 2026-12-04 · **Status:** aceita · **Aplicada pela** `wo0058`

### Contexto
O «~530 caracteres» do link `#b=` (análise 261116, M2; comentário de `encodeBuildLink`) não tinha comando que o reproduzisse: a `/sondar` de 2026-11-27 mediu 222 para a build vazia e não achou como chegar ao número (C6). O CONTEXT dizia que o projeto não tinha nenhuma linha de base reexecutável. À parte, o `npm run deploy` quebrava no Windows (DEC-016) e deixou de ser necessário com o workflow do GitHub Pages (DEC-037). O dono pediu as duas coisas numa WO só `[relatado pelo dono, 2026-12-04]`.

### Decisão
- **`scripts/medir-link.mjs`, rodado por `npm run medir:link`, é a linha de base do projeto.** Mede o código de `encodeBuildLink` de N builds de `randomBuild` por classe (padrão 200 e o nome «Minha Build de Teste», os mesmos da M2) e confere a ida e volta de cada uma por `decodeBuildLink`: mesma build, mesmo nome, nenhuma escolha esvaziada nem propriedade ajustada. Sai 0 se tudo bate, 1 se uma ida e volta falha, 2 com argumento inválido ou Node sem `CompressionStream('deflate-raw')`.
- **Semente fixa:** o script troca o `Math.random` por um gerador com semente antes de sortear, então a mesma semente dá os mesmos números e a tabela se compara entre versões.
- **Saem o `npm run deploy` e o pacote `gh-pages`**, que só ele usava (o workflow publica com `peaceiris/actions-gh-pages`). Sai também a linha dele no `deny` do `.claude/settings.json`; entra a do `medir:link` no `allow`.

### Alternativas consideradas
- **Medir uma vez e registrar o número**, sem script: fecharia o C6 hoje, mas o número envelheceria na próxima mudança do `data.js` ou da serialização, como o «~530» envelheceu.
- **Sem semente** (o `Math.random` do Node): mais simples, mas duas rodadas dariam números diferentes, e uma diferença pequena não diria se veio do código ou do sorteio.
- **Manter o `npm run deploy` no `package.json` e no `deny`:** inofensivo, mas é um comando que não funciona aqui e não faz falta; a linha do `deny` só existia por ele.

### Consequências
- Medido na simulação `[medido pelo chat, Node v22.23.5, semente 1, 200 por classe, nome «Minha Build de Teste»]`: mínimo 528, mediana 564, p90 580, máximo 597, média 564; build vazia de 240 a 244 por classe; ida e volta 800 de 800. O «~527» da M2 foi medido com o `zlib` do Node, não com o `CompressionStream`, e antes das DEC-041 e DEC-042; a diferença não foi investigada. Vale o número que o script imprime.
- A ida e volta faz do script também a prova de que `randomBuild` só sorteia o que `deserializeBuild` aceita sem mexer — a conferência da DEC-042, agora reexecutável.
- O comentário de `encodeBuildLink` deixa de trazer número e aponta para o script.
- A versão do Node da máquina do dono passa a sair no relatório da WO, porque o script a imprime.
- DEC-016 emendada: o script que ela mantinha no `package.json` saiu.
````

## Edicao 6 — `meta/CHANGELOG.md` · `[Nao lancado]`

**Ancora:**

````
_Nada ainda._
````

**Substituir por:**

````
### Adicionado
- **`npm run medir:link`** (DEC-043): mede o tamanho do link de compartilhamento de 200 builds aleatórias por classe, com semente fixa, e confere que cada uma volta igual pelo link. É a primeira linha de base reexecutável do projeto.

### Removido
- **`npm run deploy` e o pacote `gh-pages`** (DEC-043): o script quebrava no Windows (DEC-016), e o GitHub Pages já sai pelo workflow (DEC-037).
````

## Edicao 7a — `meta/STATUS.md` · os dois itens saem do backlog

**Ancora:**

````
- [ ] **C6 — o «~530 caracteres» do link não tem comando que o reproduza** `[medido pelo Code: build vazia dá 222]`. Não é defeito: falta o script que mede o link de N builds aleatórias.
- A passada de defeitos e segurança por área (pedido do dono, 2026-11-16) teve a primeira área feita: as quatro entradas de dado (`/sondar` de 2026-11-27). Sem achado: o prefixo `1.` não colide com o Base64 antigo, lixo no link sempre dá `bad_code` sem exceção, o link e o código do README abrem. Outras áreas, quando o dono pedir.
- [ ] **`npm run deploy` no `package.json`:** quebra no Windows (DEC-016) e deixou de ser necessário com o workflow do GitHub Pages (DEC-037); segue no `deny` do `.claude/settings.json`. Remover o script ou mantê-lo — decisão do dono. Aberta desde o brief de 2026-11-16.
````

**Substituir por:**

````
- A passada de defeitos e segurança por área (pedido do dono, 2026-11-16) teve a primeira área feita: as quatro entradas de dado (`/sondar` de 2026-11-27). Sem achado: o prefixo `1.` não colide com o Base64 antigo, lixo no link sempre dá `bad_code` sem exceção, o link e o código do README abrem. Outras áreas, quando o dono pedir.
````

## Edicao 7b — `meta/STATUS.md` · Ultima Sessao

**Ancora:**

````
**Pendente:** escolher a próxima frente (backlog), na conversa que abre pelo brief de 2026-12-03. Nada pendente de aplicação.
````

**Substituir por:**

````
**Pendente:** escolher a próxima frente (backlog), na conversa que abre pelo brief de 2026-12-03. Nada pendente de aplicação.

### 2026-12-04 — Linha de base do link e saída do `npm run deploy` (wo0058, DEC-043)

Frente escolhida pelo dono `[relatado pelo dono, 2026-12-04]`. `scripts/medir-link.mjs` (`npm run medir:link`) mede o código do link `#b=` de 200 builds aleatórias por classe, com semente fixa, e confere a ida e volta de cada uma: é a primeira linha de base reexecutável do projeto (CONTEXT, «Build e validação»). O `npm run deploy` e o pacote `gh-pages` saíram do `package.json` e do lock, e a linha do `deny` saiu do `.claude/settings.json`. Os dois itens saíram do backlog. Antes disso, o chat enxugou esta seção (Parte 4 do `STATUS-archive.md`). **Fecha o «Pendente» da entrada acima.**

**Pendente:** escolher a próxima frente (backlog), depois da `wo0058`. Nada pendente de aplicação.
````

## Edicao 8 — `logs/2026-12-04.md` · a sua secao

Acrescente ao FIM do arquivo (ele e LF) uma linha `---`, uma em branco e a secao `## Raia do Code (wo0058)`, escrita por voce, com: a saida crua de `node -v` e de `npm run medir:link` (bloco de codigo), o `git diff --numstat package-lock.json`, o resultado do build e o commit. Nao mexa na secao do chat.

## 2. Validacao

1. `npm run build` → verde. **Vermelho → PARE.**
2. Contagens (saida crua no relatorio):
   - `grep -c '"deploy"' package.json` → 0 · `grep -c '"medir:link"' package.json` → 1 · `grep -c gh-pages package.json` → 0
   - `grep -c "npm run medir:link" src/logic.js` → 1 · `grep -c "Medido: ~530" src/logic.js` → 0
   - `grep -c "^## DEC-043" meta/DECISIONS.md` → 1 · `grep -c "emendada por DEC-043" meta/DECISIONS.md` → 1
   - `grep -c "npm run medir:link" meta/CHANGELOG.md` → 1
   - `grep -c "^### " meta/STATUS.md` → 2 · `grep -c "C6 —" meta/STATUS.md` → 0 · `grep -c "npm run deploy. no" meta/STATUS.md` → 0
   - `grep -c "^## Raia do Code (wo0058)" logs/2026-12-04.md` → 1
3. `git status --short` → so os arquivos da lista do passo 3 abaixo; nenhum `.txt` dentro do repo.

## 3. Commit

````
git add package.json package-lock.json src/logic.js scripts/medir-link.mjs .claude/settings.json CLAUDE.md INSTRUCOES-DO-PROJETO.md README.md meta/CONTEXT.md meta/CEREBRO.md meta/GLOSSARY.md meta/SETUP.md meta/STATUS.md meta/STATUS-archive.md meta/DECISIONS.md meta/CHANGELOG.md logs/2026-12-04.md meta/workorders/261204-wo0058-linha-de-base-do-link-e-saida-do-deploy.md
````

Mensagem (sem acento):

````
feat(scripts): mede o link de compartilhamento e remove o npm run deploy

npm run medir:link mede o codigo #b= de 200 builds aleatorias por classe, com semente fixa, e confere a ida e volta de cada uma. Sai o script deploy e o pacote gh-pages (DEC-043).
````

Depois `git push`.

## 4. Para quem usa

Nada muda no site. Para o dono: `npm run deploy` deixa de existir (publicar continua sendo o push na `main`), e `npm run medir:link` passa a existir.
