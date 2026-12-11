# GLOSSARY.md — Termos do Projeto

> Termos próprios que se repetem entre conversas e que um recém-chegado não entenderia.

---

## Conceitos do jogo (tradução PT-BR usada no projeto)

- **Magistral** — item Legendary; nível máximo de qualidade de equipamento. Em EN: *Legendary*. Marcado por **★** em toda a ferramenta — selo do item, `<select>`, texto exportado, cartão da imagem e o contador `★☆☆`.
- **Determinação** — Resolve; recurso que permite usar a habilidade suprema e algumas habilidades de classe. Representada por **●**: é a unidade da estatística `maxResolve`, o símbolo do custo do Supremo, e os círculos da topbar. Foi ★ até 2026-07-26, quando colidia com Magistral (FIX-014).
- **Técnica Magistral** — vantagem de classe que concede `+1 legSlots`, elevando o limite de itens Magistrais equipáveis. Existe nos tiers I e III das quatro classes. Não tem flag própria: é reconhecida pelo efeito `legSlots` no array `fx`. Ver DEC-013.
- **Vantagem** — Perk; modificador passivo equipado num item ou técnica. Em EN: *Perk*.
- **Arma Fantasma (AF)** — Ghost Weapon; habilidade ativa de combate (kunai, bomba etc.). Em EN: *Ghost Weapon (GW)*.
- **Habilidade Suprema** — Ultimate; habilidade poderosa que consome Determinação. Em EN: *Ultimate*.
- **Habilidade de Classe** — Class Ability; habilidade ativa de cooldown de cada classe. Em EN: *Class Ability*.
- **Longo Alcance** — Ranged; slot de arma à distância (arco, zarabatana, pacote de bombas). Em EN: *Ranged*.
- **CDR** — Cooldown Reduction; redução do tempo de recarga de habilidades ou GWs.
- **Propriedade (Prop)** — atributo numérico de um item (P1 ou P2). Ex: "Dano Corpo a Corpo: +12%".
- **Tier** — nível da árvore de vantagens de classe (I, II, III). Cada tier tem 4 opções, o jogador escolhe 1.
- **Classe primária de uma arma** — a classe "dona" do equipamento. Recebe a munição entre parênteses e não paga perk de desbloqueio. Ver DEC-018 para a tabela canônica.
- **Tier list (S/A/B/C/D)** — ranking de Magistrais feito pela comunidade. **Não é dado do jogo** e não aparece na ferramenta, de propósito. Vive só na planilha. Ver DEC-019.

---

## Conceitos do projeto

- **Build** — configuração completa de um personagem: classe, habilidade, vantagens, 5 equipamentos com props e perks.
- **Slot** — um dos 5 espaços de equipamento: `katana`, `ranged`, `charm`, `gw1`, `gw2`.
- **classBinding** — flag em amuletos magistrais que indica que eles ganham props/perks extras dependendo da classe vinculada. Resolvido em runtime por `resolveCharmClassBinding`.
- **linkedClass** — a classe atualmente vinculada ao slot de amuleto (`slotState.linkedClass`).
- **Modo compacto / expandido** — `gearIconMode`: como o ícone SVG aparece no card de equipamento (`compact` = pequeno ao lado do nome; `full` = grande com nome à direita).
- **Fase 2** — funcionalidade de exportação de texto (`generateBuildText`, botões 📋).
- **Fase 3** — funcionalidade de geração de imagem PNG (`generateBuildImage`, botões 🖼️).

---

## Arquiteturas / módulos

- **T** — objeto mutável de tema. Sempre lido como `T.bg`, `T.text`, etc. Atualizado via `Object.assign(T, THEME_ATUAL)` no render do App.
- **`THEME_DARK` / `THEME_LIGHT`** — objetos imutáveis com as paletas. Nunca modificados; só copiados para `T`.
- **`iconFilter` / `iconFilterDim`** — propriedades de `T` com os filtros CSS corretos para ícones SVG no tema ativo. `iconFilter` = 100% visível; `iconFilterDim` = 45% opacidade.
- **`computeStats(build)`** — função principal de `logic.js` que calcula todas as estatísticas da build. Retorna o objeto `stats`.
- **`generateBuildText({ build, stats, lang, buildName, mode, includeShareCode, shareLink })`** — monta o texto de exportação em um dos três modos (`build`, `detailed`, `stats`). Vive no `App.jsx`. HP e Determinação sempre entram no bloco de estatísticas; o resto só se modificado. O link vem pronto em `shareLink` e só entra com `includeShareCode`. Ver DEC-022 e DEC-045.
- **`generateBuildImage({ build, stats, lang, buildName, mode })`** — contrapartida em imagem dos três modos de exportação. Canvas puro, sem dependência externa (DEC-021), renderizado em 2x. Assíncrona: espera os ícones. Ver DEC-026.
- **`paintBuildImage(ctx, draw, args)`** — o layout da imagem, percorrido **duas vezes**: com `draw = false` mede, com `draw = true` desenha. É o que permite a altura exata. Quem mexer no layout mexe nos dois — é o mesmo código, de propósito.
- **Banda** — faixa de largura total da imagem gerada (cabeçalho, vantagens, equipamentos, estatísticas). Cada uma distribui seus cartões numa grade própria e independe da altura das outras. Ver DEC-027.
- **Bloco de cartão** — unidade de conteúdo dentro de um cartão da imagem: `label`, `head`, `xp`, `bullet` ou `desc`. O cartão é descrito como uma lista de blocos e renderizado por `paintCardBlocks`; os três modos de exportação diferem só nos blocos que entram.
- **`paintBand(pen, mp, opts)`** — desenha uma banda: título, divisor e a grade de cartões. Recebe **dois** pintores: o da passada corrente e um de medição, porque a altura da linha precisa ser conhecida antes de pintar a borda do primeiro cartão.
- **`paintHeader(pen, opts)`** — o cabeçalho da imagem: identidade e sinais vitais à esquerda, Supremo e sua informação à direita. Altura fixa (`IMG_HEADER_H`), então não entra na medição.
- **`ultimateHeaderLines(ult, cls, L)`** — devolve `{ stats, note }` para o cabeçalho: a linha de números e a modificação textual do Supremo. A `note` escolhe por especificidade — nota de modo, variante ativa do Ronin, e por fim a descrição base do Supremo.
- **`IMG_FS`** — mapa com todos os tamanhos de fonte da imagem gerada. Texto novo no canvas tira a medida daqui, nunca de um literal.
- **`cls.ult.cmd`** — campo **opcional** de `data.js` com o comando de ativação do Supremo (ex.: `"L1+R1"`). Quando presente, vira teclas desenhadas no cabeçalho da imagem; quando ausente, nada é desenhado. **Ainda não preenchido** — precisa ser conferido no jogo.
- **`ultimateSummary(ult, L)`** — resumo do Supremo em uma linha, montado por classe. Usado pelo texto **e** pela imagem, para que não divirjam. Ver FIX-010.
- **`layoutMode`** — `'three-col'` ou `'two-col'`. Precisa descer até o `TechRow`: os dois modos têm estilos independentes de propósito. Ver DEC-023.
- **`getStatGroups(stats, classId, lang)`** — agrupa as stats calculadas em seções para exibição. Atenção: `classId` é obrigatório — sem ele, grupos de classe errados são incluídos.
- **`getEffectiveCharm(itemId, linkedClass)`** — retorna o item de amuleto com props/perks de classe já injetados. Nunca ler amuleto magistral com `classBinding` direto do `GEAR`.
- **`CLASS_EXCLUSIVE_CHARM_PROPS` / `_PERKS`** — tabelas de `data.js`, indexadas por `classId`, com o que um amuleto Magistral vinculado ganha da classe. São a fonte de verdade: `resolveCharmClassBinding` lê delas, não deduz por comparação. Ver FIX-008.
- **Perk de desbloqueio** — perk que uma classe não-primária precisa gastar para usar uma arma de outra classe (Versátil no Arco Longo, Desbloqueio do Ronin na Zarabatana). Fica travado no slot Vantagem I com o selo 🔒. Definido em `REQUIRED_PERKS` (`data.js`). Ver DEC-014.
- **Classe primária (de uma arma)** — a classe "dona" do equipamento, que recebe a quantidade de munição entre parênteses. Calculada por `getPrimaryClass(item)`: `item.by[0]`, ou `hunter` para arma de longo alcance sem restrição. Ver DEC-017.

---

## Comandos / artefatos

- **`npm run dev`** — inicia servidor de desenvolvimento Vite em `localhost:5173`
- **`npm run build`** — gera build de produção em `dist/`
- **`npm run deploy`** — **removido em 2026-12-04** (DEC-043). Fazia build e chamava `gh-pages -d dist`, e quebrava no Windows com `ENAMETOOLONG` (DEC-016). Publicar é dar push na `main` (DEC-037).
- **`npm run medir:link`** — a linha de base do projeto (`scripts/medir-link.mjs`, DEC-043): tamanho do código do link `#b=` de N builds aleatórias por classe, com semente fixa, e a ida e volta de cada uma. Ver CONTEXT, «Build e validação».
- **`npm run medir:texto`** — a linha de base do texto exportado (`scripts/medir-texto.mjs`, DEC-046): tamanho do texto do `generateBuildText` de produção contra 2.000 caracteres por mensagem do Discord, e as partes da `splitForMessage`. Ver CONTEXT, «Build e validação».
- **`splitForMessage(text, max)`** — corta um texto em partes de até `max` caracteres (padrão `MESSAGE_MAX`, 2.000), na última quebra de linha que cabe. Vive no `logic.js`; alimenta o botão «Parte N/M» do `ExportPanel` (DEC-046).
- **`GUIA_CORRECOES_FASE3.md`** — arquivo de guia com 4 correções pendentes + código completo da Fase 3
- **`GUIA_COMPLETO_v4.md`** — guia da rodada v8, **removido do repositório em 2026-07-25** (DEC-025) por estar superado inteiro pelo `GUIA_CORRECOES_FASE3.md`. Recuperável pelo histórico do Git. As duas cópias soltas fora do repositório continuam no backlog para apagar.
- **WO (work order)** — arquivo em `meta/workorders/` com o texto exato de uma alteração e a âncora onde ela entra. Diz **como aplicar** (forma «edições», com âncora) ou **o que conferir** (forma «conferência», método C, DEC-044: o chat já gravou tudo e o Code confere e publica). Nome: `AAMMDD-woNNNN-desc.md`. É artefato versionado; não se apaga depois de aplicada. Até a `wo0020` estes arquivos se chamavam **spec** e viviam em `meta/specs/`; os nomes antigos foram preservados de propósito (DEC-030).
- **spec de feature** — arquivo em `meta/specs/`, um por feature, no formato de `meta/SPEC.md`: o problema, os critérios de aceite verificáveis, as decisões de desenho e o fora-de-escopo. Diz **o quê** construir e quando está pronto — não como aplicar, que é papel da WO.
- **análise** — arquivo em `meta/analises/AAMMDD-ANALISE-<tema>.md` que precede o compromisso numa mudança não-trivial: problema, o que foi medido, opções (inclusive as descartadas, com o motivo), recomendação única, riscos e ponto de decisão. Não decide nem abre trabalho sozinha; para no ponto de decisão. Funil: análise → WO → DECISIONS.
- **`/apply-wo`** — comando do Claude Code que aplica uma WO: na forma «conferência», confere o inventário, roda o build e publica; na forma «edições», âncora exata ou PARA e reporta.
- **`/wrap`** — comando do Claude Code que fecha a tarefa: confere o relatório anterior contra o git, build quando houve código, commit e push. No método C (DEC-044) não escreve STATUS, DECISIONS nem log: o achado vai no relatório, para o chat registrar.
- **método C** — o modo de trabalho deste projeto desde 2026-12-04 (DEC-044): o chat grava na pasta tudo o que entra no commit e entrega um bloco de git; a WO só vem quando se paga, na forma «conferência». O como está no `GUIA-DO-KIT.md`, «Método C».
- **`/sondar`** — comando do Claude Code que faz uma passada exploratória e devolve **candidatos a checagem, nunca veredito**: não conclui, não escreve no material, e todo achado vem com o comando que o reproduz. O relatório traz uma seção «o que olhei e NÃO achei nada», que é o que deixa a passada seguinte pular aquilo. Instalado pela `wo0028`.
- **`.flatdropignore`** — lista do que NÃO sobe ao Projeto do Claude no achatamento (continua tudo no Git).
- **KCM** — Kit de Contexto Universal, o gerador dos documentos de `meta/`. Um **template-update** do KCM traz arquivos genéricos do nicho, propositalmente vazios do específico desta obra.
- **CEREBRO.md** — documento que define COMO o assistente age (≠ CONTEXT.md, que define O QUE o projeto é).

---

## Identificadores

- **`gw1` / `gw2`** — tipos de item para Arma Fantasma I e II no `GEAR` de `data.js`
- **`three-col` / `two-col`** — valores de `layoutMode` state no App
- **`compact` / `full`** — valores de `gearIconMode` state no App
- **`build` / `detailed` / `stats`** — modos do `ExportPanel` (texto e imagem)
- **`ULTIMATE_ICON_SIZE`** — constante configurável no App.jsx para o tamanho do ícone supremo no topo da col de stats
- **`HP_BAR_WIDTH` / `HP_BAR_HEIGHT` / `DET_CIRCLE_SIZE`** — constantes configuráveis independentes no `HpResolveBar`
