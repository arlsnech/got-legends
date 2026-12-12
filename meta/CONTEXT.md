# CONTEXT.md — GoT Legends Build Planner

> Arquivo **estável**. O assistente lê no início de cada turno para se ambientar.
> Muda só em alteração estrutural (stack, arquitetura, escopo, nova armadilha descoberta).

---

## Visão Geral

Planejador de builds para **Ghost of Tsushima: Legends** — modo cooperativo do jogo. Permite montar e calcular builds completas para as 4 classes do jogo (Samurai, Caçadora/Hunter, Ronin, Assassino/Assassin), escolhendo habilidade de classe, 3 camadas de vantagens, e 5 slots de equipamento (Katana, Longo Alcance, Amuleto, Arma Fantasma I/II), com cálculo de estatísticas em tempo real, exportação de texto formatado e geração de imagem PNG. Suporte bilíngue PT-BR/EN nativo.

**Usuário-alvo:** jogadores de GoT: Legends brasileiros que querem planejar e compartilhar builds.  
**Problema que resolve:** não existe ferramenta em PT-BR completa para o jogo.  
**O que é sucesso:** usuário consegue montar, calcular, salvar e compartilhar qualquer build sem sair da página.

---

## Stack Tecnológica

- **Linguagem:** JavaScript (JSX), sem TypeScript
- **Framework:** React 18.3
- **Build tool:** Vite 5.4
- **CSS:** Tailwind CSS (usado minimamente; estilização via inline styles com objeto `T`)
- **Persistência:** `localStorage` (key `gotlegends_v1_builds`)
- **Deploy:** Netlify (primário), Vercel e Cloudflare Pages publicam a `main` sozinhos a cada push, servindo na raiz. GitHub Pages (`/got-legends/`, o link do README) é publicado pelo workflow `.github/workflows/deploy-gh-pages.yml`, que monta com `VITE_BASE_URL=/got-legends/` e empurra o `dist/` para a branch `gh-pages` (DEC-037). Não há comando de publicação: o push na `main` publica, e o `npm run deploy` saiu em 2026-12-04 (DEC-043).
- **Sem backend, sem banco, sem autenticação**

---

## Build e validação (a rede deste projeto)

> *(Veio do CEREBRO, «Build e validação deste projeto», em 2026-11-23 — DEC-039: o kit v1.155.0 declara a rede no CONTEXT, e o CEREBRO guarda só a regra geral, «A rede deste projeto».)*

- **Rede automática:** **não há suíte de testes.** A rede é o `npm run build` (Vite), que roda antes de commitar qualquer mudança de código. Mudança só em `meta/` não precisa de build: a rede é o `git diff`.
- **Linha de base:** `npm run medir:link` (`scripts/medir-link.mjs`, DEC-043). Mede o código do link `#b=` de 200 builds aleatórias por classe, com semente fixa — a mesma semente dá os mesmos números —, e confere a ida e volta de cada uma: mesma build, mesmo nome, nada esvaziado nem ajustado. Sai 0 com tudo igual, 1 se uma ida e volta falhou, 2 com argumento inválido ou Node sem `CompressionStream('deflate-raw')`. Rode ao mexer na serialização, no `deserializeBuild`/`dropUnknownIds` ou no `data.js`, e compare a tabela com a da rodada anterior. Ao lado dele, `npm run medir:texto` (`scripts/medir-texto.mjs`, DEC-046): o texto exportado pelo `generateBuildText` de produção — empacotado com o esbuild do Vite, sem mudar o `App.jsx` — nos três níveis, PT e EN, com e sem link, contra 2.000 caracteres por mensagem; sai 1 se alguma parte da `splitForMessage` passa do teto ou se um caso montado dela falha. Rode ao mexer no `generateBuildText`, nas descrições do `data.js` ou na `splitForMessage`. As provas de vida pontuais de `src/logic.js` pelo Node (`wo0036`, `wo0038`) continuam escritas dentro da WO.
- **Na tela, pelo dono:** como não há suíte, toda mudança de código sai com a lista do que abrir e olhar — caso feliz, borda, regressão provável —, em forma de roteiro entregue pelo chat no MESMO turno da WO (princípio 18 do CEREBRO).
- **O que o ambiente do chat não roda:** a interface (React no navegador). O chat roda o build e as linhas de base (`medir:link`, `medir:texto`) numa cópia do HEAD com os arquivos dele por cima, na VM Linux dele, antes de entregar (método C, DEC-044); a conferência visual é sempre do dono. O Code também não sobe servidor de preview (encerrar por nome mata todo processo Node).
- **Comandos:**
  - `npm run dev` — servidor Vite em `localhost:5173`.
  - `npm run build` — build de produção em `dist/`.
  - `npm run preview` — serve o `dist/` gerado, para conferir o build.
  - `npm run medir:link` e `npm run medir:texto` — as linhas de base acima. Aceitam `-- --n 500 --semente 7 --nome "Outra Build"`.
  - Não há `npm run deploy`: quebrava no Windows (DEC-016) e saiu em 2026-12-04 (DEC-043); publicar é dar push na `main` (DEC-037).

---

## Estrutura do Projeto

```
projeto/
├── src/
│   ├── App.jsx       — UI completa. Todos os componentes em um arquivo só (4.339 linhas em 2026-11-27; `wc -l` dá o atual).
│   ├── data.js       — Banco de dados do jogo. Classes, gear, perks, props.
│   ├── logic.js      — Motor de cálculo e estado. computeStats, serialização, labels.
│   ├── icons.js      — Mapeamento item_id → URL de ícone. Separado do App para fácil manutenção.
│   ├── index.css     — Apenas @tailwind directives + reset mínimo.
│   └── main.jsx      — Entrypoint React (ReactDOM.createRoot).
├── public/
│   └── icons/
│       ├── class/         — SVGs das 4 classes (class_samurai.svg etc.)
│       ├── gear/          — SVGs de katanas, arcos, amuletos, GWs
│       ├── ghost_weapons/ — SVGs de armas fantasma (gw_kunai.svg etc.)
│       ├── techniques/    — PNGs das técnicas e habilidades (*-selected.png)
│       └── logo/          — Logo do jogo (tsushima_logo.png)
├── meta/             — documentos de contexto (CEREBRO, CONTEXT, STATUS, DECISIONS,
│   │                   CHANGELOG, IDEAS, ROADMAP, GLOSSARY, HISTORY, LOG-TEMPLATE)
│   ├── workorders/   — WOs: o texto exato de cada edição + âncora, aplicadas via /apply-wo
│   ├── specs/        — specs de feature: o quê construir e os critérios de aceite (molde: SPEC.md)
│   └── analises/     — a análise que precede mudança não-trivial (nasce no primeiro uso)
├── logs/             — log do dia (AAAA-MM-DD.md)
├── scripts/          — instrumentos de medição: medir-link.mjs (DEC-043) e medir-texto.mjs (DEC-046)
├── .claude/          — settings.json + skills /apply-wo, /wrap e /sondar
├── CLAUDE.md         — guia raiz lido pelo Claude Code em todo turno
├── package.json      — React 18 + Vite 5 + Tailwind
├── vite.config.js    — base controlado por VITE_BASE_URL
├── netlify.toml      — redirect SPA
└── vercel.json       — rewrite SPA
```

---

## Convenções de Código

- **Nomes:** variáveis e funções em camelCase; IDs de itens em snake_case (espelho de `data.js`).
- **Comentários:** PT-BR. Blocos de seção com `// ─── Nome ───`.
- **Estilo:** sem linter ativo — manter consistência com o código existente.
- **Commits:** Conventional Commits — `tipo(escopo): descricao` (`feat`, `fix`, `docs`, `refactor`, `chore`) — com a mensagem **SEM acento**, porque o CMD do Windows os corrompe. Ex.: `feat(export): adiciona geracao de imagem`. Ver DEC-010.
- **Idioma do produto:** PT-BR default com toggle para EN. Todo texto de UI existe em ambos.

---

## Como o sistema de tema funciona (CRÍTICO)

`T` é um objeto **mutável** no topo do módulo (`const T = { ...THEME_DARK }`). No início de cada render do `App`, **antes de qualquer hook**, acontece:

```js
Object.assign(T, theme === 'dark' ? THEME_DARK : THEME_LIGHT)
```

Isso garante que todos os componentes filhos — que leem `T.bg`, `T.text`, etc. diretamente — recebam sempre os valores corretos do tema ativo. Como o React é single-thread e a atualização é síncrona, o pattern funciona sem Context nem prop-drilling.

**Consequência:** nunca declare `const T = { ... }` dentro de um componente filho — leia sempre o `T` do módulo.

---

## Como o cálculo de stats funciona (CRÍTICO)

```
build (estado imutável) → computeStats(build) → stats object
```

- `build` contém: `classId`, `abilityId`, `ronin_breath`, `techs: {I, II, III}`, `gear: {katana, ranged, charm, gw1, gw2}`.
- Cada slot de gear tem: `itemId`, `p1: {propId, value}`, `p2: {propId, value}`, `perk1`, `perk2`.
- `computeStats` lê `CLASSES` e `GEAR` de `data.js` e acumula modificadores, retornando um objeto `stats` com todos os valores calculados.
- `stats` é recalculado a cada render via `useMemo(() => computeStats(build), [build])`.
- Para amuletos magistrais: `resolveCharmClassBinding(item, linkedClass)` injeta props/perks exclusivos da classe vinculada antes do cálculo.

---

## Como as ícones funcionam (CRÍTICO)

Dois tipos de ícones com lógica diferente:

| Tipo | Formato | Filtro CSS | Origem |
|---|---|---|---|
| Classe (header) | SVG branco | `T.iconFilter` (inverte por tema) | `CLASS_ICON[classId]` |
| Gear / GW | SVG branco | `T.iconFilter` | `getGearIconUrl(item)` via `GEAR_ICON` |
| Técnicas / Habilidades | PNG colorido (ouro/preto) | **Nenhum** — cores originais | `getTechIconUrl(techId, classId)` via `TECH_ICON` |
| Logo (BookmarkTab) | PNG | `T.iconFilter` | `LOGO_URL` |

Ícones PNG de técnicas **não recebem filtro** — preservam as cores douradas originais do jogo. Errar esse ponto transforma os ícones em retângulos brancos ou pretos sólidos.

---

## Arquitetura — pontos-chave

- **Single-file components** — todo o JSX em `App.jsx`; separação só para dados (data.js), lógica (logic.js) e ícones (icons.js). Ver DEC-001.
- **T mutável para temas** — sem Context, sem prop drilling. Ver DEC-002.
- **PNG para técnicas, SVG para gear** — decisão de qualidade visual. Ver DEC-003.
- **Canvas API sem dependências** — geração de imagem pura. Ver DEC-004.
- **data.js 100% explícito** — magistrais têm props/perks escritos diretamente, sem herança. Ver DEC-006.

---

## Armadilhas Conhecidas (o que NÃO fazer)

1. **Não envolver `<select>` com `<Tooltip>`** — o span `inline-block` do Tooltip quebra o `width: 100%` do select, fazendo-o encolher para o tamanho do texto. Use a descrição abaixo do select ou o prop `wrapperStyle` do Tooltip. Ver FIX-002.

2. **Não chamar `getStatGroups(stats, lang)`** — a assinatura correta é `getStatGroups(stats, classId, lang)`. Sem `classId`, grupos de classe incorretos são incluídos e alguns stats retornam `undefined`. Ver FIX-004.

3. **Não aplicar filtro CSS em ícones PNG de técnicas** — eles já têm suas cores. `filter: brightness(0) invert(1)` os transforma em círculos brancos sólidos.

4. **Não declarar `const T = {...}` dentro de componentes filhos** — `T` é o objeto global mutável. Filhos devem ler `T.xxx` diretamente.

5. **`TechRow` dentro de `<Tooltip>` sem `wrapperStyle: {display: block}`** — o span inline-block faz botões de técnica fluírem lado a lado. Ver FIX-003.

6. **`stat.formatted` não existe** — o objeto retornado por `getStatGroups` tem `value` e `unit`, mas não `formatted`. Formatar manualmente com a função `fmtStatTxt`.

7. **Amuletos magistrais com `classBinding: true`** — as props e perks de classe são injetados em runtime por `resolveCharmClassBinding`. Nunca leia as props do item direto do `GEAR` — sempre use `getEffectiveCharm(itemId, linkedClass)`. O texto exportado caiu nela até 2026-12-10 (C1, DEC-045): a propriedade exclusiva sumia do texto e aparecia na imagem.

8. **Técnica Magistral não tem flag própria** — é identificada por `tech.fx.some(fx => fx.s === 'legSlots')`. A soma das técnicas selecionadas mora em `countLegBonus`, que o `checkLegendaryLimit` e o `randomBuild` usam; o `changeClass` procura a técnica equivalente por tier, e o `canChangeTech` (`App.jsx`) mede quanto limite a troca tira ou dá, com a contagem de itens vinda do `checkLegendaryLimit` (desde 2026-12-12, C6 da `/sondar` do motor). E ela existe **só nos tiers I e III**, nas quatro classes: é dessa simetria que `changeClass` depende para propagar a técnica ao trocar de classe. Acrescentar uma técnica `legSlots` num tier que só uma classe tenha quebra a troca de classe **em silêncio** — sem erro, apenas com um build acima do limite. Ver DEC-013.

9. **A string de munição tem formato significativo** — `"Flecha Flamejante: 2 (5)"` não é texto livre: o número entre parênteses é a quantidade da classe primária da arma, e `"Flecha Perfurante: (6)"` (sem número externo) some da tela para as outras classes. Quem editar `ammo` em `data.js` precisa manter o padrão `Label: X (Y)` — `formatAmmoForClass` casa por regex e **deixa passar sem erro** a linha que não casar, exibindo-a crua para todas as classes. Ver DEC-017.

10. **`REQUIRED_PERKS` é uma lista à mão** — o perk de desbloqueio obrigatório só trava se o item estiver nessa tabela de `data.js`. Item que ganhe perk de desbloqueio no `GEAR` e não entre aqui não trava nada, e nada acusa. Ver DEC-014 e FIX-009, que foi exatamente esse caso.

11. **Restrição de classe não se infere da planilha** — a aba de Magistrais tem colunas por classe que são **recomendação de build**, não permissão de uso. Lê-las como restrição já produziu `data.js` errado três vezes na origem do projeto. A tabela canônica está na DEC-018 e é a única referência. Corolário: item sem perk de desbloqueio no pool pode estar certo (a Visão de Sugaru é assim de propósito) — cheque a DEC-018 antes de "consertar".

12. **CDR de Arma Fantasma não empilha entre as armas** — propriedade de redução de recarga numa AF vale **só para aquela AF**; a mesma propriedade no Amuleto vale para as duas. Em qualquer dos casos o número é exibido **separado por arma**, nunca somado num total. Errar isso foi o defeito mais repetido da fase de origem.

13. **3 colunas e 2 colunas não compartilham estilo** — os dois modos pedem comportamentos **opostos** para habilidades e vantagens de classe (empilhadas no 3-col, lado a lado no 2-col). Estilo aplicado sem olhar o `layoutMode` conserta um e quebra o outro — aconteceu três vezes seguidas. Mexeu num, confira o outro **no mesmo turno**. Ver DEC-023.

14. **`getAvailableProps(item, …)` e `getAvailablePerks(item, …)` recebem o ITEM, nunca o `id`** — e a assinatura é deliberada. Até 2026-07-29 elas resolviam por `id` internamente, o que devolvia lista incompleta **e sem erro** para amuleto com `classBinding` (o item cru do `GEAR` não tem os props e perks de classe): era a armadilha 7 disfarçada de utilitário. Hoje quem chama precisa ter o item **efetivo** em mãos — `getEffectiveCharm(itemId, linkedClass)` —, e o erro antigo virou impossível de escrever. Consumidores: `PropInput` e `PerkRow` no `App.jsx`. **Não reintroduza uma sobrecarga que aceite `id`** (DEC-032).

15. **O canvas não herda filtro CSS.** Na tela, os SVG ficam monocromáticos por `filter: T.iconFilter`. `ctx.drawImage` ignora isso: o ícone entra com a cor original do arquivo. **A regra é por tipo de arquivo, e no projeto ela é limpa:** `GEAR_ICON` e `CLASS_ICON` são 100% `.svg` e **levam** o filtro; `TECH_ICON` e `CLASS_TECH_FALLBACK` são 100% `.png` e **não podem** levar — viram retângulo sólido (armadilha 3). Hoje `pen.icon` deriva isso da extensão, marcada no `loadImg`; não volte a decidir por parâmetro em cada chamada. Ver DEC-026 (D3) e FIX-012.

16. **Ícone sem filtro some em um dos temas, e qual deles depende do arquivo.** Os SVG de `icons/gear/` não declaram `fill` (default preto) e os de `icons/ghost_weapons/` declaram `fill="#fff"`. Sem filtro, os primeiros somem no tema escuro e os segundos no claro — o que faz o defeito parecer "alguns ícones estão faltando" e mandar a investigação para o arquivo errado. **Sintoma que varia entre itens não implica causa nos itens:** pode ser uma causa única encontrando uma propriedade que varia. Ver FIX-012.

17. **`transform` num ancestral captura os filhos `position: fixed`.** Elemento fixo se posiciona pela janela e não entra no `overflow` de ninguém — **exceto** se algum ancestral tiver `transform`, `filter` ou `perspective`, que passam a ser o bloco-contenedor dele. Foi o que criou a barra de rolagem fantasma no modal (FIX-011). Centralize sobreposições por **flexbox**, não por `translate(-50%,-50%)`, sempre que houver `Tooltip` ou qualquer flutuante dentro.

18. **Medir altura não detecta colisão.** A simulação de duas passadas da Fase 3 acerta a altura total e não diz nada sobre elementos que se sobrepõem *dentro* da faixa medida — foi assim que o FIX-013 passou. Conferência de imagem precisa de olho, não só de número.

19. **A imagem não é um espelho da interface.** Onde a tela usa cor para dizer "isto mudou agora" — o dourado do HP bônus, o verde dos círculos extras de Determinação —, a imagem usa cor única: quem recebe um print não viu o antes, e a distinção vira uma pergunta sem resposta. Antes de transportar um detalhe visual da UI para o canvas, pergunte se ele fala com quem está **editando** ou com quem está **lendo**. Ver DEC-028.

20. **Tamanho de fonte da imagem mora em `IMG_FS`.** Dezenove literais espalhados pelo desenho tornavam "aumente um pouco as letras" uma caçada, com desalinhamento garantido no que fosse esquecido. Acrescentou texto novo ao canvas? A medida vem do mapa.

21. **`★` é de Magistral. `●` é de Determinação. Não troque.** A estrela marca item Magistral no selo, no `<select>`, no texto exportado, no cartão da imagem e no contador `★☆☆`; o círculo é a unidade de `maxResolve` e o custo do Supremo, sempre **repetido** (`●●●`), nunca como número mais símbolo. Já foram a mesma coisa, e o resultado era *Determinação* `★★★★` na tabela logo abaixo de *Slots Magistrais* (FIX-014). Símbolo é vocabulário: um significado por caractere.

22. **O nível de detalhe é um só para os dois formatos.** Build, Detalhado e Estatístico significam a mesma coisa em imagem e em texto (DEC-022), e o painel de exportação escolhe o nível **uma vez**, num controle segmentado, e o formato separado. Acrescentar um formato novo é acrescentar um botão de Gerar — **não** um triplo novo de níveis. Ver DEC-029.

23. **Texto que muda com o cursor precisa de altura fixa.** A linha de descrição do seletor de detalhe troca a cada hover; sem altura fixa, uma descrição de duas linhas empurra a topbar inteira a cada passada do cursor. É o FIX-011 por outro caminho, e a mesma regra do aviso de "salvo" na gaveta de builds.
24. **As funções de seleção do `logic.js` confiam em quem as chama.** `selectItem` não confere o limite de Magistrais nem a classe do item; `selectProp` não confere se a propriedade vale naquele P1/P2; `setPropValue(…, clamp = false)` deixa passar qualquer número. As guardas moram na tela — `GearSlotCard` (limite de Magistrais), `getAvailableProps`/`getAvailablePerks` (o que o `<select>` oferece), `PropInput` (sempre com `clamp = true`) — e nas portas de entrada (`deserializeBuild`). Chamar uma função de seleção por outro caminho (um botão novo, um script, um atalho) exige trazer a guarda junto. Ver o E5 da `/sondar` da tela de edição (2026-12-12).

### Onde ficam as larguras das colunas

Numa linha só, no `return` do `App`, dentro do bloco marcado `{/* ══ ÁREA DE 3/2 COLUNAS ══ */}`. Busque por `gridTemplateColumns`:

```js
gridTemplateColumns: layoutMode === 'three-col'
  ? '300px 1fr 340px'   // técnicas | equipamentos | estatísticas
  : '1fr 360px',
```

Valores conferidos em 2026-07-25. Alterar a coluna de técnicas mexe com a armadilha 13 — confira **os dois modos** no mesmo turno.

---

## 📁 Arquivos Críticos (não mexer sem contexto)

> Conhecimento **estável**, não estado do agora — por isso vive aqui, e não no STATUS, que é reescrito a cada conversa. Os prompts de debug, plano e auditoria procuram esta seção NESTE arquivo. *(Veio do STATUS em 2026-11-15.)*

- `src/data.js` — banco de dados do jogo; IDs de itens são a chave de tudo; magistrais 100% explícitos
- `src/logic.js` — `computeStats`, `getStatGroups`, `checkLegendaryLimit`, `changeClass`; assinaturas exatas importam
- `src/App.jsx` — componente monolítico; ordem dos componentes importa para depuração
- `src/icons.js` — mapeamento ID → URL; IDs devem ser idênticos aos de `data.js`

---

## Contexto de Produto

- **Usuário-alvo:** jogador BR de GoT: Legends, nível intermediário a avançado
- **Dor que resolve:** falta de ferramenta completa em PT-BR; planilhas manuais são lentas e não calculam
- **O que é sucesso:** build montada em <2 min e compartilhada com um código ou imagem
- **O que o projeto deliberadamente NÃO é:** guia de jogo, wiki, tracker de progresso, gerenciador de conta
