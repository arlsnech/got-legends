# STATUS.md — Estado Atual

> Arquivo **rolante**: descreve só o AGORA. O assistente lê no início para saber onde retomar.
> Item resolvido SAI daqui — vai para o CHANGELOG (se foi entrega) e/ou para o log do dia.
> Médio e longo prazo NÃO ficam aqui — ficam no ROADMAP.
> **Reescrito em 2026-11-15** (curadoria do chat, DEC-035): de 444 para 83 linhas. As seções do topo que já não descreviam o presente e as entradas de «Última Sessão» de 2026-07-22 a 2026-11-14 foram **movidas sem edição** para `meta/STATUS-archive.md`; «📁 Arquivos Críticos» foi para o `CONTEXT.md`, por ser conhecimento estável. Nada foi apagado.
> **Enxugado em 2026-12-01** (curadoria do chat, `wo0055`): as entradas de «Última Sessão» de 2026-11-15 a 2026-11-26 (`wo0030` a `wo0047`) foram **movidas sem edição** para o fim do `meta/STATUS-archive.md`, Parte 3. Regra que fica: «Última Sessão» guarda a conversa em curso e a última entrada da anterior; passando de ~10 entradas, o chat move as mais antigas para lá (CEREBRO, «Técnicas específicas»).
> **Enxugado em 2026-12-04** (curadoria do chat, `wo0058`): as nove entradas de 2026-11-26 a 2026-12-03 (`wo0048` a `wo0056`) foram **movidas sem edição** para o fim do `meta/STATUS-archive.md`, Parte 4; ficou a última da conversa anterior (`wo0057`).
> **Enxugado em 2026-12-11** (curadoria do chat, no fecho da conversa): as 11 entradas de 2026-12-03 a 2026-12-11 (`wo0057` ao texto em partes) foram **movidas sem edição** para o fim do `meta/STATUS-archive.md`, Parte 5; ficou só a entrada do fecho.
> **Enxugado em 2026-12-12** (curadoria do chat, no fecho da conversa): as 10 entradas de 2026-12-11 a 2026-12-12 (o texto em partes à versão 1.1.6) foram **movidas sem edição** para o fim do `meta/STATUS-archive.md`, Parte 6; ficou só a entrada do fecho.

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

### 2026-12-12 — Chat: fecho da conversa de 2026-12-11 a 2026-12-12

- O bloco da 1.1.6 entrou: `e9d9179` = `origin/main`, sem «ahead», tag `v1.1.6` no repositório local `[medido pelo chat]`; «1.1.6 empurrada» `[relatado pelo dono, 2026-12-12]`. Fecha o «Pendente» da última entrada movida.
- **Transferência:** a conversa fecha aqui, a pedido do dono `[relatado pelo dono, 2026-12-12]`; a próxima abre pelo `261212-HANDOFF-BRIEF.md` da pasta-pai, que substitui o de 2026-12-11 (movido para `notas-arquivadas\`).
- A «Última Sessão» foi enxugada: as 10 entradas de 2026-12-11 a 2026-12-12 foram, sem edição, para a Parte 6 do `meta/STATUS-archive.md`; cada «Pendente» delas está fechado pela entrada seguinte.
- Registrados no fecho: DEC-047 (as duas passadas e as regras do jogo pesquisadas), três técnicas no CEREBRO, a leva de feedback ao kit de 2026-12-12 no IDEAS.

**Pendente:** escolher a próxima frente (backlog).
