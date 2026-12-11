# ANÁLISE — O texto exportado e o teto de uma mensagem do Discord

> **Status:** Implementada — D com A, nível padrão mantido (DEC-046); publicada em `a1dffa7` e conferida na tela pelo dono em 2026-12-11
> **Data:** 2026-12-11 (data de criação; não muda depois)
> **Origem:** pergunta em aberto desde a análise 261116 (M2, «não medi o texto do Estatístico»); medida pelo chat em 2026-12-11 a pedido do dono.
> **Marcas de origem:** `[medido]` = rodado pelo chat nesta conversa · `[pesquisa]` = fonte externa citada · `[estimativa]` = raciocínio sem medição.

---

## Problema

O botão «📋 Texto» copia a build para colar onde o jogador conversa, e o lugar principal é o Discord, que aceita **2.000 caracteres por mensagem** (4.000 com Nitro) `[pesquisa: central de ajuda do Discord, «Account Caps, Server Caps and More»]`. Acima disso o Discord não recusa: converte a mensagem num **arquivo de texto anexado**, que quem recebe precisa abrir para ler.

O nível Estatístico — o que o painel abre selecionado — passa desse teto em quase todas as builds em português, e em todas quando o link vai junto. O Detalhado com link também passa. Quem compartilha manda um anexo; quem recebe deixa de ver a build no canal. Se nada for feito, o nível mais completo, que é o padrão, continua imprestável para o uso principal.

## Restrições / o que foi medido

`[medido]` com o `generateBuildText` de produção (HEAD `aead2ac`, v1.1.3), empacotado com esbuild numa cópia do HEAD: 500 builds de `randomBuild` por classe (2.000 por linha da tabela), semente 1, nome «Minha Build de Teste» (20 caracteres), link com a origem do GitHub Pages. Sonda: `261211-SONDA-texto-discord.mjs` (pasta-pai). As variantes abaixo foram medidas com o mesmo laço, trocando uma linha do gerador por variante.

**Como é hoje:**

| Nível | Idioma | Sem link: mediana / máx / acima de 2.000 | Com link: mediana / máx / acima de 2.000 |
|---|---|---|---|
| Build | PT | 907 / 961 / 0 | 1.546 / 1.622 / 0 |
| Build | EN | 799 / 859 / 0 | 1.439 / 1.516 / 0 |
| Detalhado | PT | 1.758 / 2.023 / 5 | 2.397 / 2.660 / 2.000 |
| Detalhado | EN | 1.564 / 1.839 / 0 | 2.203 / 2.485 / 1.993 |
| Estatístico | PT | 2.153 / 2.450 / 1.916 | 2.793 / 3.083 / 2.000 |
| Estatístico | EN | 1.926 / 2.223 / 400 | 2.566 / 2.848 / 2.000 |

**De onde vem o tamanho:** o link tem até **646** caracteres (com a linha separadora, ~650); o bloco de estatísticas, até **531**; o resto são as descrições do Detalhado. Em 8.000 de 8.000 casos o texto do Estatístico começa exatamente pelo do Detalhado sem link: as partes se separam numa fronteira de linha conhecida.

**Fatos que restringem:**
- O link é montado quando a build muda, não no clique: o Safari recusa a área de transferência depois de esperar uma promessa (análise 261116; DEC-045). Qualquer opção precisa copiar **no próprio clique**, sem esperar nada.
- Os níveis são cumulativos por decisão (DEC-022, emendada pela DEC-045): Build ⊂ Detalhado ⊂ Estatístico, com o mesmo significado na imagem.
- Link curto está barrado (DEC-038): exige serviço externo.
- O nome da build não tem limite de tamanho (nenhum `maxLength`), e o `randomBuild` não procura as descrições mais longas: os máximos acima são **piso**, não teto.
- O texto também vai para outros lugares (Reddit, WhatsApp, bloco de notas), onde 2.000 não é limite.

## Opções consideradas

**A — Só avisar o tamanho.** O painel mostra quantos caracteres o texto tem no nível escolhido e avisa quando passa de 2.000. O texto não muda.
`[medido]`: nada muda nos números acima. Resolve o «não sabia»; não resolve o anexo. Barata e honesta, mas deixa o nível padrão quebrado para o uso principal.

**B — Estatístico sem descrições** (nomes, valores e a tabela).
`[medido]`: PT sem link, máx 1.442 (0 acima); EN com link, máx 1.962 (0); **PT com link, máx 2.106, 184 de 2.000 acima.** Quebra a regra cumulativa da DEC-022 (o Estatístico deixa de conter o Detalhado) e ainda não cabe com o link em português. **Descartada como solução sozinha.**

**C — Estatístico sem as descrições de propriedades e vantagens dos itens** (mantém as da habilidade e das vantagens de classe).
`[medido]`: sem link, cabe sempre (PT máx 1.946); **com link, 2.000 de 2.000 acima em PT e 1.933 em EN.** Mesma quebra da DEC-022, com ganho menor. **Descartada.**

**D — Dividir em mensagens, só quando passa.** O texto continua o mesmo; quando passa de 2.000, o painel oferece copiar em partes, cada uma abaixo do teto, cortadas em fronteira de linha. Um clique por parte, cada um copiando no próprio clique (Safari).
`[medido]` no corte natural (parte 1 = o Detalhado sem link; parte 2 = estatísticas e link): parte 2, máx **1.171** (PT com link), 0 acima em todos os casos; parte 1, máx **2.023**, 5 casos acima — só Detalhado PT sem link. **Um corte genérico por linhas, com teto de 2.000 por parte,** resolve esses 5 e qualquer nível, sem regra por nível: o maior texto medido (3.083) cabe em duas partes `[estimativa: as linhas têm no máximo algumas centenas de caracteres, então sempre há quebra perto do meio]`.
Custo: um clique a mais e uma função de corte nova. Não muda o conteúdo nem a DEC-022; quem cola fora do Discord continua com o «Texto» inteiro de sempre.

**E — Trocar o nível padrão para Build.** Cabe sempre (máx 1.622 com link). Esconde o Estatístico de quem não procura e não resolve quem o escolhe. Pode acompanhar outra opção, não substituí-la.

**F — Mandar só o link quando o texto passa.** O link sozinho cabe (máx 646) e abre a build inteira na ferramenta. Mas quem recebe precisa clicar para ver qualquer coisa — a mensagem deixa de mostrar a build no canal, que é a razão de existir do botão Texto. **Descartada.**

**G — Link curto.** Barrado pela DEC-038. **Descartada.**

## Recomendação

**D com A: dividir em partes só quando o texto passa de 2.000, e mostrar a contagem.**

- O «📋 Texto» continua copiando o texto inteiro, como hoje: nada muda para quem cola fora do Discord.
- A linha de descrição do painel passa a dizer o tamanho do texto no nível escolhido; quando passa de 2.000, diz que não cabe numa mensagem do Discord, e aparece um botão **«Copiar em partes»**, que copia a parte 1 e, a cada clique seguinte, a próxima, mostrando «1/2», «2/2».
- O corte é uma função pura — `splitForMessage(text, max = 2000)`, em `src/logic.js` — que corta na última quebra de linha antes do teto, nunca no meio de uma linha que caiba. Pura e fora do `App.jsx`, ela se testa no Node sem empacotar nada.

Por que esta e não as outras: é a única que **cabe em tudo o que foi medido** sem tirar conteúdo, sem mexer na DEC-022 e sem serviço externo — e falha à vista (a contagem está na tela), não em silêncio.

**O comando que audita:** a sonda, rodada de novo depois do conserto com o corte aplicado, tem de devolver **0 partes acima de 2.000** em todas as linhas; e um teste da `splitForMessage` com o texto de 3.083 caracteres, com uma linha sozinha de 2.001 e com texto vazio. Rodar a sonda pela segunda vez, para comparar, é o gatilho de promovê-la a instrumento versionado, ao lado do `npm run medir:link`.

## Riscos

- **Uma linha sozinha maior que 2.000** (uma descrição enorme, ou um nome de build gigante, que não tem limite) não cabe em parte nenhuma sem cortar no meio. A função precisa de regra para isso — cortar no último espaço antes do teto — e o teste a cobre. Sinal cedo: a sonda acusa parte acima de 2.000.
- **Três partes ou mais:** com um nome muito longo, o texto pode passar de 4.000. O botão mostra «1/3» em vez de supor duas: a função devolve a lista, e a interface não fixa o número.
- **O Discord contar diferente do `length` do JavaScript:** nos textos medidos, unidades UTF-16 e pontos de código dão o mesmo número (não há emoji); um nome de build com emoji conta 2 por emoji no `length`, o que erra para o lado seguro.
- **Textos novos de interface** (a contagem e o botão) em PT e EN, conferidos na tela pelo dono; e os dois modos de coluna (armadilha 13), porque a linha de descrição do painel tem altura fixa (armadilha 23).

## Ponto de decisão

**O texto que passa de uma mensagem do Discord ganha a contagem e o botão «Copiar em partes» (D com A)?** Respostas possíveis: sim; só a contagem (A); outra opção desta lista; ou deixar como está.
Pergunta secundária e independente: **trocar o nível padrão para Build (E)?** A recomendação é não trocar: com D, o Estatístico deixa de ser problema.
