# STATUS.md — Estado Atual

> Arquivo **rolante**: descreve só o AGORA. O assistente lê no início para saber onde retomar.
> Item resolvido SAI daqui — vai para o CHANGELOG (se foi entrega) e/ou para o log do dia.
> Médio e longo prazo NÃO ficam aqui — ficam no ROADMAP.
> **Reescrito em 2026-11-15** (curadoria do chat, DEC-035): de 444 para 83 linhas. As seções do topo que já não descreviam o presente e as entradas de «Última Sessão» de 2026-07-22 a 2026-11-14 foram **movidas sem edição** para `meta/STATUS-archive.md`; «📁 Arquivos Críticos» foi para o `CONTEXT.md`, por ser conhecimento estável. Nada foi apagado.
> **Enxugado em 2026-12-01** (curadoria do chat, `wo0055`): as entradas de «Última Sessão» de 2026-11-15 a 2026-11-26 (`wo0030` a `wo0047`) foram **movidas sem edição** para o fim do `meta/STATUS-archive.md`, Parte 3. Regra que fica: «Última Sessão» guarda a conversa em curso e a última entrada da anterior; passando de ~10 entradas, o chat move as mais antigas para lá (CEREBRO, «Técnicas específicas»).
> **Enxugado em 2026-12-04** (curadoria do chat, `wo0058`): as nove entradas de 2026-11-26 a 2026-12-03 (`wo0048` a `wo0056`) foram **movidas sem edição** para o fim do `meta/STATUS-archive.md`, Parte 4; ficou a última da conversa anterior (`wo0057`).

---

## Versão Atual

**[1.1.3]** — 2026-12-11 — consertos da exportação conferidos na tela pelo dono (`wo0060`, DEC-045), a linha de base `npm run medir:link` (DEC-043) e a saída do `npm run deploy` e de `src/v1`–`v4`; tag Git `v1.1.3` na `main`. Antes: **[1.1.2]** (2026-12-03), toda porta de entrada limpa o que não existe ou não vale no lugar (`wo0053`, DEC-042); **[1.1.1]** (2026-12-01), consertos da entrada de builds e da tela (`wo0047`, `wo0050`, DEC-041); **[1.1.0]** (2026-11-26), entrada e saída de builds (DEC-038, DEC-040).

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
- Entrada de builds endurecida: salvos ilegíveis no navegador viram lista vazia, com cópia em `gotlegends_v1_builds_backup` e aviso (DEC-041); toda porta — salvo, `.json`, código, link — esvazia o que não existe ou não vale no lugar (DEC-042) e prende a propriedade à faixa do item (DEC-041); abrir avisa numa frase só (`openNote`)
- Build aleatória (🎲)
- Troca de classe preservando itens compatíveis e técnicas magistrais equivalentes
- `SettingsModal`: tema, modo de layout, modo de ícone de gear, código no export, créditos
- Exportação em texto (`generateBuildText`) nos níveis Build, Detalhado e Estatístico — bilíngue conforme `lang`, inclusive nas estatísticas; recargas reais; HP e DET sempre presentes; link de compartilhamento opcional no fim (interruptor nas Configurações)
- Exportação em imagem (`generateBuildImage`, Canvas puro, sem dependência): PNG em bandas nos mesmos três níveis, com barra de HP, pips de Determinação, contador de Magistrais e o comando do Supremo (`L1+R1`) no cabeçalho (DEC-026 a DEC-029)
- `ExportPanel`: controle segmentado de três níveis, escolhido uma vez, e dois botões Gerar (texto e imagem), com uma linha de descrição que reage ao nível e ao cursor (DEC-029); sob os botões, a contagem de caracteres do texto e, acima de 2.000, o botão «✂️ Parte N/M», que copia o texto em partes do tamanho de uma mensagem do Discord (DEC-046)
- Painel de estatísticas e exportações com o mesmo formatador (DEC-033)

---

## 🔧 Em Progresso

- **Produto:** entrada e saída de builds (DEC-038) **concluída e conferida na tela pelo dono** — Fatia 0 (`wo0036`), Fatia 1 (`wo0038`, `wo0041`, `wo0042`), Fatia 2 (`wo0044`, o link `#b=`) e a regra do nome repetido ao salvar (`wo0043`, DEC-040). Nada em curso: próxima frente a escolher (ver backlog).
- **Kit:** template-update v1.172.0 **fechado** (DEC-044, `wo0059`, `12ce38b`), com o **método C** adotado; os seis carimbos dizem v1.172.0. As Instruções fundidas estão no painel do Projeto `[medido pelo chat em 2026-12-04 11:40: o texto do painel no contexto traz a linha «Commit» do método C]`.
- **Alarme do método C (DEC-044):** erros que chegaram a um commit — 0 por WO, 0 por bloco; WOs seguidas paradas por conteúdo — 0. Um erro no commit, ou duas paradas seguidas, suspende o método.

---

## ❌ Quebrado / Com Problema

_Nada ativo._ (Bug com sintoma observável entra aqui; quando resolvido e se foi grave, vira FIX-N em DECISIONS.)

---

## ⏳ Pendente de Aplicação

- **Bloco de git do texto em partes** (dono): commit do código, do instrumento e do registro.
- **Roteiro de tela do texto em partes** (dono), depois do push: está no `logs/2026-12-11.md`.

---

## 📋 Backlog (curto prazo — acionáveis no próximo turno)

- [ ] **Cópias soltas de `GUIA_COMPLETO*.md`** em `notas-arquivadas\` (pasta-pai): as duas têm o mesmo md5 (`7fa3bda4…`) que `meta/legacy/GUIA_COMPLETO_v4.md` no Git, antes de `c232da3` — que a tirou da árvore. O conteúdo está salvo no histórico; apagar ou manter é decisão do dono.
- A passada de defeitos e segurança por área (pedido do dono, 2026-11-16) tem duas áreas feitas: as quatro entradas de dado (`/sondar` de 2026-11-27, sem achado pendente) e a exportação de texto e imagem (`/sondar` de 2026-12-10, candidatos abaixo). Outras áreas, quando o dono pedir.
- [ ] **A falha do botão Imagem nunca foi conferida na tela.** Os candidatos C1–C10 da `/sondar` de 2026-12-10 viraram a `wo0060` (DEC-045).


---

## 💬 Última Sessão

### 2026-12-03 — Chat: fecho da conversa de 2026-11-27 a 2026-12-03 (wo0057)

- **Transferência:** a conversa fecha aqui, a pedido do dono `[relatado pelo dono, 2026-12-03]`; a próxima abre pelo `261203-HANDOFF-BRIEF.md` da pasta-pai, que substitui o de 2026-11-26.
- **`wo0056` aplicada** `[medido pelo Code, relatório 261203-1658]`: commit `289586e`, tag `v1.1.2` no GitHub (objeto `dd99542`).
- «Funcionando» ganhou a linha da entrada de builds endurecida (DEC-041, DEC-042).

**Pendente:** escolher a próxima frente (backlog), na conversa que abre pelo brief de 2026-12-03. Nada pendente de aplicação.

### 2026-12-04 — Linha de base do link e saída do `npm run deploy` (wo0058, DEC-043)

Frente escolhida pelo dono `[relatado pelo dono, 2026-12-04]`. `scripts/medir-link.mjs` (`npm run medir:link`) mede o código do link `#b=` de 200 builds aleatórias por classe, com semente fixa, e confere a ida e volta de cada uma: é a primeira linha de base reexecutável do projeto (CONTEXT, «Build e validação»). O `npm run deploy` e o pacote `gh-pages` saíram do `package.json` e do lock, e a linha do `deny` saiu do `.claude/settings.json`. Os dois itens saíram do backlog. Antes disso, o chat enxugou esta seção (Parte 4 do `STATUS-archive.md`). **Fecha o «Pendente» da entrada acima.**

**Pendente:** escolher a próxima frente (backlog), depois da `wo0058`. Nada pendente de aplicação.

### 2026-12-04 — Chat: template-update do kit v1.172.0 e método C (wo0059, DEC-044)

- **`wo0058` aplicada** `[medido pelo Code, relatório 261204-0950]`: commit `e7ff263`; `npm run medir:link` com a tabela idêntica à da simulação e 800/800 no Node v24.15.0 da máquina do dono; lock `0/361` (a simulação deu `0/400`, com outro `npm`; o portão só exigia zero acrescentadas).
- O dono trouxe o pacote v1.172.0 e decidiu `[relatado pelo dono, 2026-12-04]`: adota o método C, as seis novidades, mantém o vivo no `LOG-TEMPLATE` e na «Última Sessão», e aprova o inventário da fusão. O chat gravou a fusão e o registro; a `wo0059` confere e publica. **Fecha o «Pendente» da entrada acima.**

**Pendente:** a `wo0059` publicar e o dono recolar as Instruções no painel (ver «Pendente de Aplicação»).

### 2026-12-04 — Chat: merge do kit v1.172.0 fechado

- **`wo0059` aplicada** `[medido pelo Code, relatório 261204-1111]`: commit `12ce38b`, empurrado; os 19 arquivos bateram com o inventário (sha1, numstat, fim de linha), diff lido inteiro, seis carimbos em v1.172.0, Instruções em 6.761 caracteres.
- **Instruções no painel:** coladas pelo dono `[relatado pelo dono, 2026-12-04]` e conferidas pelo chat no texto que chega no contexto.
- A pasta do pacote e o relatório da `wo0058` foram movidos para `notas-arquivadas\`. Primeiro ciclo no método C sem WO: este registro vai pelo bloco de git. **Fecha o «Pendente» da entrada acima.**

**Pendente:** escolher a próxima frente (backlog). Nada pendente de aplicação.

### 2026-12-10 — Chat: `/sondar` da exportação

- O bloco de git do fecho do merge entrou: `75576aa` = `origin/main`, árvore limpa `[medido pelo chat]`. Primeiro ciclo do método C sem WO; o alarme segue em 0.
- Frente escolhida pelo dono `[relatado pelo dono, 2026-12-10]`: `/sondar` da exportação de texto e imagem, rodada no Code `[relatório 261210-1113]`. Dez candidatos (C1–C10) foram para o backlog; o C1 o chat confirmou na fonte. **Fecha o «Pendente» da entrada acima.**

**Pendente:** o dono escolher quais candidatos da exportação viram conserto, e decidir o C7 e o C10.

### 2026-12-10 — Chat: consertos da exportação (wo0060, DEC-045)

Lote escolhido pelo dono `[relatado pelo dono, 2026-12-10]`: C1, C5, C6, C9, C4, C8 e os documentos C2/C3; C7 fica; C10 sai. O chat gravou o código e o registro, rodou o build numa cópia do HEAD (verde) e provou o C1 com o código de produção (0 de 152 antes, 152 de 152 depois). O C5 não monta o link no clique, como o chat tinha proposto: o Safari recusa (análise 261116); o link passa a valer só para a build que o produziu. **Fecha o «Pendente» da entrada acima.**

**Pendente:** a `wo0060` publicar e o roteiro de tela do dono.

### 2026-12-10 — Chat: a wo0060 publicada e conferida na tela

- **`wo0060` aplicada** `[medido pelo Code, relatórios 261210-1147 e 261210-1150]`: commit `9aa5650`, empurrado; 16 arquivos (os 7 do inventário, a WO e as 8 remoções de `src/v1`–`src/v4`), hashes e numstat iguais ao inventário, diff lido inteiro, build verde com o mesmo artefato da cópia do chat (`index-Cadgap0p.js`, 316.18 kB). A primeira sessão parou no passo 5 pelo limite de uso do Code, sem commit; a segunda retomou. Parada por limite, não por conteúdo: o alarme do método C segue em 0.
- **Roteiro de tela 1–6: certo** `[relatado pelo dono, 2026-12-10]`. **Fecha o «Pendente» da entrada acima.**
- **Achados do Code:** a `main` não tem upstream configurado, e o `git pull --ff-only` do molde de WO falha (o bloco de git deste turno configura); os relatórios saíram com três slugs, e o `CLAUDE.md` passa a fixar `got`.

**Pendente:** decidir se corta a 1.1.3 (o `[Não lançado]` tem os consertos da exportação, o `medir:link` e as saídas do `deploy` e de `src/v1`–`v4`).

### 2026-12-11 — Versão 1.1.3

- O bloco de git anterior entrou: `1672ed3` = `origin/main`, e a `main` passou a acompanhar `origin/main` `[medido pelo chat]`.
- O dono pediu o corte `[relatado pelo dono, 2026-12-11]`. CHANGELOG: `[Não lançado]` esvaziado e `[1.1.3] — 2026-12-11` aberto sem reorganizar as subseções; `package.json` e lock em 1.1.3; tag anotada `v1.1.3` no commit da versão, pelo bloco de git. **Fecha o «Pendente» da entrada acima.**

**Pendente:** escolher a próxima frente (backlog).

### 2026-12-11 — Chat: o texto do Estatístico medido contra o Discord

- O bloco da 1.1.3 entrou: `aead2ac` = `origin/main`; a tag `v1.1.3` existe no repositório local `[medido pelo chat]` — o remoto não é legível pela VM do chat (SSH bloqueado).
- Frente escolhida pelo dono `[relatado pelo dono, 2026-12-11]`: medir o texto do Estatístico contra o teto do Discord. Resultado no backlog: passa do teto em quase todas as builds; o Build cabe sempre. Sonda guardada fora do repo, para a comparação antes/depois. **Fecha o «Pendente» da entrada acima.**

**Pendente:** o dono decidir se o texto exportado muda (análise das opções).

### 2026-12-11 — Chat: análise do texto exportado contra o Discord

`meta/analises/261211-ANALISE-texto-exportado-e-discord.md`, Em discussão. Sete opções, quatro medidas com o gerador de produção: tirar descrições não basta (com o link em PT ainda passa, 184 de 2.000); só dividir em partes cabe em tudo. Recomendação: contagem visível e um botão «Copiar em partes» quando o texto passa de 2.000, com o corte numa função pura em `src/logic.js`. **Fecha o «Pendente» da entrada acima.**

**Pendente:** o dono responder o ponto de decisão da análise.

### 2026-12-11 — Chat: o texto em partes (DEC-046)

Decisão do dono `[relatado pelo dono, 2026-12-11]`: D com A, nível padrão mantido. O chat gravou a `splitForMessage` no `logic.js`, a contagem e o botão «✂️ Parte N/M» no `ExportPanel`, e promoveu a sonda a `npm run medir:texto`. Na cópia do HEAD: build verde; 0 partes acima de 2.000 em 9.600 textos; `splitForMessage` 7 de 7; `medir:link` igual. A permissão do `medir:texto` no `.claude/settings.json` foi barrada pela verificação de segurança (o chat não muda permissão do executor). Análise passa a «Decidida». **Fecha o «Pendente» da entrada acima.**

**Pendente:** o bloco de git e o roteiro de tela.
