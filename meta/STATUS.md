# STATUS.md — Estado Atual

> Arquivo **rolante**: descreve só o AGORA. O assistente lê no início para saber onde retomar.
> Item resolvido SAI daqui — vai para o CHANGELOG (se foi entrega) e/ou para o log do dia.
> Médio e longo prazo NÃO ficam aqui — ficam no ROADMAP.
> **Reescrito em 2026-11-15** (curadoria do chat, DEC-035): de 444 para 83 linhas. As seções do topo que já não descreviam o presente e as entradas de «Última Sessão» de 2026-07-22 a 2026-11-14 foram **movidas sem edição** para `meta/STATUS-archive.md`; «📁 Arquivos Críticos» foi para o `CONTEXT.md`, por ser conhecimento estável. Nada foi apagado.

---

## Versão Atual

**[1.1.1]** — 2026-12-01 — consertos conferidos na tela pelo dono: ✗ em Texto e Imagem e o tema claro nos botões (`wo0047`); salvos ilegíveis, faixa das propriedades e P2 repetido na entrada de builds, e o logo no GitHub Pages (`wo0050`, DEC-041); tag Git `v1.1.1` na `main`. A anterior, **[1.1.0]** (2026-11-26), trouxe a entrada e saída de builds (DEC-038) e o nome repetido ao salvar (DEC-040).

---

## ✅ Funcionando

- 4 classes jogáveis: Samurai, Caçadora, Ronin, Assassino
- Seleção de habilidade de classe com recarga calculada (CDR aplicado)
- Vantagens I, II, III por tier (1 por tier, comportamento rádio)
- 5 slots de gear: Katana, Longo Alcance, Amuleto, GW I, GW II
- Props P1/P2 com valores numéricos editáveis (steppers ▲▼ + input)
- Perks por slot com perk obrigatório travado (🔒) quando aplicável — tabela `REQUIRED_PERKS` (DEC-014)
- Munições exibidas conforme a classe ativa: quantidade da classe primária entre parênteses, linha exclusiva omitida para as demais (DEC-017)
- Amuletos magistrais com `classBinding` — props/perks de classe injetados em runtime
- Cálculo de stats em tempo real (`computeStats` via `useMemo`)
- CDR de Armas Fantasma calculado individualmente (GW1 ≠ GW2 ≠ global do amuleto)
- Painel de estatísticas com grupos e highlight de stats modificados
- `UltimateHeader` — ícone grande da habilidade suprema no topo da col direita
- `HpResolveBar` — barra de HP (só bônus acima de 100) + círculos de DET (só ativos)
- Layout 3 colunas e 2 colunas com scroll independente por coluna
- Modo compacto e expandido para ícones de gear
- Tema escuro / claro com `T` mutável (Object.assign no render do App)
- Ícones SVG de classe (com `T.iconFilter`) e gear (com `T.iconFilter`)
- Ícones PNG de técnicas/habilidades (sem filtro — cores originais)
- `BookmarkTab` (aba lateral) → abre `SaveDrawer`
- `SaveDrawer`: salvar/carregar/excluir builds, exportar/importar JSON, link de compartilhamento `#b=` (o código Base64 antigo ainda é lido) — toda build que entra passa por `deserializeBuild` (forma mínima), carregar põe o nome da build no campo, e falha de gravação no navegador avisa em vez de mostrar ✓ (DEC-038)
- Build aleatória (🎲)
- Troca de classe preservando itens compatíveis e técnicas magistrais equivalentes
- `SettingsModal`: tema, modo de layout, modo de ícone de gear, código no export, créditos
- Exportação em texto (`generateBuildText`) nos níveis Build, Detalhado e Estatístico — bilíngue conforme `lang`, inclusive nas estatísticas; recargas reais; HP e DET sempre presentes; link de compartilhamento opcional no fim (interruptor nas Configurações)
- Exportação em imagem (`generateBuildImage`, Canvas puro, sem dependência): PNG em bandas nos mesmos três níveis, com barra de HP, pips de Determinação, contador de Magistrais e o comando do Supremo (`L1+R1`) no cabeçalho (DEC-026 a DEC-029)
- `ExportPanel`: controle segmentado de três níveis, escolhido uma vez, e dois botões Gerar (texto e imagem), com uma linha de descrição que reage ao nível e ao cursor (DEC-029)
- Painel de estatísticas e exportações com o mesmo formatador (DEC-033)

---

## 🔧 Em Progresso

- **Produto:** entrada e saída de builds (DEC-038) **concluída e conferida na tela pelo dono** — Fatia 0 (`wo0036`), Fatia 1 (`wo0038`, `wo0041`, `wo0042`), Fatia 2 (`wo0044`, o link `#b=`) e a regra do nome repetido ao salvar (`wo0043`, DEC-040). Nada em curso: próxima frente a escolher (ver backlog).
- **Kit:** template-update v1.155.0 **fechado** (DEC-039) — Fatia 1 na `wo0039`, Fatia 2 na `wo0040`; os seis carimbos dizem v1.155.0. As Instruções novas estão no painel do Projeto `[medido pelo chat em 2026-11-24: a sessão abriu com o texto que começa em «## Ritual de início de turno», com a linha do GIT_OPTIONAL_LOCKS=0]`.

---

## ❌ Quebrado / Com Problema

_Nada ativo._ (Bug com sintoma observável entra aqui; quando resolvido e se foi grave, vira FIX-N em DECISIONS.)

---

## ⏳ Pendente de Aplicação

_Nada._

---

## 📋 Backlog (curto prazo — acionáveis no próximo turno)

- [ ] **Cópias soltas de `GUIA_COMPLETO*.md`** em `notas-arquivadas\` (pasta-pai): as duas têm o mesmo md5 (`7fa3bda4…`) que `meta/legacy/GUIA_COMPLETO_v4.md` no Git, antes de `c232da3` — que a tirou da árvore. O conteúdo está salvo no histórico; apagar ou manter é decisão do dono.
- [ ] **C6 — o «~530 caracteres» do link não tem comando que o reproduza** `[medido pelo Code: build vazia dá 222]`. Não é defeito: falta o script que mede o link de N builds aleatórias.
- A passada de defeitos e segurança por área (pedido do dono, 2026-11-16) teve a primeira área feita: as quatro entradas de dado (`/sondar` de 2026-11-27). Sem achado: o prefixo `1.` não colide com o Base64 antigo, lixo no link sempre dá `bad_code` sem exceção, o link e o código do README abrem. Outras áreas, quando o dono pedir.
- [ ] **«💬 Última Sessão» voltou a crescer:** 18 entradas desde a reescrita de 2026-11-15 (contando a desta WO) `[medido pelo chat em 2026-11-26]`, contra o «rolante» do cabeçalho. Decidir: a `/wrap` passa a substituir a entrada anterior em vez de acrescentar, ou o chat enxuga a cada N entradas (movendo para `STATUS-archive.md`). Pergunta aberta desde o brief de 2026-11-16, só agora registrada.
- [ ] **`npm run deploy` no `package.json`:** quebra no Windows (DEC-016) e deixou de ser necessário com o workflow do GitHub Pages (DEC-037); segue no `deny` do `.claude/settings.json`. Remover o script ou mantê-lo — decisão do dono. Aberta desde o brief de 2026-11-16.


---

## 💬 Última Sessão

### 2026-11-15 — Kit v1.142.0, Fatia 3 (wo0030): CEREBRO e Instruções fundidos pela base do pacote

Fecha o «Pendente: Fatia 3» da entrada acima (o carimbo v1.73.0 do CEREBRO não vale mais: agora é v1.142.0). `meta/CEREBRO.md` e `INSTRUCOES-DO-PROJETO.md` foram gravados pelo chat a partir do pacote, com o transplante do que é deste projeto (DEC-035); a wo0030 conferiu os hashes e registrou DECISIONS, CHANGELOG e IDEAS. Commit `9326145`, empurrado. `GIT_OPTIONAL_LOCKS=0` voltou às regras. Instruções em 6.778 caracteres (teto 6.900).

**Pendente:** demais arquivos do pacote v1.142.0 (skills, `_TEMPLATE.md` de WO, `CLAUDE.md`, `settings.json`, exclusões, `template` de meta/) — próxima fatia; a pasta `../261115-kcm-update-v1.142.0/` fica onde está. Texto da DEC-034 a corrigir (o kit inverteu o «Commit pronto ao final» no modo Code, não o revogou). Reescrita de fundo do STATUS (curadoria do chat).

### 2026-11-15 — Kit v1.142.0, Fatia 4 (wo0031): fecha o update

Os cinco carimbos dizem v1.142.0; skills, `_TEMPLATE.md`, `CLAUDE.md`, `.flatdropignore`, `LOG-TEMPLATE`, CONTEXT e o STATUS reescrito (83 linhas; histórico em `meta/STATUS-archive.md`) foram gravados pelo chat e versionados pela wo0031, que também registrou a correção da DEC-034, «🛌 Adiadas» no IDEAS e a entrada do CHANGELOG. Commit `26b8080`, empurrado. O template-update v1.142.0 está fechado.

**Pendente:** nada. O pacote `261115-kcm-update-v1.142.0` já está em `notas-arquivadas\` (conferido por `ls`). Sem pendência de código.

### 2026-11-15 — Versão 1.0.0 (wo0032): etiqueta

CHANGELOG: `[Não lançado]` esvaziado e `[1.0.0] — 2026-11-15` aberto sem reorganizar as subseções; a lista de junho «Pendente de aplicação» saiu (`Removido do registro`). Commit `180f586` na `v2-planner`, tag anotada `v1.0.0` nele, ambos empurrados. Build verde.

**Pendente:** a `main` e o site publicado não têm a 1.0.0 (ver backlog). Arrumar os títulos repetidos dentro da 1.0.0 do CHANGELOG é curadoria do chat.

### 2026-11-16 — `main` alcança a `v2-planner` (wo0033, DEC-036)

A `main` avançou por fast-forward até `1690156` (49 commits, nenhum próprio dela) e foi empurrada; a `v2-planner` foi apagada local e remotamente (`branch -d`, sem `-D`). A tag `v1.0.0` e o `gh-pages` seguem. O trabalho agora é na `main`. DEC-036 registrada; item de backlog «`main` × `v2-planner`» fechado.

**Fecha o «Pendente» da entrada da wo0032:** a `main` já tem a 1.0.0. **Pendente:** o site (GitHub Pages, `gh-pages`) segue no deploy de 2026-04-21 — publicar é passo à parte e só sob pedido; conferir no painel do Netlify se o push da `main` publicou. Títulos repetidos na 1.0.0 do CHANGELOG continuam sendo curadoria do chat.

### 2026-11-16 — GitHub Pages por workflow (wo0034, DEC-037)

`.github/workflows/deploy-gh-pages.yml` monta a `main` em Linux a cada push, com `VITE_BASE_URL=/got-legends/`, e empurra o `dist/` para a `gh-pages`; `src/icons.js` prefixa os quatro caminhos-base com `import.meta.env.BASE_URL`. Commit `e99edf8`, empurrado. A primeira execução do workflow terminou `completed success` (19s, medido com `gh run list`).

**Fecha o «Pendente» da entrada da wo0033** (site do GitHub Pages parado desde 2026-04-21): o deploy foi feito, falta só a conferência visual. **Pendente:** o dono abrir o site do GitHub Pages e ver se os ícones carregam; depois, `npm run dev` para confirmar que a raiz segue igual.

### 2026-11-16 — Chat: confirmações do dono e transferência de conversa (wo0035)

Fatos que só existiam no chat, registrados com a origem:
- **GitHub Pages:** workflow verde e ícones carregando em `arlsnech.github.io/got-legends/` — `[relatado pelo dono]`; o verde também `[medido por instrumento]` pelo Code (`gh run list`: success, 19s, run 43879422833). **Fecha o «Pendente» da entrada acima.**
- **Netlify publicou a 1.0.0** depois do push da `main` — `[relatado pelo dono]`. Vercel (`got-legends.vercel.app`) e Cloudflare Pages (`got-legends.pages.dev`) mostravam a interface nova às 10:24 — `[medido em captura de tela do dono]`.
- **Texto do Estatístico funciona:** numa aba só, 🎲 → Imagem → Texto → Salvar saiu completo — `[relatado pelo dono]`, com o texto colado como evidência. O primeiro relato de «texto vazio» veio de abas diferentes: o JSON salvo junto estava vazio também, e Texto, Imagem e Salvar leem a mesma `build` (`App.jsx`).
- **Próxima frente escolhida:** a análise de entrada e saída de builds (backlog). Nenhum código mudou neste turno.

**Pendente:** abrir a análise na conversa nova (ver `../AAMMDD-HANDOFF-BRIEF.md` mais recente na pasta-pai).

### 2026-11-17 — Fatia 0 da entrada de builds (wo0036, DEC-038)

`deserializeBuild` agora exige a forma minima (cinco slots com `p1`/`p2`, e `techs`) e a importacao de `.json` passa por ele; carregar salvo ou codigo poe o nome no campo (antes o Salvar seguinte sobrescrevia outra build); `persist` grava em `try` e avisa se o navegador nao gravar; `exportAll` libera o `objectURL`. Commit `e452ce1`, empurrado. Build verde; prova de vida no Node: `vazia true sem_gear false aleatorias_recusadas 0`. A analise e o molde de `meta/analises/` entraram no mesmo commit.

**Pendente:** o dono conferir na tela — carregar uma salva e ver o nome no campo; importar um `.json` com uma build quebrada (o aviso diz quantas ficaram de fora) e outro sem nenhuma valida (salvos intactos). Saves muito antigos nao foram conferidos contra a nova forma minima. As secoes «Em Progresso» e «Funcionando» do STATUS nao foram reescritas (curadoria do chat).

### 2026-11-17 — Chat: a Fatia 0 conferida na tela (wo0037)

- **Roteiro de tela da `wo0036`, itens 1–7: todos certos** — `[relatado pelo dono]`. O nome acompanha a build carregada (salvo e código), o Salvar seguinte não sobrescreve outra build, a importação do arquivo de teste mostrou «✓ 1 importadas, 1 ignoradas» (e o equivalente em EN) sem chip duplicado, e o Exportar segue baixando. **Fecha o «Pendente» da entrada acima**, menos três casos que o roteiro declarou não testar: armazenamento cheio, `.json` sem nenhuma build válida e id de item inexistente na tela.
- «Em Progresso» e «Funcionando» atualizados (curadoria do chat).
- **Correção de registro:** o relatório da `wo0036` disse que `src/` e `meta/` estão em LF; estão em CRLF (`git ls-files --eol`, medido pelo chat). Ver IDEAS, «🔧 Correções de processo».

**Pendente:** a spec da Fatia 1 (próxima conversa ou próximo turno).

### 2026-11-17 — Fatia 1, WO A: a lista de salvos sobe para o App (wo0038, DEC-038)

`useSavedBuilds` (em `src/App.jsx`) passa a ser dono de `saves` e da gravação no `localStorage`; o `SaveDrawer` recebe `saves` e `writeSaves` por prop e só mostra o aviso quando a gravação falha. `deserializeBuild` e `decodeBuild` devolvem `code` estável (`not_got_legends`, `bad_structure`, `unknown_class`, `bad_code`) para a WO B traduzir. A spec `meta/specs/261117-entrada-de-builds-fatia1.md` entrou versionada. Commit `779e3f9`, empurrado. Build verde; prova de vida no Node: `not_got_legends bad_structure unknown_class bad_code true`. Sem mudança visível.

**Pendente:** conferência de tela pelo dono (roteiro do chat): abrir a gaveta, salvar, remover, exportar e importar seguem iguais, e a contagem de salvos persiste após recarregar. Depois, a WO B (modal e arrasto).

### 2026-11-23 — Kit v1.155.0, Fatia 1 (wo0039, DEC-039)

Skills (`apply-wo`, `wrap`, `sondar`), molde de WO, `settings.json` e `meta/GUIA-DO-KIT.md` — gravados pelo chat antes da WO — foram versionados; `sha1sum` dos seis conferido contra a WO. CHANGELOG, DECISIONS (DEC-039), IDEAS e STATUS («Em Progresso», backlog) atualizados. Cinco dos seis carimbos dizem v1.155.0 (o do CEREBRO sobe na Fatia 2). Commit `05b4a2a`, empurrado. Sem código, sem build.

**Pendente:** Fatia 2 do kit (CEREBRO, Instruções, CONTEXT «Build e validação», `meta/SETUP.md`); depois, a WO B da Fatia 1 do produto.

### 2026-11-24 — Kit v1.155.0, Fatia 2 (wo0040, DEC-039): o update fecha

`meta/CEREBRO.md` e `INSTRUCOES-DO-PROJETO.md` foram fundidos pelo chat a partir do pacote, com o transplante aprovado pelo dono; «Build e validação» passou ao `meta/CONTEXT.md` e `meta/SETUP.md` entrou. A wo0040 conferiu os quatro `sha1sum` e registrou CHANGELOG, DECISIONS (DEC-039 «Aplicada pelas wo0039 e wo0040»), STATUS, IDEAS e uma linha da `/wrap` (medir o teto das Instruções com `tr -d '\r'`). Os seis carimbos dizem v1.155.0. Instruções em 6.840 caracteres (teto 6.900). Commit `6aafc82`, empurrado. Sem código, sem build.

**Fecha o «Pendente» da entrada da wo0039** (Fatia 2 do kit). **Pendente:** o dono colar as Instruções no painel (backlog); depois, a WO B da Fatia 1 do produto. O chat move a pasta do pacote depois de conferir o commit.

### 2026-11-24 — Fatia 1, WO B: modal da lista, arrasto e aviso de rodapé (wo0041, DEC-038)

`src/App.jsx` ganhou `BuildListModal` (importar e exportar escolhendo; validade por linha, «Manter as duas»/«Substituir», cópia idêntica desmarcada, «Importar e abrir»), `Toast`, `DropOverlay` e o arrasto de `.json` em qualquer ponto da tela; `exportAll` saiu da gaveta. CHANGELOG («Adicionado») e backlog (botões neutros fora do tema claro) atualizados. `npm run build` com 0 erros (33 módulos); contagens da WO conferidas. Commit `1692ed4`, empurrado.

**Pendente:** conferência de tela pelo dono com `../261124-teste-fatia1-wob.json` (importar, nome repetido, idêntica, arrasto com gaveta aberta e fechada, exportar uma e várias); depois, a WO C.

### 2026-11-25 — Fatia 1, WO C: proteção da build aberta (wo0042, DEC-038)

`src/App.jsx`: porta única `requestOpen` para clique num salvo, «Carregar» código e «Importar e abrir». Sem alteração não salva, troca direto e oferece «Desfazer» por ~8 s (volta build e nome); com alteração, `UnsavedModal` pergunta («Salvar como…», «Abrir sem salvar», «Cancelar», com aviso se o nome já existe). Alteração = `JSON.stringify(build)` difere do retrato (`baselineRef`) tirado ao abrir, salvar ou criar. O Salvar da gaveta passou a `saveCurrent` do `App`. No modal da lista a linha inteira marca/desmarca. Saiu o `window.__loadBuild`. `Toast` agora recebe `{ msg, action }`. Commit `c23c079`, build 0 erros (33 módulos).

**Pendente:** conferência de tela pelo dono; decisão sobre nome repetido ao salvar (IDEAS). Fatia 2 da DEC-038 (link `#b=`) segue no backlog.

### 2026-11-25 — Fatia 1, nome repetido ao salvar (wo0043, DEC-040)

`src/App.jsx`: `NameConflictModal` e `requestSave`. O Salvar da gaveta grava direto com nome novo ou com o nome da build aberta (`openedNameRef`, definido ao abrir, salvar e desfazer); com o nome de outra build salva, pergunta «Substituir» × «Salvar como "Nome (2)"» × «Cancelar». CHANGELOG, DECISIONS (DEC-040) e IDEAS atualizados. Commit `55cace1`, empurrado; `npm run build` com 0 erros (33 módulos).

**Fecha o «Pendente» da entrada da wo0042** (decisão sobre nome repetido). **Pendente:** conferência de tela pelo dono; Fatia 2 da DEC-038 (link `#b=`) segue no backlog.

### 2026-11-25 — Fatia 2: link de compartilhamento (wo0044, DEC-038)

`src/logic.js`: `encodeBuildLink`/`decodeBuildLink` (deflate-raw nativo + base64url, prefixo `1.`), `extractShareCode`, `dropUnknownIds`. `src/App.jsx`: «Copiar link» na gaveta (link montado num `useEffect` quando a build muda, por causa do Safari), `openFromLink` pela porta `requestOpen`, leitura do `#b=` ao carregar e no `hashchange` (a barra é limpa com `replaceState`), texto exportado termina com `Link:`. Código antigo segue aceito na leitura. Commit `dcd5f77`, empurrado; build 0 erros (33 módulos); prova de vida: `1. true true Teste 0 true Velho bad_code`.

**Pendente:** conferência de tela pelo dono. Não conferido: propriedade/vantagem de item que existe (fora de escopo); o ✓ falso do Texto segue no backlog.

### 2026-11-25 — Chat: entrada e saída de builds conferida na tela (wo0045)

Fatos que só existiam no chat, com a origem:
- **WO B (`wo0041`):** roteiro 1–15 ok — `[relatado pelo dono, 2026-11-24]`.
- **WO C (`wo0042`):** roteiro 1–14 ok — `[relatado pelo dono, 2026-11-25]`.
- **WO D (`wo0043`, DEC-040):** roteiro 1–9 ok — `[relatado pelo dono, 2026-11-25]`.
- **Fatia 2 (`wo0044`):** roteiro 1–10 ok, incluindo Safari e o site publicado; o texto exportado no nível Estatístico, com o link, **coube no limite de 2.000 caracteres do Discord** — `[relatado pelo dono, 2026-11-25]`. Era o item da tabela de Riscos da análise que o chat não conseguira medir.
- **Instruções no painel:** coladas `[medido pelo chat em 2026-11-24, pela sessão aberta com o texto novo]`. Sai do backlog.
- A análise `261116` e a spec da Fatia 1 passam a «Implementada». Sem mudança de código.

**Pendente:** escolher a próxima frente (backlog) e decidir se a entrada e saída de builds fecha a versão 1.1.0.

### 2026-11-26 — wo0047: ✗ em Texto/Imagem, botões no tema claro, README

Commit `9b8a42e`, empurrado. Os botões Texto e Imagem mostram ✗ quando a cópia ou a geração falha (antes ✓ falso); `btnSmall` e `btnNeutral` leem o tema por getters e os ▲▼ do `PropInput` espalham o estilo; README (endereço local, árvore, saves, link da build de exemplo) e CHANGELOG atualizados. Os 3 itens correspondentes saíram do backlog. Build 0 erros.

**Pendente:** o dono conferir na tela — tema claro (▲▼, Exportar, Importar, Copiar link) e o ✗ do Texto com a área de transferência negada. O tema claro estava «não conferido na tela» no backlog e segue assim até essa conferência.

### 2026-11-26 — Chat: a 1.1.0 conferida na tela e a transferência de conversa (wo0048)

Fatos que só existiam no chat, com a origem:
- **Roteiro de tela da `wo0047`, itens 1–6: todos certos** — `[relatado pelo dono, 2026-11-26]`. No tema claro, «Exportar», «Importar» e «Copiar link» da gaveta e os −/+ das propriedades ficam claros, e voltam a escuros ao trocar o tema sem recarregar; «📋 Texto» mostra ✓ na cópia e ✗ na falha; o link do README abre «O Samurai Contra-Ataca» no site; a tag `v1.1.0` aparece no GitHub. **Fecha o «Pendente» da entrada acima.** Não testado: a falha da Imagem (difícil de provocar).
- **Tag `v1.1.0` no remoto** também `[medido por instrumento]`: `git ls-remote --tags origin v1.1.0` no relatório da `wo0046` (objeto `d399f1e`, apontando para `3cfe99e`).
- **Defeito do chat na `wo0047`:** o passo 3 da conferência saiu com o marcador `CHECKS` do gerador no lugar das contagens; o Code relatou e seguiu (o build e o `git diff --stat` cobriram). Regra em IDEAS, «🔧 Correções de processo».
- **Backlog:** contagem do `DECISIONS.md` atualizada; entram as duas perguntas abertas desde o brief de 2026-11-16 (`Última Sessão` crescendo e `npm run deploy`).
- **Transferência:** a conversa fecha aqui; a próxima abre pelo `261126-HANDOFF-BRIEF.md` da pasta-pai.

**Pendente:** escolher a próxima frente (backlog). Nada pendente de aplicação.

### 2026-11-27 — Chat: o DECISIONS dividido e a /sondar das entradas de dado (wo0049)

- **`meta/DECISIONS.md` dividido** (curadoria do chat, critério por evento do CEREBRO): dez entradas foram movidas sem edição para `meta/DECISIONS-archive.md`, que diz o motivo de cada uma; o vivo passou de 1.293 para 1.052 linhas `[medido pelo chat, wc -l]`. Ficou acima do alarme de ~700 porque o resto está em vigor. **Fecha o item do backlog.**
- **`/sondar` das quatro entradas de dado** rodada pelo dono no Code `[relatório 261127-1533, pasta-pai]`: o backlog troca o item da passada pelos candidatos C1–C6. O C7 (número velho de linhas no `CLAUDE.md` e no CONTEXT) foi resolvido nesta WO.

**Pendente:** conferir o C1 numa janela anônima; decidir o C2 (descartar ou prender à faixa) e responder o C5.

### 2026-11-27 — C1, C2 e C5 consertados na entrada; logo no GitHub Pages (wo0050, DEC-041)

- **Teste do C1 pelo dono:** «abriu normal» `[relatado pelo dono, com duas capturas]`. Não refuta o C1: a gaveta não renderiza fechada (`if (!open) return null` no `SaveDrawer`), e o roteiro do chat não mandou abri-la — falha do roteiro. As capturas mostram a janela normal, não a anônima; o dono confirmou que não havia saves no `arlsnech.github.io` nesse navegador `[relatado pelo dono]`. Em 2026-11-28 o roteiro rodou no site ainda sem o conserto (a primeira tentativa de aplicar a `wo0050` foi recusada pelo `/apply-wo`) e reproduziu o C1 — tela branca ao abrir a gaveta — e o C2 — +100000000000% no dano `[capturas do dono]`.
- **Decisões do dono** `[relatado pelo dono, 2026-11-27]`: C1 guarda cópia do ilegível e segue; C2 prende o valor à faixa (o que não é número fica vazio); C5 — o jogo não permite, o P2 repetido sai. Registradas na DEC-041.
- **Achado das capturas:** o logo da aba da gaveta dava 404 no GitHub Pages — `LOGO_URL` era o único caminho de ícone sem o caminho-base da DEC-037.
- `src/logic.js` (`clampPropValues`, chamado por `deserializeBuild`), `src/App.jsx` (`readSaves`, cópia em `gotlegends_v1_builds_backup`, avisos ao abrir) e `src/icons.js` (`LOGO_URL`).

**Pendente:** conferência de tela pelo dono (backlog).

### 2026-11-28 — Chat: a wo0050 conferida na tela (wo0051)

- **Roteiro de tela 1–7 da `wo0050`: certo** — `[relatado pelo dono, 2026-11-28, com três capturas]`: o logo aparece na aba da gaveta e o 404 saiu do console; a gaveta abre vazia, sem tela branca; o link «Teste C2» abre com P1 = 12%, P2 vazio e o dano em +12%. **Fecha o «Pendente» da entrada acima.**
- Antes disso, a primeira tentativa de aplicar a `wo0050` foi recusada (faltava o campo «Âncoras lidas em») e o roteiro rodou no site velho; detalhe e lição no `logs/2026-11-28.md`.
- O `meta/STATUS.md` deixou de ter fim de linha misto: agora é todo CRLF (`git ls-files --eol`).

**Pendente:** decidir se corta a 1.1.1 (backlog).

### 2026-12-01 — Versão 1.1.1 (wo0052)

O dono pediu o corte `[relatado pelo dono, 2026-12-01]`. CHANGELOG: `[Não lançado]` esvaziado e `[1.1.1] — 2026-12-01` aberto sem reorganizar as subseções; `package.json` e lock em 1.1.1; tag anotada `v1.1.1` no commit da versão. **Fecha o «Pendente» da entrada acima.**

**Pendente:** escolher a próxima frente (backlog). Nada pendente de aplicação.

### 2026-12-01 — C3/C4: toda porta limpa o que não existe ou não vale no lugar (wo0053, DEC-042)

Frente escolhida pelo dono `[relatado pelo dono, 2026-12-01]`. `deserializeBuild` passa a chamar `dropUnknownIds`, então salvo, `.json`, código antigo e link limpam igual; `dropUnknownIds` passa a conferir também o tipo do item no slot, a propriedade em P1/P2, as duas vantagens, o tier da técnica e o Sopro do Ronin, e devolve o vínculo do amuleto à classe da build. O aviso ao abrir junta as escolhas esvaziadas e as propriedades ajustadas (`openNote`). **Fecha o «Pendente» da entrada acima.**

**Pendente:** conferência de tela pelo dono (backlog).

### 2026-12-01 — Chat: a wo0053 conferida na tela (wo0054)

- **Roteiro de tela 1–5 da `wo0053`: certo** — `[relatado pelo dono, 2026-12-01]`: o link «Teste C3 link» abre com «4 escolhas desta build não valem mais e ficaram vazias» (e o equivalente em EN); o `.json` de teste importa limpo e sem nota; o salvo antigo montado no console abre com a nota; o link do README e o «Teste C2» sem regressão. **Fecha o «Pendente» da entrada acima.** O passo 4 trocou os salvos do github.io no navegador do dono, como o roteiro avisava.
- O conteúdo dos seis arquivos do commit `60f93dc` é igual ao da simulação do chat, linha a linha, sem `\r` `[medido pelo chat, md5]`.

**Pendente:** escolher a próxima frente (backlog), a partir de 2026-12-01.
