# STATUS.md — Estado Atual

> Arquivo **rolante**: descreve só o AGORA. O assistente lê no início para saber onde retomar.
> Item resolvido SAI daqui — vai para o CHANGELOG (se foi entrega) e/ou para o log do dia.
> Médio e longo prazo NÃO ficam aqui — ficam no ROADMAP.
> **Reescrito em 2026-11-15** (curadoria do chat, DEC-035): de 444 para 83 linhas. As seções do topo que já não descreviam o presente e as entradas de «Última Sessão» de 2026-07-22 a 2026-11-14 foram **movidas sem edição** para `meta/STATUS-archive.md`; «📁 Arquivos Críticos» foi para o `CONTEXT.md`, por ser conhecimento estável. Nada foi apagado.
> **Enxugado em 2026-12-01** (curadoria do chat, `wo0055`): as entradas de «Última Sessão» de 2026-11-15 a 2026-11-26 (`wo0030` a `wo0047`) foram **movidas sem edição** para o fim do `meta/STATUS-archive.md`, Parte 3. Regra que fica: «Última Sessão» guarda a conversa em curso e a última entrada da anterior; passando de ~10 entradas, o chat move as mais antigas para lá (CEREBRO, «Técnicas específicas»).

---

## Versão Atual

**[1.1.2]** — 2026-12-03 — toda porta de entrada limpa o que não existe ou não vale no lugar (`wo0053`, DEC-042), conferido na tela pelo dono; tag Git `v1.1.2` na `main`. Antes: **[1.1.1]** (2026-12-01), consertos da entrada de builds e da tela (`wo0047`, `wo0050`, DEC-041); **[1.1.0]** (2026-11-26), entrada e saída de builds (DEC-038, DEC-040).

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
- [ ] **`npm run deploy` no `package.json`:** quebra no Windows (DEC-016) e deixou de ser necessário com o workflow do GitHub Pages (DEC-037); segue no `deny` do `.claude/settings.json`. Remover o script ou mantê-lo — decisão do dono. Aberta desde o brief de 2026-11-16.


---

## 💬 Última Sessão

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

### 2026-12-01 — Chat: «Última Sessão» enxugada (wo0055)

Frente escolhida pelo dono `[relatado pelo dono, 2026-12-01]`. As 17 entradas de 2026-11-15 a 2026-11-26 (`wo0030` a `wo0047`) foram movidas sem edição para `meta/STATUS-archive.md`, Parte 3; ficaram a última entrada da conversa anterior (`wo0048`) e as desta. Antes de mover, cada «Pendente» das movidas foi conferido: todos estão fechados por uma entrada seguinte ou registrados em DEC (o «saves muito antigos não conferidos» da `wo0036` está nas Consequências da DEC-038). Sai do backlog a pergunta «Última Sessão voltou a crescer»: a regra está no cabeçalho deste arquivo e no CEREBRO. **Fecha o «Pendente» da entrada acima.**

**Pendente:** escolher a próxima frente (backlog), a partir do enxugamento de 2026-12-01.

### 2026-12-03 — Versão 1.1.2 (wo0056)

O dono pediu o corte `[relatado pelo dono, 2026-12-03]`. CHANGELOG: `[Não lançado]` esvaziado e `[1.1.2] — 2026-12-03` aberto; `package.json` e lock em 1.1.2; tag anotada `v1.1.2` no commit da versão. **Fecha o «Pendente» da entrada acima.**

**Pendente:** escolher a próxima frente (backlog), depois da 1.1.2.

### 2026-12-03 — Chat: fecho da conversa de 2026-11-27 a 2026-12-03 (wo0057)

- **Transferência:** a conversa fecha aqui, a pedido do dono `[relatado pelo dono, 2026-12-03]`; a próxima abre pelo `261203-HANDOFF-BRIEF.md` da pasta-pai, que substitui o de 2026-11-26.
- **`wo0056` aplicada** `[medido pelo Code, relatório 261203-1658]`: commit `289586e`, tag `v1.1.2` no GitHub (objeto `dd99542`).
- «Funcionando» ganhou a linha da entrada de builds endurecida (DEC-041, DEC-042).

**Pendente:** escolher a próxima frente (backlog), na conversa que abre pelo brief de 2026-12-03. Nada pendente de aplicação.
