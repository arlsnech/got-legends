# STATUS.md — Estado Atual

> Arquivo **rolante**: descreve só o AGORA. O assistente lê no início para saber onde retomar.
> Item resolvido SAI daqui — vai para o CHANGELOG (se foi entrega) e/ou para o log do dia.
> Médio e longo prazo NÃO ficam aqui — ficam no ROADMAP.
> **Reescrito em 2026-11-15** (curadoria do chat, DEC-035): de 444 para 83 linhas. As seções do topo que já não descreviam o presente e as entradas de «Última Sessão» de 2026-07-22 a 2026-11-14 foram **movidas sem edição** para `meta/STATUS-archive.md`; «📁 Arquivos Críticos» foi para o `CONTEXT.md`, por ser conhecimento estável. Nada foi apagado.
> **Enxugado em 2026-12-01** (curadoria do chat, `wo0055`): as entradas de «Última Sessão» de 2026-11-15 a 2026-11-26 (`wo0030` a `wo0047`) foram **movidas sem edição** para o fim do `meta/STATUS-archive.md`, Parte 3. Regra que fica: «Última Sessão» guarda a conversa em curso e a última entrada da anterior; passando de ~10 entradas, o chat move as mais antigas para lá (CEREBRO, «Técnicas específicas»).
> **Enxugado em 2026-12-04** (curadoria do chat, `wo0058`): as nove entradas de 2026-11-26 a 2026-12-03 (`wo0048` a `wo0056`) foram **movidas sem edição** para o fim do `meta/STATUS-archive.md`, Parte 4; ficou a última da conversa anterior (`wo0057`).
> **Enxugado em 2026-12-11** (curadoria do chat, no fecho da conversa): as 11 entradas de 2026-12-03 a 2026-12-11 (`wo0057` ao texto em partes) foram **movidas sem edição** para o fim do `meta/STATUS-archive.md`, Parte 5; ficou só a entrada do fecho.

---

## Versão Atual

**[1.1.6]** — 2026-12-12 — consertos da troca de classe da `/sondar` da tela de edição (E1, E2, E3), conferidos na tela pelo dono, e a limpeza interna do motor (C4, C5); tag Git `v1.1.6` na `main`. Antes: **[1.1.5]** (2026-12-12), consertos do motor de cálculo (C1, C2, C3, C6, C7); **[1.1.4]** (2026-12-11), o texto exportado em partes (DEC-046) e o `npm run medir:texto`; **[1.1.3]** (2026-12-11), consertos da exportação (`wo0060`, DEC-045), `npm run medir:link` (DEC-043) e a saída do `npm run deploy` e de `src/v1`–`v4`; **[1.1.2]** (2026-12-03), toda porta de entrada limpa o que não existe ou não vale no lugar (`wo0053`, DEC-042); **[1.1.1]** (2026-12-01), consertos da entrada de builds e da tela (`wo0047`, `wo0050`, DEC-041); **[1.1.0]** (2026-11-26), entrada e saída de builds (DEC-038, DEC-040).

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

- **Produto:** entrada e saída de builds (DEC-038) **concluída e conferida na tela pelo dono** — Fatia 0 (`wo0036`), Fatia 1 (`wo0038`, `wo0041`, `wo0042`), Fatia 2 (`wo0044`, o link `#b=`) e a regra do nome repetido ao salvar (`wo0043`, DEC-040). Nada em curso: as passadas do motor de cálculo e da tela de edição estão fechadas e lançadas (1.1.5 e 1.1.6). Próxima frente a escolher (backlog).
- **Kit:** template-update v1.172.0 **fechado** (DEC-044, `wo0059`, `12ce38b`), com o **método C** adotado; os seis carimbos dizem v1.172.0. As Instruções fundidas estão no painel do Projeto `[medido pelo chat em 2026-12-04 11:40: o texto do painel no contexto traz a linha «Commit» do método C]`.
- **Alarme do método C (DEC-044):** erros que chegaram a um commit — 0 por WO, 0 por bloco; WOs seguidas paradas por conteúdo — 0. Um erro no commit, ou duas paradas seguidas, suspende o método.

---

## ❌ Quebrado / Com Problema

_Nada ativo._ (Bug com sintoma observável entra aqui; quando resolvido e se foi grave, vira FIX-N em DECISIONS.)

---

## ⏳ Pendente de Aplicação

_Nada._

---

## 📋 Backlog (curto prazo — acionáveis no próximo turno)

- [ ] **Cópias soltas de `GUIA_COMPLETO*.md`** em `notas-arquivadas\` (pasta-pai): as duas têm o mesmo md5 (`7fa3bda4…`) que `meta/legacy/GUIA_COMPLETO_v4.md` no Git, antes de `c232da3` — que a tirou da árvore. O conteúdo está salvo no histórico; apagar ou manter é decisão do dono.
- A passada de defeitos e segurança por área (pedido do dono, 2026-11-16) tem quatro áreas feitas: as quatro entradas de dado (`/sondar` de 2026-11-27), a exportação de texto e imagem (2026-12-10, `wo0060`), o motor de cálculo (2026-12-11, 1.1.5) e a tela de edição (2026-12-12, 1.1.6). Outras áreas, quando o dono pedir.
- [ ] **Permissão do `npm run medir:texto` no `.claude/settings.json`:** a verificação de segurança barrou o chat de acrescentá-la (2026-12-11). Sem ela, o Code pede aprovação ao rodar o script; o dono pode acrescentar `"Bash(npm run medir:texto:*)"` ao `allow` à mão.
- A passada da tela de edição (`/sondar` de 2026-12-12) está fechada: E1, E2, E3 e E6 na 1.1.6; E5 é a armadilha 24 do CONTEXT; E7 está no IDEAS. Fica aberto só o **E4** — o `PerkRow` mostra o perk obrigatório travado mesmo quando o estado guarda outro; só build de fora alcança isso, porque o `dropUnknownIds` declara que não confere perk obrigatório (decisão da DEC-042). Fica como está, por decisão do dono `[relatado pelo dono, 2026-12-12]`.
- A passada do motor de cálculo (`/sondar` de 2026-12-11) está fechada: C1, C2, C3, C6 e C7 na 1.1.5; C4 e C5 limpos na 1.1.6. O que ficou sem resposta no C3 está no IDEAS.


---

## 💬 Última Sessão

### 2026-12-11 — Chat: o texto em partes conferido na tela, e o fecho da conversa de 2026-12-03 a 2026-12-11

- O bloco de git do texto em partes entrou: `a1dffa7` = `origin/main`, árvore limpa `[medido pelo chat]`.
- **Roteiro de tela 1–7 do texto em partes: certo** `[relatado pelo dono, 2026-12-11]`. A análise 261211 passa a «Implementada». Fecha o «Pendente» da última entrada movida («o bloco de git e o roteiro de tela»).
- **Transferência:** a conversa fecha aqui, a pedido do dono `[relatado pelo dono, 2026-12-11]`; a próxima abre pelo `261211-HANDOFF-BRIEF.md` da pasta-pai, que substitui o de 2026-12-03. A «Última Sessão» foi enxugada: as 11 entradas de 2026-12-03 a 2026-12-11 foram, sem edição, para a Parte 5 do `meta/STATUS-archive.md`; cada «Pendente» delas está fechado pela entrada seguinte.

**Pendente:** escolher a próxima frente (backlog), e se corta a 1.1.4.

### 2026-12-11 — Chat (conversa nova): versão 1.1.4 e a /sondar do motor de cálculo

- O bloco do fecho entrou: `939122a` = `origin/main`, árvore limpa, sem «ahead» `[medido pelo chat]`.
- O dono pediu o corte da 1.1.4 e a `/sondar` do motor de cálculo `[relatado pelo dono, 2026-12-11]`. CHANGELOG: `[Não lançado]` esvaziado e `[1.1.4] — 2026-12-11` aberto sem reorganizar as subseções; `package.json` e lock em 1.1.4, trocados pelo nome do pacote; tag anotada `v1.1.4` pelo bloco de git. O app não lê a versão: sem build. **Fecha o «Pendente» da entrada acima.**
- Argumento da `/sondar` entregue no chat, só com o material (sem lista de suspeitas, como a skill manda).

**Pendente:** o dono roda a `/sondar` no Code; o chat lê o relatório inteiro e leva os candidatos ao backlog.

### 2026-12-12 — Chat: o relatório da /sondar do motor de cálculo

- O bloco da 1.1.4 entrou: `d32b560` = `origin/main`, tag `v1.1.4` `[medido pelo chat]`. A `/sondar` rodou `[relatório 261211-1808]`. **Fecha o «Pendente» da entrada acima.**
- Relatório lido inteiro: sete candidatos (C1–C7) no backlog; C1 e C2 confirmados pelo chat na fonte. O que a passada olhou e não achou: 405 props, 81 fx e 12.000 builds de fuzz sem NaN, sem limite de Magistrais violado, sem unidade ou escala trocada.
- O argumento da `/sondar`, que o chat entregou na conversa, voltou como arquivo criado à mão pelo dono na raiz do repo (`261211-1805.txt`): correção de processo no IDEAS. Ele e o relatório foram movidos para `notas-arquivadas\`, com o relatório da `wo0060`.

**Pendente:** o dono escolhe quais candidatos viram conserto e responde às duas perguntas de regra do jogo (C3, C7).

### 2026-12-12 — Chat: consertos C1, C2 e C6 do motor, e a pesquisa do C3 e do C7

- O bloco anterior entrou: `582fe5a` = `origin/main` `[medido pelo chat]`.
- O dono pediu os consertos C1, C2 e o alinhamento do C6, e a pesquisa das regras do C3 e do C7 na comunidade `[relatado pelo dono, 2026-12-12]`. **Fecha o «Pendente» da entrada acima**, menos a decisão do C3 e do C7, que volta com proposta.
- Gravado pelo chat: `getStatGroups` (C1), `selectTech` (C2), `checkLegendaryLimit` e `canChangeTech` (C6), a armadilha 8 do CONTEXT, CHANGELOG. Na cópia do HEAD: build verde, `medir:link` com a mesma tabela, `medir:texto` sem parte acima de 2.000, prova pelo Node 8/8.

**Pendente:** a conferência na tela de C1, C2 e C6 (roteiro no log de 2026-12-12) e a decisão das propostas do C3 e do C7.

### 2026-12-12 — Chat: as propostas do C3 e do C7 aplicadas

- O bloco anterior entrou: `213afd7` = `origin/main` `[medido pelo chat]`. **Roteiro 1–6 de C1, C2 e C6: certo** `[relatado pelo dono, 2026-12-12]`. O dono aprovou as duas propostas `[relatado pelo dono]`. **Fecha o «Pendente» da entrada acima.**
- Gravado pelo chat: no `computeUltimate`, a Fúria 300% devolve o Dano Supremo; no `UltimateCard`, o bônus aparece na Fúria 300% e ao lado do ×2 do Ofuscado; no `computeGWCooldown`, as Mãos Habilidosas saem do `killCDR` para um `critCDR` próprio, com linha própria nos dois cartões de Arma Fantasma. Na cópia do HEAD: build verde, `medir:link` com a mesma tabela, `medir:texto` sem parte acima de 2.000, prova pelo Node 6/6.

**Pendente:** a conferência na tela do C3 e do C7 (roteiro no log de 2026-12-12). Depois, cortar a 1.1.5 com os consertos do motor, se o dono quiser.

### 2026-12-12 — Chat: versão 1.1.5

- O bloco anterior entrou: `5007a4e` = `origin/main` `[medido pelo chat]`. **Roteiro 1–6 do C3 e do C7: certo** `[relatado pelo dono, 2026-12-12]`. O dono pediu o corte da 1.1.5 `[relatado pelo dono]`. **Fecha o «Pendente» da entrada acima.**
- CHANGELOG: `[Não lançado]` esvaziado e `[1.1.5] — 2026-12-12` aberto sem reorganizar as subseções; `package.json` e lock em 1.1.5, trocados pelo nome do pacote; tag anotada `v1.1.5` pelo bloco de git. O app não lê a versão: sem build.

**Pendente:** escolher a próxima frente (backlog).

### 2026-12-12 — Chat: a /sondar da tela de edição preparada, C4 e C5 limpos, e o roteiro da falha do botão Imagem

- O bloco da 1.1.5 entrou: `de8fbff` = `origin/main`, tag `v1.1.5` `[medido pelo chat]`. **Fecha o «Pendente» da entrada acima:** o dono escolheu, nesta ordem, a `/sondar` da tela de edição, a limpeza do C4 e do C5 e a conferência da falha do botão Imagem `[relatado pelo dono, 2026-12-12]`.
- **`/sondar`:** o material foi gravado num arquivo da pasta-pai (`261212-1621-sondar-tela-de-edicao.md`), como manda a correção de processo de 2026-12-12; o bloco do dono é só `/sondar <arquivo>`.
- **C4 e C5:** gravados pelo chat. O `App.jsx` importa `BASE_HP` e `BASE_RESOLVE` do `logic.js` no lugar dos literais; saem o `hp`/`res` das classes e o `strikes` do Ronin no `data.js`, as quatro funções de consulta do `data.js`, `applyPropSlot`, `applyPerkFx`, `propStep` e `filterStats`. O valor do `SK_TYPE` (`flat`/`add`) fica: documenta o tipo e concorda com o `fx.t`. Prova de equivalência: 6.000 builds de semente fixa dão o mesmo hash (`computeStats`, `getStatGroups` PT e EN, `checkLegendaryLimit`) no código antigo e no novo; build verde; `medir:link` e `medir:texto` iguais.
- **Botão Imagem:** roteiro no log de 2026-12-12; a falha se provoca trocando o `toBlob` pelo console do navegador.

**Pendente:** o dono cola o bloco, roda a `/sondar` no Code e confere o roteiro do C4/C5 e do botão Imagem.

### 2026-12-12 — Chat: o relatório da /sondar da tela de edição, e a falha do botão Imagem conferida

- O bloco entrou: `4bb8c61` = `origin/main` `[medido pelo chat]`. **Roteiro 1–7 certo** `[relatado pelo dono, 2026-12-12]`, com capturas na pasta-pai: o ✗ e o erro no console com o `toBlob` trocado (passos 4 e 5), e a imagem gerada sem o ícone bloqueado (passo 7, com `class_samurai.svg`). **A falha do botão Imagem está conferida na tela** — sai do backlog. **Fecha o «Pendente» da entrada acima.**
- Relatório `261212-1631` lido inteiro: sete candidatos (E1–E7) no backlog. Nada achado nos dados (`GEAR`, `REQUIRED_PERKS`, exclusivos de amuleto, técnicas por tier) nem em 3.000 `randomBuild`; os achados estão todos na troca de classe e nas guardas.
- Relatório, material da `/sondar` e as capturas do roteiro movidos para `notas-arquivadas\`.

**Pendente:** o dono escolhe quais candidatos viram conserto e responde ao E3.

### 2026-12-12 — Chat: E1, E2, E3 e E6 consertados no `changeClass`; E5 armadilha, E7 no IDEAS

- O dono escolheu o lote `[relatado pelo dono, 2026-12-12]`: E1, E2, E6 e a guarda do E3 (então não era de propósito); E5 como armadilha; E7 no IDEAS. **Fecha o «Pendente» da entrada acima.**
- **O `push` do bloco anterior não saiu:** `a9293bb` existe só no local (`git status -sb`: `ahead 1`) `[medido pelo chat]`. O bloco deste turno empurra os dois.
- Gravado pelo chat: no `changeClass`, a classe já ativa devolve a mesma build (E3), o `perk2` sai quando é o perk obrigatório novo (E1), `linkedClass` só no amuleto (E6), e o resultado passa pelo `dropUnknownIds` (E2). Armadilha 24 no CONTEXT; o `CLAUDE.md` e as Instruções deixaram de dizer quantas armadilhas há. Na cópia do HEAD: build verde, `medir:link` e `medir:texto` iguais, prova pelo Node com 9.000 trocas de classe sem vantagem dupla, sem propriedade ou vantagem fora do item efetivo e sem `linkedClass` fora do amuleto.

**Pendente:** a conferência na tela (roteiro no log de 2026-12-12) e colar as Instruções no painel do Projeto.

### 2026-12-12 — Chat: versão 1.1.6

- O bloco anterior entrou: `7035e28` = `origin/main`, junto com o `a9293bb` que tinha ficado só no local `[medido pelo chat]`. **Roteiro 1–4 da troca de classe: certo**, e as Instruções foram coladas no painel `[relatado pelo dono, 2026-12-12]` (o texto do painel no contexto já diz «A lista inteira está no CONTEXT.md» `[medido pelo chat]`). O dono pediu o corte da 1.1.6 `[relatado pelo dono]`. **Fecha o «Pendente» da entrada acima.**
- CHANGELOG: `[Não lançado]` esvaziado e `[1.1.6] — 2026-12-12` aberto sem reorganizar as subseções; `package.json` e lock em 1.1.6, trocados pelo nome do pacote; tag anotada `v1.1.6` pelo bloco de git. O app não lê a versão: sem build.

**Pendente:** escolher a próxima frente (backlog).
