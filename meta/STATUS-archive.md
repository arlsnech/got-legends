# STATUS-archive.md — o que saiu do STATUS em 2026-11-15

> **Arquivo morto, congelado.** Lido sob demanda, nunca no ritual. Nada aqui descreve o presente.
> Origem: `meta/STATUS.md` no commit anterior à `wo0031`, movido **sem edição** quando o STATUS foi reescrito só com o presente (DEC-035, curadoria do chat). Duas partes: as seções do topo como estavam, e as entradas de «Última Sessão» de 2026-07-22 a 2026-11-14. Os relatos usam o vocabulário da época — «sessão» incluído —, e assim ficam: relato datado é fato medido.
> **Parte 3, acrescentada em 2026-12-01** (`wo0055`): as entradas de «Última Sessão» de 2026-11-15 a 2026-11-26, movidas sem edição do `meta/STATUS.md`. As Partes 1 e 2 seguem como estavam.
> **Parte 4, acrescentada em 2026-12-04** (`wo0058`): as entradas de «Última Sessão» de 2026-11-26 a 2026-12-03 (`wo0048` a `wo0056`), movidas sem edição do `meta/STATUS.md`. As Partes 1 a 3 seguem como estavam.
> **Parte 5, acrescentada em 2026-12-11** (fecho da conversa): as entradas de «Última Sessão» de 2026-12-03 a 2026-12-11 (`wo0057` ao texto em partes, DEC-046), movidas sem edição do `meta/STATUS.md`. As Partes 1 a 4 seguem como estavam.

---

# Parte 1 — seções do topo, como estavam em 2026-11-15

## Versão Atual

**[1.0.0-beta]** — 2026-06-24 — última versão etiquetada. O `[Não lançado]` do CHANGELOG já acumula a **Fase 3 inteira** (exportação em imagem nos três modos, painel de exportação, pips de Determinação) e a leva de infraestrutura dos template-updates v1.87 e v1.90. A próxima etiqueta deve sair antes que a distância entre esta linha e o CHANGELOG volte a crescer.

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
- `SaveDrawer`: salvar/carregar/excluir builds, exportar/importar JSON, código Base64
- Build aleatória (🎲)
- Troca de classe preservando itens compatíveis e técnicas magistrais equivalentes
- `SettingsModal`: tema, modo de layout, modo de ícone de gear, código no export, créditos
- **Fase 2** — `generateBuildText` funcional para modos `build`, `detailed`, `stats`
  - Texto bilíngue conforme `lang` ativo — **inclusive nas estatísticas** (corrigido em 2026-07-22)
  - Cooldowns calculados (recarga real, não base)
  - HP e DET sempre presentes nas estatísticas
  - Demais stats com valor formatado, filtradas pelo que o build alterou, e com o grupo específico da classe presente (FIX-005)
  - Código Base64 opcional (toggle nas configurações)
- `ExportPanel` com 2 grupos visuais: `📋 Texto` e `🖼️ Print` × 3 modos

---

## 🔧 Em Progresso

- **Fase 3 — `generateBuildImage`**: código completo entregue no guia `GUIA_CORRECOES_FASE3.md`, ainda não aplicado ao `App.jsx`. Próximo passo: inserir antes de `ExportPanel` e conectar ao `handleGenImage`.

---

## ❌ Quebrado / Com Problema

_Nada ativo._ (Bug com sintoma observável entra aqui; quando resolvido e se foi grave, vira FIX-N em DECISIONS.)

---

## ⏳ Pendente de Aplicação (guias prontos, não aplicados ainda)

> ✅ **O `GUIA_CORRECOES_FASE3.md` foi encontrado** (2026-07-22, fora do repositório — o aviso anterior, de que teria se perdido, estava errado). São 35 KB contendo o ANTES/DEPOIS das três correções restantes **e** o código completo da Fase 3 (`generateBuildImage` via Canvas, ~470 linhas), além do trecho da FIX-005 que a spec0004 já aplicou por outro caminho.
>
> **Não aplique o guia à mão.** Ele continua sendo o formato que deixou este trabalho parado desde junho (DEC-007). O caminho é ler o guia como fonte e converter cada correção em spec, conferindo cada bloco ANTES contra o `App.jsx` de hoje — o arquivo mudou desde que o guia foi escrito, e um bloco que não bate mais é um bloco que precisa ser reescrito, não colado.

_Nenhum item pendente de aplicação._ Os três que restavam — `wrapperStyle` no Tooltip, `TechRow` independente por modo e o contador de Magistrais por extenso — foram aplicados pela spec0006 em 2026-07-22, a partir do `GUIA_CORRECOES_FASE3.md` recuperado. Os três blocos ANTES do guia foram conferidos contra o `App.jsx` antes de virarem spec e batiam exatamente.

O que resta do guia é a **Fase 3** (`generateBuildImage` via Canvas, ~470 linhas, seção a partir da linha 420). Ela está fora desta leva de propósito: as conversas antigas recuperadas contêm a discussão de requisito da imagem — em especial quais ícones entram —, e construir a Fase 3 antes de extrair isso arrisca construí-la errada.

> O quarto item — o fix das estatísticas de `generateBuildText` — **saiu desta lista em 2026-07-22**: foi de fato aplicado pela spec0004. Ver FIX-005.

---

## 📋 Backlog (curto prazo — acionáveis no próximo turno)

> O item "aplicar as 4 correções pendentes do `GUIA_CORRECOES_FASE3.md`" **saiu daqui em 2026-07-23**: as três de layout foram aplicadas pela spec0006 e a quarta pela spec0004. Estava contradizendo a seção «⏳ Pendente de Aplicação», que já dizia que não havia pendência.

- [x] ~~Implementar `generateBuildImage` (Fase 3)~~ — **feito em 2026-07-25** (spec0014), com os oito defeitos da DEC-026 corrigidos.
- [x] ~~`picada_celestial` fora de `REQUIRED_PERKS`~~ — **corrigido em 2026-07-23** (FIX-009). A regra foi confirmada pela fonte no bloco 27 do arquivo de origem, e virou a DEC-018.
- [x] ~~Limpar o código morto do vínculo de classe~~ — **feito em 2026-07-25** (spec0012). Junto saíram outros oito imports órfãos do `App.jsx`. O campo `linkedClass` do estado ficou intacto.
- [x] ~~Verificar se `visao_sugaru` deveria ter perk de desbloqueio~~ — **respondido em 2026-07-23: não deveria, e o dado está certo.** O pool dela é o do Arco Longo menos Disparo Arremessante, Certeiro, Olho de Águia e Versátil; sem Versátil no pool, qualquer classe a equipa sem custo. Ver DEC-018.
- [x] ~~Verificar IDs de amuletos, técnicas do Assassino e entradas faltantes em `TECH_ICON`~~ — **os três verificados em 2026-07-25 e todos em ordem.** Cruzamento programático de `data.js` contra `icons.js`: **50 itens de `GEAR` ↔ 50 chaves de `GEAR_ICON`** e **60 chaves de `TECH_ICON` ↔ 60 ids de técnica/habilidade**, sem nenhum órfão nos dois sentidos. `sumico_toxico` e `supergolpe`, citados como faltantes, estão mapeados. Os quatro ids restantes são os supremos (`furia_de_hachiman`, `olho_de_uchitsune`, `sopro_de_izanami`, `golpe_sombrio`), que por decisão usam `CLASS_TECH_FALLBACK`. Eram resquícios da escrita original do `icons.js`.
- [ ] Apagar as duas cópias soltas de `GUIA_COMPLETO*.md` que ficaram **fora do repositório** (`got-legends/GUIA_COMPLETO.md` e `got-legends/notas-arquivadas/GUIA_COMPLETO_v4.md`). São byte-idênticas — md5 conferido em 2026-07-23 — à versionada em `meta/legacy/GUIA_COMPLETO_v4.md`. Pela DEC-012, cópia fora do repo é cópia em risco, e estas três divergirem seria pior do que não existirem.

---

## 📁 Arquivos Críticos (não mexer sem contexto)

- `src/data.js` — banco de dados do jogo; IDs de itens são a chave de tudo; magistrais 100% explícitos
- `src/logic.js` — `computeStats`, `getStatGroups`, `checkLegendaryLimit`, `changeClass`; assinaturas exatas importam
- `src/App.jsx` — componente monolítico; ordem dos componentes importa para depuração
- `src/icons.js` — mapeamento ID → URL; IDs devem ser idênticos aos de `data.js`

---


---

# Parte 2 — «Última Sessão», entradas de 2026-07-22 a 2026-11-14


**2026-07-22** — Sessão de infraestrutura, sem mexer em código do produto. Recebido o template-update do KCM v1.73.0 e comparado item a item com os meta/ vivos. Adotados: `meta/CEREBRO.md` (adaptado a este projeto), Instruções do Projeto regeneradas, kit do Claude Code (`CLAUDE.md`, `.claude/settings.json`, skills `/apply-spec` e `/wrap`), `.flatdropignore` e união no `.gitignore`. `HISTORICO.md` renomeado para `HISTORY.md`. Registradas DEC-007 a DEC-010 e 9 itens de feedback ao kit.
**Próximo passo:** aplicar as 4 correções pendentes do guia da Fase 3 no `App.jsx` e implementar `generateBuildImage` — agora com o Claude Code, via spec, em sessão dedicada.

> Sessão anterior — **2026-06-27**: sessão de documentação (gerados os 10 arquivos do kit de contexto e o `GUIA_CORRECOES_FASE3.md`). Não alterou o `App.jsx`: verificado em 2026-07-22 que `src/App.jsx` é byte a byte idêntico a `src/v4/App.jsx` e não contém `generateBuildImage` nem `wrapperStyle` — ou seja, a Fase 3 e as 4 correções continuam de fato pendentes.

**spec0002 aplicada em 2026-07-22.** As três âncoras de documento foram encontradas exatamente e substituídas (bug dos magistrais no `❌ Quebrado`, nota sobre o guia perdido, seções novas no CHANGELOG); o commit de doc `8a99244` foi para a `main` sem nenhum arquivo de código junto. `Builds/O Samurai Contra-Ataca.json` restaurado do remoto com `git checkout --`. **O `npm run build` passou** (33 módulos, 282 kB / 81,6 kB gzip, 2,1 s) antes de qualquer commit de código. Branch `v2-planner` criada a partir da `main` e publicada, com dois commits: `68883d3` (snapshots `src/v1..v4` + `GUIA_COMPLETO_v4.md`) e `e6db5be` (`src/App.jsx` evoluído, `src/icons.js`, 127 ícones em `public/icons/`, `logs/2026-06-27.md`, `INSTRUCOES-DO-PROJETO.md`). `gh-pages` não foi tocada. **Ficou pendente:** o `.flatdropignore` modificado continua sem commit — a spec não o incluiu em nenhuma das levas; os `src/v1..v4` e o `GUIA_COMPLETO_v4.md` seguem na árvore de trabalho, à espera da extração retroativa antes da limpeza; e a correção do bug dos magistrais continua só diagnosticada, sem código.

**spec0004 aplicada em 2026-07-22.** As duas âncoras de código no `App.jsx` (import de `isStatChanged`, bloco de estatísticas de `generateBuildText`) e as quatro âncoras de documento (`STATUS.md` ×2, `DECISIONS.md`, `CHANGELOG.md`) foram encontradas exatamente e substituídas. `npm run build` passou (33 módulos, 282,79 kB / 81,86 kB gzip, 2,69 s) antes do commit de código. Conferência visual feita com dev server + browser automation, build Samurai (Katana Pétrea com Ganho de Det. C/C, Amuleto Magistral "Último Suspiro" vinculado à classe, Vantagem Magistral, Arma Fantasma Kunai), export em modo Estatístico:
1. Nenhuma linha `undefined` — OK
2. Percentuais com sinal e `%` (`Ganho Det. C/C: +25%`, `Raio da Lâmina Explosiva: +100%`) — OK
3. Pontos não testados neste build (nenhuma prop `pts` selecionada), mas `formatStatValue` para `pts` foi conferido no código e é o mesmo já usado no painel
4. `Slots Magistrais`: ausente do texto com só o amuleto magistral equipado (valor 1 = base); apareceu como `Slots Magistrais: 2` só depois de equipar a Vantagem Magistral — OK
5. Grupo da classe: com Katana + Amuleto Magistral vinculado ao Samurai e prop `Raio da Lâmina Explosiva`, a linha `Raio da Lâmina Explosiva: +100%` apareceu no texto (antes não aparecia) — OK
6. Export em EN: rótulos saíram em inglês (`Legendary Slots`, `Explosive Blade Radius`, `Melee Resolve Gain` etc.) — OK
7. Não-regressão: modos `Build` e `Detailed` inalterados (sem bloco de estatísticas, como esperado); `HP` e `Resolve/Determinação` presentes em PT e EN no modo Estatístico — OK
8. Painel lateral: nenhuma mudança de comportamento — os mesmos valores que apareceram no texto já apareciam no painel antes da spec — OK
Commit de código `1f1f470` (`fix(export): corrige estatisticas undefined no texto exportado`) enviado à `v2-planner`.
**Próximo passo:** dos itens pendentes de layout (Tooltip `wrapperStyle`, TechRow por modo, Contador de Magistrais) ou a Fase 3 (`generateBuildImage`), todos precisam de código reescrito do zero — nenhum guia sobrevive. Escolher um, escrever a spec correspondente e aplicar via `/apply-spec`.

**spec0005 aplicada em 2026-07-22.** As cinco âncoras (`src/index.css` ×1, `src/App.jsx` ×4, `STATUS.md` ×1, `CHANGELOG.md` ×1) foram encontradas exatamente e substituídas. `npm run build` passou (33 módulos, 282,98 kB / 81,93 kB gzip, 3,87 s) antes do commit de código. Conferência visual feita com dev server + browser automation, item comum (Katana Pétrea, propriedade Dano Corpo a Corpo):
1. Nenhuma seta nativa visível no campo, em nenhum estado — OK
2. Número centrado, sem folga assimétrica à direita — OK
3. Botões `−` à esquerda e `+` à direita, mesmo tamanho, legíveis — OK
4. `+` no valor 12 (máximo da faixa 5–12%) manteve 12; `−` desceu para 11 — parada nos limites OK
5. Digitação de `8` + Tab confirmou o novo valor — OK
6. Campo focado em 11, roda do mouse não alterou o valor (ficou em 11) — bug silencioso corrigido, OK
7. Item Magistral (`Mão de Yoshitsune`): habilidade segue como caixa âmbar de texto, sem campo e sem botões — OK, nada mudou
8. Tema claro: `−` e `+` continuam legíveis — OK
9. Layout 2 colunas: a linha da propriedade não quebrou nem estourou — OK
Commit de código `a278783` (`fix(ui): remove spinners nativos e adota - e + nos botoes de passo`) enviado à `v2-planner`.
**Próximo passo:** escolher entre os itens pendentes de layout (Tooltip `wrapperStyle`, TechRow por modo, Contador de Magistrais) ou a Fase 3 (`generateBuildImage`) como próxima spec.

**spec0006 aplicada em 2026-07-22.** As quatro âncoras de código no `App.jsx` (assinatura e span do `Tooltip`, assinatura e wrapper do `TechRow`, container em grid do 2-col, contador de Magistrais) e as duas âncoras de documento (`STATUS.md`, `CHANGELOG.md`) foram encontradas exatamente e substituídas; o clamp em `logic.js` `setPropValue` (linhas 864-866) foi conferido antes de remover `min`/`max` do input, como a spec pediu. `npm run build` passou (33 módulos, 283,47 kB / 82,03 kB gzip, 8,87 s) antes do commit de código. Conferência visual feita com dev server + browser automation, build Samurai (Katana Aquática, propriedade Ganho de Determinação C/C 5–25%):
1. Vantagens de classe em 3 colunas: todas as caixas com a mesma largura, incluindo o nome longo "Fúria de Hachiman (300%)" sem quebra de linha — OK
2. Habilidades de classe em 3 colunas: seguem uma por linha, sem mudança — OK
3. Nomes longos sem quebra indevida — OK
4. Vantagens de classe em 2 colunas: lado a lado em grid — OK
5. Habilidades de classe em 2 colunas: seguem lado a lado, sem regressão — OK
6. Independência entre os modos: os itens 1 e 4 valem ao mesmo tempo (testados em sessões separadas de toggle) — OK
7. Contador de Magistrais: texto "0/1 Magistrais" por extenso, não "Mag." — OK
8. Distância do contador em relação à barra de HP: padding 32px + separador visual, visivelmente mais afastado — OK
9. Estrelas cheias/vazias: só testado com `used=0` (estrela vazia em `T.dim`); a cor `T.leg` da estrela cheia foi conferida no código, não visualmente com uma Magistral equipada
10. Setas nativas do campo numérico: continuam ausentes — OK
11. Setas do teclado (↑/↓): alteram o valor de 1 em 1 e param nos limites (25→22 com 3 toques; 25→5 com toques repetidos, parou em 5) — OK
12. Limite por digitação: `99` fora da faixa 5–25, ao sair do campo corrigiu para 25 (o máximo) — OK
13. Roda do mouse: não testada nesta sessão (comportamento decorre de `type="text"` não ter spinner nativo, já coberto pelo item 10)
14. Mobile (`inputmode="decimal"`): não emulado nesta sessão; presente no código, conferido no `git diff`
Nenhum erro no console do navegador durante os testes. Commit de código `6b13fd9` (`fix(ui): aplica as tres correcoes de layout pendentes do guia`) enviado à `v2-planner`.
**Próximo passo:** Fase 3 (`generateBuildImage` via Canvas) — depende de extrair da conversa antiga a discussão de requisito da imagem (quais ícones entram) antes de escrever a spec.

---

**2026-07-23 — encerramento da sessão de infraestrutura.**

A conversa que produziu as specs 0001–0007 foi encerrada por peso de contexto. O que ela fechou: adoção do kit KCM v1.73 com adaptação (DEC-007, DEC-008), instalação do fluxo chat ↔ Claude Code, criação da branch `v2-planner` com o estado real da ferramenta em segurança, FIX-006 (props de Magistral) e FIX-005 (estatísticas `undefined`, diagnosticado em junho e aplicado só agora).

Recuperado nesta sessão: o `GUIA_CORRECOES_FASE3.md`, dado como perdido, e cinco conversas antigas. Ambos agora versionados em `meta/legacy/` (DEC-012).

**Próximo passo, em ordem:**
1. Aplicar a `spec0006` se ainda estiver pendente — fecha as três correções de layout, todas visíveis na tela. Conferir com atenção o item 6 do roteiro dela: os modos 3-col e 2-col precisam ficar certos **ao mesmo tempo**; o defeito histórico é consertar um e quebrar o outro.
2. Extração retroativa, começando por `meta/legacy/GOT_Build_-_Joker.md` (DEC-011).
3. Fase 3 (`generateBuildImage`), depois da extração e informada por ela.

Há um `HANDOFF-BRIEF.md` gerado para arrancar a próxima conversa. Ele é atalho, não memória — **este arquivo e os demais `meta/` continuam sendo a fonte de verdade.**

---

**2026-07-23 — extração retroativa 1/4: `GOT_Build_-_Joker.md`.**

Arquivo lido por inteiro (6 blocos, 3 prompts) e conferido contra o código de hoje. **Nenhum pedido ficou aberto** — os três já estão implementados. O que faltava era registro:

- **FIX-007** — props de item Magistral não eram sorteadas no 🎲 (filtro `!chosen.leg` em `randomBuild`). Bug **diferente** do FIX-006, nas mesmas linhas: aquele é valor abaixo do máximo, este é prop nenhuma. Corrigido há semanas, nunca registrado.
- **DEC-013** — ao trocar de classe, a técnica Magistral equivalente entra equipada, em vez de o Magistral excedente ser removido. A alternativa de remover o item foi **explicitamente rejeitada** pelo autor; ficou registrada para não voltar como sugestão.
- Conferida a invariante de que a DEC-013 depende: as quatro classes têm técnica `legSlots` nos tiers I e III, e só neles. Virou armadilha 8 no `CONTEXT.md`.

Sem mudança de código nesta sessão — `npm run build` não foi necessário. `meta/legacy/GOT_Build_-_Joker.md` removido da árvore; segue no histórico do Git.

**Descoberto de quebra:** a orientação da DEC-012 de reincluir material legado no mount com `!meta/legacy/<arquivo>` **não funciona** — a sintaxe `.gitignore` não reinclui arquivo cujo diretório-pai está excluído. O `.flatdropignore` passou a enumerar os arquivos legados um a um. Ver o item de 2026-07-23 em «Feedback para o Kit» no `IDEAS.md`.

**Próximo passo:** extração 2/4 — `meta/legacy/GOT_Build_-_Alex.md` (61 KB). A linha dele já saiu do `.flatdropignore` nesta spec; basta regerar o pacote FlatDrop antes de abrir a próxima conversa.

---

**2026-07-23 — extração retroativa 2/4: `GOT_Build_-_Alex.md`.**

Arquivo lido por inteiro (5 blocos, 61 KB) e conferido contra o código de hoje. Como no Joker, **nenhum pedido ficou aberto**. O saldo, porém, foi bem maior:

- **DEC-017 — munições por classe.** O achado principal: a funcionalidade está em produção (`getPrimaryClass` + `formatAmmoForClass` no `App.jsx`) e a busca por "munic" nos oito `meta/` retornava **zero**. Uma funcionalidade inteira que um refactor apagaria sem que nada acusasse.
- **FIX-008** — `resolveCharmClassBinding` deduzia os props "exclusivos de classe" por comparação com o amuleto de classe, e por isso injetava props do **sub-tipo** (ranged) em magistrais que não os tinham. Corrigido com tabelas explícitas em `data.js`. É o caso concreto que originou a DEC-006.
- **DEC-014** — estrutura e razão da tabela `REQUIRED_PERKS` (perk de desbloqueio travado 🔒). O formato aninhado por classe existe porque o `remedio_proibido` tem dois perks de desbloqueio diferentes.
- **DEC-015** — o vínculo de classe do amuleto Magistral é automático; o seletor foi removido. Deixou código morto e a tela sem nenhuma indicação do vínculo.
- **DEC-016** — o motivo real de o site viver no Netlify: `npm run deploy` quebra neste ambiente com `ENAMETOOLONG` (limite de linha de comando do Windows com 120+ ícones no `dist/`). O `deny` no `.claude/settings.json` registrava só "publica no site real".

Conferido de passagem e **em ordem**: `REQUIRED_PERKS` aponta para perks que existem (`versatil`, `desbloq_ron`, `desbloq_ass`, `desbloq_ass_rp`, `desbloq_sam_rp`); `getPrimaryClass` bate com o `by` real de todos os itens de longo alcance; as seis integrações de `getRequiredPerkId` estão todas no lugar.

Três achados novos foram para o backlog: `picada_celestial` fora de `REQUIRED_PERKS`, o código morto do vínculo e a dúvida do `visao_sugaru`.

**Também absorvido nesta sessão:** os dez relatórios de sessão em `.txt` do mount foram lidos e conferidos. Tudo neles já estava registrado, **menos** três coisas, agora no backlog e no IDEAS: as cópias soltas de `GUIA_COMPLETO*.md` fora do repo, a decisão em aberto sobre versionar o `.claude/launch.json`, e o registro de que os nomes do legado foram normalizados (espaço → underscore) ao serem movidos. Com isso os `.txt` podem ser arquivados.

Sem mudança de código nesta sessão — `npm run build` não foi necessário. `meta/legacy/GOT_Build_-_Alex.md` removido da árvore; segue no histórico do Git.

**Próximo passo:** extração 3/4 — `meta/legacy/GOT_Build_-_Origem.md` (197 KB). A linha dele já saiu do `.flatdropignore` nesta spec.

---

**2026-07-23 — extração retroativa 3/4: `GOT_Build_-_Origem.md`.**

A conversa de origem do projeto: 35 blocos, 18 rodadas, da planilha do Google até a publicação. Diferente das duas anteriores, o valor não estava só no que virou código — estava nas **regras que o autor ditou** e que nunca foram escritas em lugar nenhum.

- **DEC-018 — a tabela canônica de restrição de classe das armas de longo alcance.** Marcar exclusividade errada foi o erro mais repetido da fase de origem, e a causa está identificada: a aba de Magistrais da planilha tem colunas por classe que são **recomendação de build**, não permissão de uso. A tabela agora é a referência única.
- **FIX-009 — Picada Celestial travando o Desbloqueio do Ronin.** Achado na spec0009 como "provável", confirmado pelo bloco 27 e **corrigido nesta sessão** — uma linha em `REQUIRED_PERKS`. Primeira mudança de código desde a spec0006.
- **DEC-019** — os ranks S/A/B/C/D de tier list são opinião de fã e ficam fora da ferramenta, também porque o *Ghost of Yotei* usa letras para outra coisa.
- **DEC-020** — a Flecha Perfurante hoje filtra por classe e não por técnica. É metade do pedido original, e a metade que falta foi **abrida pelo próprio autor**; o custo de completar é dado novo em `data.js`, não um ajuste.
- Três armadilhas novas no `CONTEXT.md` (11 e 12 além da 10 emendada), incluindo a que mais custou tempo na origem: **CDR de Arma Fantasma não empilha entre as duas armas.**
- `meta/HISTORY.md` ganhou a seção «Origem do projeto», que até agora não existia em nenhum arquivo.

**Achado que não fecha nesta sessão:** os botões de build aleatória **granulares** (🎲 Tudo · 🎲 Classe · 🎲 Gear) aparecem no dump da v1.1 dentro do arquivo de origem e **não existem no `App.jsx` de hoje** — só o 🎲 global sobrou. Como as versões intermediárias se perderam, não dá para dizer em qual reescrita sumiram. Foi para o `IDEAS.md` como possível regressão, não como bug: pode ter sido simplificação deliberada que ninguém registrou.

**Mount enxugado:** o `.flatdropignore` passou a excluir também `meta/specs/`. As specs aplicadas já não precisam subir — o efeito delas vive nos `meta/` e o corpo vive no Git. São ~126 KB por pacote.

**Próximo passo:** extração 4/4 — `meta/legacy/GOT_Build_-_TOhno.md` (267 KB), o último e o maior. A linha dele já saiu do `.flatdropignore` nesta spec. Com as specs e os `src/v*` fora do pacote, ele cabe com folga.

---

**2026-07-24 — extração retroativa 4/4: `GOT_Build_-_TOhno.md`. A DEC-011 está cumprida.**

A conversa que construiu a interface atual: 18 blocos, 10 rodadas. **Nenhum pedido ficou por implementar** — layout de 3 e 2 colunas, gaveta de builds, HP e Determinação, ícones do jogo, painel de exportação com seis botões, dicas que viram nas bordas, modal de configurações com o interruptor do código Base64: tudo conferido no `App.jsx` de hoje e tudo no lugar.

O saldo veio de outro lugar: **os requisitos da fase que ainda não começou.**

- **DEC-021** — a Fase 3 usa **Canvas API pura, sem dependência externa**. Ditado pelo autor e nunca registrado. Importa porque `html2canvas` seria mais fácil e entregaria a coisa errada: uma foto da tela, não o layout em colunas que foi pedido.
- **DEC-022** — os três modos de exportação e a regra que os rege: só as estatísticas modificadas, **exceto HP e Determinação, que aparecem sempre**. Hoje isso vive como um comentário dentro do `generateBuildText`. É regra de produto e vale igual para a imagem.
- **DEC-023** — 3 colunas e 2 colunas têm estilos **independentes de propósito**. Levou três rodadas, e as três falharam do mesmo jeito: arrumar um modo quebrava o outro. Virou a armadilha 13 do `CONTEXT.md`.
- O **`ROADMAP.md` da Fase 3 foi completado** com o que faltava, incluindo os **ícones das vantagens de classe** — o autor perguntou por eles duas vezes, temendo que fossem esquecidos — e a nota operacional de reincluir o `GUIA_CORRECOES_FASE3.md` no mount antes de abrir a fase. Saiu de lá o item obsoleto de "aplicar as correções pendentes", que já não existiam.
- `meta/HISTORY.md` ganhou a seção 9, com a genealogia da tela e o crédito a **swiezdo** pelos ícones.

**Segunda regressão provável, da mesma família da anterior:** o painel de estatísticas tinha um seletor **"Só alteradas"** — aparece no dump da v1.1 e não existe no `App.jsx` de hoje, que mostra tudo e apenas destaca o que mudou. Junto com os botões de 🎲 granulares, são dois recursos que sumiram sem registro na época dos arquivos reescritos por inteiro. Ambos estão no `IDEAS.md`; nenhum é bug até o autor dizer que não foi de propósito.

### A extração retroativa terminou

Quatro conversas, quatro sessões, saldo final: **FIX-007, FIX-008, FIX-009** e **DEC-013 a DEC-023**, mais nove armadilhas novas no `CONTEXT.md`, duas seções no `HISTORY.md` e uma correção de código. Nenhum pedido em aberto foi encontrado — o que estava perdido era **registro**, não trabalho.

`meta/legacy/` fica com o `GOT_Build.md` (índice, já lido) e os dois guias, que não são conversa e continuam servindo: o `GUIA_CORRECOES_FASE3.md` guarda o código da Fase 3.

**Próximo passo: Fase 3 (`generateBuildImage`)** — agora com o roteiro completo no `ROADMAP.md`. Antes de abrir a sessão, reinclua `meta/legacy/GUIA_CORRECOES_FASE3.md` no `.flatdropignore`.

---

**2026-07-25 — higiene pré-Fase 3.**

Sessão curta e deliberadamente antes da Fase 3, que vai mexer pesado no `App.jsx`: limpar depois sairia mais caro. O mount desta sessão tinha exatamente o código e nada dos guias, então o encaixe foi natural.

**Código.** Removidos o `onLinkedClass` do `App.jsx` e o `setCharmLinkedClass` do `logic.js`, fechando a ponta solta da DEC-015. Na conferência apareceram mais oito imports órfãos no `App.jsx` — `selectTech`, `selectAbility`, `getAvailableProps`, `getAvailablePerks`, `BASE_HP`, `BASE_RESOLVE`, `BASE_LEG_SLOTS`, `GEAR_ICON`, `TECH_ICON` —, todos aparecendo uma única vez no arquivo, na própria linha do import. Saíram junto. Um comentário obsoleto no `icons.js` (mandava renomear um arquivo já renomeado) também saiu.

**Três itens de backlog fechados sem tocar em código.** Os avisos de que os ids de `icons.js` podiam não bater com os de `data.js` eram resquícios da escrita original: o cruzamento deu **50 ↔ 50** em gear e **60 ↔ 60** em técnicas, sem órfão nenhum dos dois lados.

**Um achado que não é limpeza — armadilha 14.** `getAvailableProps` e `getAvailablePerks` resolvem o item por `id`, e por isso devolveriam lista **incompleta e sem erro** para amuleto com `classBinding`. O `App.jsx` filtra inline justamente para passar o item efetivo. Não têm consumidor hoje; o destino delas foi para o backlog em vez de ser decidido de afogadilho.

**Sobre `meta/legacy/`, agora com quatro arquivos e três destinos diferentes:**
- `GUIA_CORRECOES_FASE3.md` — **não se extrai, se usa.** É o insumo da Fase 3.
- `GUIA_COMPLETO_v4.md` — **precisa de uma comparação antes de a Fase 3 começar.** Pelo `GLOSSARY.md` ele cobre o mesmo território do outro guia (layout e `HpResolveBar`), e os dois podem conter versões diferentes do código da Fase 3. Usar o mais antigo sem perceber seria regressão silenciosa. A primeira tarefa da sessão da Fase 3 é dizer qual é o mais recente.
- `GOT_Build.md` — **vale extrair de verdade.** Foi "lido por inteiro" em 2026-07-22, **antes de o método da DEC-011 existir**, com a pergunta que o próprio projeto registrou como a menos produtiva ("isso está no código?"). O saldo daquela leitura foram quatro itens de UI, contra três FIX e onze DEC vindos dos outros quatro arquivos. E a DEC-011 diz que **é dele** o prompt em que o autor pergunta pelos ícones das vantagens de classe na imagem — ou seja, ele contém requisito da Fase 3. Ler depois de construir a fase é caro.
- `README.md` — descreve a pasta; não é material de extração.

**Próximo passo:** sessão de preparação da Fase 3 — extrair o `GOT_Build.md` e comparar os dois guias. O `.flatdropignore` já liberou os três nesta spec; basta regerar o pacote.

---

**2026-07-25 (2) — auditoria dos guias legados e plano refinado da Fase 3.**

Os três insumos subiram e foram lidos. A diretriz do autor fechou a questão de fundo: **guia legado não é estrutura do projeto** — estuda-se, o conteúdo vai para os `meta/` e para os scripts, e o arquivo sai (DEC-025). Dois dos três saíram nesta sessão.

- **`GOT_Build.md` — nada a extrair.** A spec0012 suspeitou que a leitura de 2026-07-22 tivesse sido rasa e recomendou re-extrair. **A suspeita era falsa:** os sete prompts foram comparados um a um com os do `TOhno` e são os mesmos, só que sem as respostas do assistente. É subconjunto estrito de um arquivo já extraído por inteiro. A verificação custou minutos e dispensou uma sessão.
- **`GUIA_COMPLETO_v4.md` — superado inteiro.** É a rodada v8; o outro é a v10. Suas 6 correções foram consertadas pelas 4 do mais novo, sua Fase 2 já está no código, e sua Fase 3 é esqueleto onde o outro tem implementação. **Codar a partir dele teria sido regressão dupla.** Sobreviveu uma única coisa, e não é código: a localização das larguras de coluna, agora no `CONTEXT.md`.
- **`GUIA_CORRECOES_FASE3.md` — fica mais uma sessão.** É o mais recente e tem as ~470 linhas da Fase 3.

**A auditoria do código da Fase 3 achou sete defeitos** (DEC-026). Os dois graves não quebram nada visivelmente — produzem imagem plausível e errada, que é a pior falha num recurso feito para ser postado em público:
- **D1** — o amuleto é lido do `GEAR` cru, então as propriedades de classe de um Magistral com `classBinding` **somem da imagem** enquanto continuam na tela.
- **D2** — altura fixa, e calibrada ao contrário: o modo **Detalhado**, que desenha todas as descrições, recebe 560 px contra os 820 do Estatístico. O corte é o caso comum, não o extremo.

Os outros cinco: ícone de classe invisível porque o canvas não herda filtro CSS (virou armadilha 15), ausência de renderização em 2x, `toDataURL` no lugar de `toBlob`, rodapé em posição absoluta, e um diagnóstico de CORS que está errado de duas maneiras. A `F3` do `ROADMAP.md` foi reescrita com o plano corrigido, uma lista de conferência visual, e **a altura dinâmica trazida da F4 para cá**.

**Três perguntas antigas encerradas** (DEC-024), com as respostas do autor: os 🎲 granulares e o seletor "Só alteradas" foram tirados **porque davam problema**, e a simplificação agradou — não são regressão. O modo Estatístico fica **adiado de propósito**: a informação que decide chega quando a Fase 3 entregar a versão em imagem, e aí dá para comparar os dois formatos lado a lado.

Sem mudança de código nesta sessão. `meta/legacy/` fica com o `GUIA_CORRECOES_FASE3.md` e o `README.md`.

**Próximo passo: Fase 3.** O rascunho já está no mount; nada a mexer no `.flatdropignore`.

---

**2026-07-25 (3) — Fase 3 entregue. `meta/legacy/` encerrada.**

`generateBuildImage` implementada a partir do plano auditado, e não do guia. Os sete defeitos catalogados na DEC-026 foram corrigidos, e **um oitavo apareceu durante a escrita** — o mais interessante do lote, porque não estava no código novo.

**A arquitetura foi validada antes de virar código.** O layout foi simulado com build cheia e descrições longas: as duas passadas devolvem altura idêntica nos três modos, a passada de medição não pinta nada, e o D2 se mostrou pior do que a auditoria supunha. Com cinco slots preenchidos, o modo **Detalhado** precisa de cerca de **1340 px** contra os **560 fixos** do guia — cortaria quase 60% do conteúdo. A build vazia precisa de ~170 px contra os mesmos 560, ou seja quase 400 px de faixa morta. O corte era a regra, não a exceção.

**FIX-010 — o oitavo defeito, e ele estava na Fase 2.** Ao comparar o código do guia com o `generateBuildText`, os dois liam a recarga das Armas Fantasma de chaves diferentes. `logic.js` decidiu a favor do guia: as chaves são `stats.gw1` / `stats.gw2`, e o `generateBuildText` lia `gw1Cooldown` / `gw2Cooldown` — que não existem. **A recarga nunca apareceu em nenhum texto exportado.** Puxando o fio, o bloco do Supremo tinha o mesmo problema: lia `ult.hits` e `ult.dPT`, que também não existem, então saía só nome e custo. A Caçadora era a única classe completa, por acaso — `ult.targets` existe.

Terceira vez que uma chave errada some com informação em silêncio aqui (FIX-005 foi a primeira). O padrão é sempre o mesmo: **a exportação não tem quem reclame**, porque nada quebra — o texto sai bonito e incompleto.

**`meta/legacy/` encerrada.** O `GUIA_CORRECOES_FASE3.md` era o último arquivo e cumpriu o papel de rascunho: a auditoria dele rendeu sete defeitos catalogados, o oitavo veio da comparação com o código, e o que estava certo foi aproveitado. Pela DEC-025, sai. A pasta e seu `README.md` saem junto — o que aconteceu ali está na DEC-011, na DEC-012, na DEC-025 e na seção 9 do `HISTORY.md`, e o corpo dos arquivos segue no Git.

**Próximo passo — e agora há uma escolha real.** A F4 (polimento e mobile) é a fase seguinte no `ROADMAP.md`. Mas há uma decisão marcada para agora: com a imagem funcionando, dá para comparar os dois formatos do modo Estatístico lado a lado e decidir o destino dele (DEC-024). Vale fazer isso antes de abrir a F4 — é a informação que estava faltando, e ela chegou.

---

**2026-07-25 / 26 — conferência de uso da Fase 3: quatro correções, e um diagnóstico refeito.**

O autor gerou as três imagens e os três textos e relatou o que viu. **O FIX-010 está confirmado em uso**: a recarga das Armas Fantasma aparece (`[90s]`) e o Supremo sai com o resumo por classe (`Alvos: 5 · Custo: 3★`).

Quatro defeitos, todos com causa raiz:

- **FIX-011 — o retângulo no modal.** Era uma barra de rolagem horizontal, e a causa não estava no `Tooltip`: o modal se centralizava com `transform`, e **um ancestral com `transform` vira o bloco-contenedor dos filhos `position: fixed`**. Corrigido com flexbox — o que de quebra conserta o desalinhamento do tooltip, que era o segundo sintoma da mesma causa. Virou a armadilha 17.
- **FIX-012 — ícones de equipamento invisíveis. Diagnosticado errado na primeira tentativa.** A `spec0015` supôs SVG sem dimensão intrínseca; o portão de diagnóstico da própria spec derrubou a hipótese e a execução parou sem aplicar nada. A causa real era a armadilha 15 — o canvas não herda filtro CSS —, e o que fazia o sintoma variar de slot para slot era a cor nativa de cada arquivo: gear é preto e some no tema escuro, Arma Fantasma é branco e some no claro. Corrigido derivando o filtro da **extensão** do arquivo, não de um parâmetro por chamada.
- **FIX-013 — rótulos sobrescritos.** Aritmética de linha de base: o ícone é desenhado 14 px acima da base e o avanço depois do rótulo era de 12.
- **Quebra de nome no 2-col.** O comentário do código afirmava que `minmax(140px)` evitava a quebra; o pior nome do jogo (*Armas Fantasma Melhoradas*, 25 caracteres) precisa de ~190 px.

**A lição da sessão é de método, não de código.** A resposta do FIX-012 estava no `CONTEXT.md` deste projeto, escrita três specs antes, e o diagnóstico não a releu. O que evitou o estrago foi o portão — *diagnostique, e pare se contradisser* —, que existe na spec justamente para hipótese que não pôde ser observada. Virou regra: causa por hipótese vem com teste e com instrução de parada.

**Decisão do autor registrada:** o **modo Estatístico fica**. A dúvida da DEC-024 vinha dos defeitos que insistiam nele, não do recurso — e os defeitos acabaram.

**Em aberto:** o refinamento de layout da imagem. O diagnóstico é que a imagem **não preenche o espaço** — no modo Build a coluna esquerda termina com metade da altura da direita — e que falta a "caixas e formatação" do pedido original. A direção foi apresentada ao autor com duas opções e aguarda escolha; ver o item no `IDEAS.md`.

---

**2026-07-26 — imagem redesenhada em bandas (DEC-027).**

O autor escolheu as bandas em vez das três colunas do pedido original, com a observação de que o pedido de refinamento existia justamente para não ser seguido cegamente.

O layout de duas colunas tinha um defeito estrutural, não de ajuste: no modo Build a esquerda tem ~7 linhas e a direita ~30, então a metade inferior esquerda ficava vazia **por construção**, e nenhuma proporção resolveria, porque a razão entre os lados muda a cada build. Agora são faixas de largura total, cada uma com sua grade: quatro colunas para as vantagens, duas para os equipamentos, estatísticas ao pé.

Três ganhos além da distribuição:
- **Cartões com borda**, a "caixas e formatação" que o pedido descrevia e a primeira versão não entregou. Magistral com borda dourada.
- **Sinais vitais no cabeçalho** — HP, Determinação e o contador de Magistrais, que não estavam na imagem em modo nenhum e são a primeira coisa que a interface mostra.
- **Cartão descrito como dados.** Uma lista de blocos renderizada por um caminho só; os três modos passam a ser uma questão de quais blocos entram, em vez de três trechos de desenho parecidos.

Validado por simulação antes de virar spec, com o método da `spec0014`: altura idêntica nas duas passadas nos três modos e em três preenchimentos. A altura passou a acompanhar o **conteúdo** em vez do modo — build vazia sai com 244 px onde antes se reservava o mesmo de uma cheia.

**Próximo passo: F4 — polimento e mobile.** A F3 está fechada, e com ela a última pendência de desenho da exportação.

---

**2026-07-26 (2) — cabeçalho da imagem e tipografia (DEC-028).**

Quatro pedidos do autor sobre a imagem: letras maiores, mais nitidez, ícones maiores, e um cabeçalho que use o espaço.

- **Sinais vitais de verdade.** Barra de HP e círculos de Determinação, como na topbar da ferramenta — mas em **cor uniforme**. A distinção base/bônus da interface responde "foi isto que você acabou de mudar"; num print não há antes-e-depois e ela vira pergunta sem resposta. Virou a armadilha 19: a imagem não é espelho da interface.
- **O Supremo saiu da borda.** Foi para perto do centro e ganhou a metade direita: nome, linha de números com os bônus entre parênteses, e a **modificação textual** — a nota da Fúria a 300%, a variante ativa do Sopro do Ronin, ou, na falta das duas, **a descrição base do Supremo, que existe em `data.js` e nunca tinha sido exibida em lugar nenhum**, nem na imagem nem no texto.
- **Tipografia num lugar só.** Os dezenove tamanhos espalhados pelo desenho viraram `IMG_FS`. `IMG_SCALE` subiu para 3 e `IMG_W` para 1000. Virou a armadilha 20.
- **Um conserto de passagem:** no Ronin, a variante do Sopro sumia do texto exportado quando `activeBreath` não batia com nenhuma opção, em vez de cair na base.

**Pronto e desligado:** o renderizador do comando de ativação do Supremo. Desenha teclas com os glifos que o `data.js` já usa como texto, sem imagem nova, e lê `cls.ult.cmd`. **O campo não existe** — o comando não está registrado no projeto e inventá-lo seria dado não conferido. Uma linha em `data.js` liga a coisa toda.

**Também nesta sessão:** o `meta/specs/260725-spec0015-correcoes-modal-e-imagem.md` estava *untracked* desde a `spec0016` e entrou no commit. Spec é artefato versionado, e aquela ficou de fora por acidente — a `spec0015` é justamente a que registra um diagnóstico errado, e é o tipo de coisa que não deve sumir.

Simulado antes de virar spec: duas passadas com altura idêntica nos três modos, e as seis combinações de Supremo (Samurai comum e a 300%, Caçadora, Assassino com Ofuscado, Ronin com e sem variante) conferidas uma a uma.

---

**2026-07-26 (3) — a estrela significava duas coisas (FIX-014).**

O autor viu no print que o custo do Supremo saía como `3★`, e ★ já marca Magistral em toda a ferramenta. A verificação mostrou que o problema é de vocabulário, não de um lugar: **a estrela era a unidade da estatística `maxResolve`** (`unit: '★'` em `getStatGroups`, repetida por `formatStatValue`), e daí se espalhou para os três pontos que escrevem o custo do Supremo.

O efeito mais claro estava na própria tabela de estatísticas: *Determinação Máxima* `★★★★` logo abaixo de *Slots Magistrais*, com a mesma estrela contando duas grandezas diferentes.

A Determinação passou a usar **`●`** — que é o que a topbar sempre desenhou, só que como desenho, nunca como dado. A estrela ficou exclusiva de Magistral. Cinco pontos alterados; as seis ocorrências que significam Magistral foram listadas na spec para conferência no `git diff`.

**Por que passou tanto tempo:** as duas leituras quase nunca apareciam juntas. Foi o cabeçalho novo da imagem (DEC-028) que pôs `Custo 3★` a três centímetros de `★☆☆`. Virou a armadilha 21.

**De passagem**, os dois ajustes que o autor pediu no cabeçalho da imagem: o contador de Magistrais ganhou o rótulo **MAGISTRAIS** e um afastamento **medido** do número de HP — o espaço fixo anterior não sabia se o número tinha dois ou três dígitos.

**Próximo passo:** duas frentes em aberto, à escolha do autor — fechar as pendências acumuladas (o `cmd` dos quatro Supremos, o destino de `getAvailableProps`/`getAvailablePerks`, a duplicação de `selectTech`/`selectAbility`, as cópias soltas de `GUIA_COMPLETO*.md`), ou decidir a simplificação dos botões de exportação, cuja proposta foi apresentada ao autor.

---

**2026-07-27 — exportação reconstruída, custo em pips, comando dos Supremos (DEC-029).**

- **O custo virou `●●●`.** O autor corrigiu a `spec0019`: trocar a estrela pelo círculo e manter o número (`3 ●`) resolvia a colisão e perdia a oportunidade. A topbar já mostra a Determinação **disponível** como pips, então `●●●` embaixo de `●●●●●` diz "gasta três dos cinco" sem ler número nenhum.
- **`cmd: "L1+R1"` nos quatro Supremos**, conferido no jogo. O renderizador de teclas estava pronto e desligado desde a `spec0018`; agora liga. As quatro classes usam o mesmo comando e ainda assim ele é escrito quatro vezes — DEC-006 em vigor.
- **O painel de exportação separou nível de formato.** Eram dois triplos independentes para um conceito que é um só (DEC-022). Agora: um controle segmentado de três níveis, escolhido uma vez, e dois botões de Gerar.

**A pesquisa mudou o desenho, e vale registrar como.** O autor pediu que as referências de UX fossem consultadas em vez de eu decidir por instinto, e três coisas vieram de lá: *switch* está descartado (é para dois estados, não três); controle segmentado é o padrão para 2–5 opções mutuamente exclusivas em espaço apertado; e — o ponto que quase invalidou tudo — **a seleção de um segmentado precisa ter efeito imediato**, e a literatura desaconselha usá-lo para configurar uma ação futura, que é exatamente o nosso caso.

A saída foi dar-lhe efeito imediato: uma **linha de descrição que muda na hora**, e que também reage ao cursor. Ela substitui os balões de ajuda dos seis botões antigos — um mecanismo no lugar de dois — e as três descrições falam só do **conteúdo**, nunca do formato, porque mencionar imagem ou texto recriaria em palavras a confusão que o desenho desfaz. Altura fixa, senão a topbar tremeria a cada passada do cursor (armadilha 23).

**Recusado de propósito:** o botão de Código. Base64, link direto, link curto e QR Code são um terceiro formato com decisões próprias, e o autor preferiu tratá-los juntos numa fase futura. O interruptor do Base64 fica nas Configurações.

**Corrigido de casa:** a `spec0019` inseriu uma entrada *Determinação* no `GLOSSARY.md` sem verificar que já havia outra três linhas abaixo. O executor seguiu a âncora e reportou; as duas foram consolidadas.

**Próximo passo:** a limpeza acordada com o autor — o destino de `getAvailableProps`/`getAvailablePerks` (armadilha 14, sem consumidor), a duplicação de `selectTech`/`selectAbility` e a do formatador de stats entre `logic.js` e o `StatsPanel`, e as cópias soltas de `GUIA_COMPLETO*.md` fora do repositório.

---

### 2026-07-27 — Segundo template-update do KCM (v1.87.0), sem tocar no produto

Sessão de infraestrutura. O pacote de dezoito arquivos genéricos foi comparado item a item com os vivos; nada foi sobrescrito por template vazio.

**Adotado:** a renomeação `spec` → **WO** com `meta/specs/` liberada para specs de feature (DEC-030); a disciplina de **análise antes do compromisso**; o **bloco de fecho de turno**; o endurecimento da revisão de mount e da exposição de premissas; as quatro cláusulas novas de refino das Instruções; o relatório de trabalho obrigatório no `/apply-wo`; e a forma `meta/workorders/*` no `.flatdropignore`, que devolve o funcionamento do `!`.

**Recusado, e agora registrado para não voltar à pauta:** as seis colisões recorrentes entre o template genérico e a prática deste projeto — IDs `snake_case` PT-BR, commits sem acento, `.gitignore` de stack, `settings.json` com os `npm run`, as skills na versão longa e a regra bilíngue. Estão nomeadas na DEC-008 sob «colisões já julgadas — não reabrir». Era a segunda vez que a mesma discussão se abria.

**Fechadas três pendências de registro** que vinham do handoff: o aviso do `taskkill`, a regra «procure antes de inserir» e o item de backlog do formatador de stats duplicado.

**Higiene levantada e ainda não feita:** o `DECISIONS.md` passou de 1.000 linhas (o limiar do CEREBRO é ~700) e o `STATUS.md` tem cerca de três quartos do corpo sob «Última Sessão», quando o arquivo deveria ser rolante. Curadoria de arquivo inteiro é trabalho do chat, não do Code.

**Próximo passo:** a limpeza acordada com o autor, começando pela decisão do item `getAvailableProps`/`getAvailablePerks` — que é o primeiro candidato natural a uma **análise** no formato novo.

---

### 2026-07-29 — Kit v1.90 e a primeira das pendências de limpeza fechada

**Infraestrutura (DEC-031).** Terceiro template-update comparado. Adotadas cinco disciplinas no CEREBRO, das quais duas se aplicam ao próprio assistente: os quatro modos de falha da releitura de mount, e a regra de que a linha «Estado» do fecho de turno só carrega dado lido naquele turno — «não verificado nesta rodada» passa a ser resposta legítima. O `.flatdropignore` foi reorganizado (regra dentro do bloco, explicação acima, nada depois do `# <<<`) e o `.claude/settings.local.json` saiu do Git e do mount.

**Código (DEC-032).** `getAvailableProps` e `getAvailablePerks` passaram a receber o item resolvido; os dois filtros inline do `App.jsx` viraram chamadas. A armadilha 14 deixou de ser advertência e virou impossibilidade. A decisão foi tomada na conversa, sem análise escrita — corretamente: o CEREBRO diz que mudança pequena não pede cerimônia, e a medição que a decidiu (os dois chamadores já tinham o item efetivo em mãos) coube em dois parágrafos.

**Backlog restante da mesma família:** `selectTech`/`selectAbility` reimplementados inline e o formatador de estatísticas duplicado entre `logic.js` e o `StatsPanel`. Devem ser resolvidos juntos.

**Higiene ainda não feita, agora com um ano de atraso próprio:** o `DECISIONS.md` passou de 1.100 linhas e este `STATUS.md` segue com a maior parte do corpo sob entradas de sessão antigas. Continua sendo curadoria de arquivo inteiro, e continua sendo trabalho do chat.

**Próximo passo:** fechar as duas duplicações restantes do backlog, ou abrir a F4.

---

### 2026-11-14 — Kit v1.138.0, Fatia 1 (wo0028), sem tocar no produto

`settings.json` ganhou `Write` e `additionalDirectories: ["../"]`; `apply-wo` e `wrap` foram fundidas com as do pacote (linha «Mostre o git diff» revogada saiu da `wrap`); `sondar` e `meta/workorders/_TEMPLATE.md` foram criados. Commit `1e8d716`, build dispensado.

**Pendente:** Fatia 2 (varredura de cadencia, 42 pontos em 8 arquivos, uma WO por arquivo), Fatia 3 (merge do `meta/CEREBRO.md`, ainda com carimbo v1.73.0). `settings.json` novo pode so valer apos reabrir a sessao do Code.

---

### 2026-11-14 — Kit v1.138.0, Fatia 2 (wo0029), sem tocar no produto

Fecha o «Pendente: Fatia 2» da entrada acima. As duas linhas revogadas saíram do `meta/CEREBRO.md` (entrega «arquivo completo para baixar» e «commit pronto ao final») e a cadência `sessão` virou `turno`/`conversa`/`log do dia` em `CEREBRO`, `LOG-TEMPLATE`, `CONTEXT`, `GLOSSARY`, `CLAUDE.md`, `.flatdropignore`, `.gitignore` e duas diretivas do `STATUS`. DEC-034 registrada. Commit `994d070`, build dispensado (só `meta/` e config).

**Atenção para quem conferir a WO:** o passo 3 dela esperava 0 em `grep -c "costurar à mão..." meta/CEREBRO.md`, mas dá 1 — a frase está no texto novo da Edição 1a (modo antigo, projeto sem executor). Não é resíduo. `STATUS.md` fechou em 32 «sess», não 31: o baseline real já era 34.

**Pendente:** Fatia 3 (merge do `meta/CEREBRO.md` com os 123 blocos do pacote, ainda com carimbo v1.73.0); âncoras serão escritas contra o texto de agora.

---

# Parte 3 — «Última Sessão», entradas de 2026-11-15 a 2026-11-26 (movidas em 2026-12-01)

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

---

# Parte 4 — «Última Sessão», entradas de 2026-11-26 a 2026-12-03 (movidas em 2026-12-04)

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

---

# Parte 5 — «Última Sessão», entradas de 2026-12-03 a 2026-12-11 (movidas em 2026-12-11)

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

---

# Parte 6 — «Última Sessão», entradas de 2026-12-11 a 2026-12-12 (movidas em 2026-12-12)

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
