# IDEAS.md — Brainstorm e Visão

> **Segundo cérebro** do projeto. Nunca perde: ideia implementada vai para «Concluídas»; ideia recusada vai para «Descartadas» com o motivo.

---

## 💡 Ideias Ativas — Usuário

### 2026-06 — URL compartilhável com build encodada
**Status (2026-11-25):** implementada na `wo0044` (DEC-038, Fatia 2) — no fragmento (`#b=`), comprimida, com prefixo de versão; o código antigo segue aceito na leitura.
Ao invés de copiar um código Base64 separado, o link já teria a build na query string (`?b=eyJ...`). Usuário abre o link e a build carrega automaticamente.

### 2026-06 — Mais opções de layout / temas visuais
Hoje temos dark/light e 2-col/3-col. Possibilidade de adicionar mais layouts (ex: "ultra-wide" 4 colunas) e variantes de tema (ex: tema com paleta do jogo — tons de cinza e dourado samurai).

### 2026-06 — Altura dinâmica do canvas na Fase 3
`generateBuildImage` usa altura fixa (560/820px). Se uma build tiver muitas propriedades com descrição longa, o conteúdo pode ultrapassar. Calcular a altura real antes de criar o canvas.

### 2026-06 — Presets de build (builds populares pré-carregadas)
Seção "Builds populares" com presets curados do meta atual. Usuário clica e carrega a build inteira.

### 2026-06 — Exportar build como link QR Code
**Status (2026-11-17):** adiada com gatilho (DEC-038; ver «🛌 Adiadas»).
Gerar um QR Code da URL compartilhável direto na ferramenta para facilitar compartilhamento mobile.

### 2026-11 — Importar build arrastando um `.json` para a tela
**Status (2026-11-25):** implementada (`wo0041`, `wo0042`) e conferida na tela pelo dono. aprovada na DEC-038, Fatia 1. Importar não abre nada por padrão — responde à pergunta em aberto do dono abaixo. A frase «todas passam pela mesma validação» era premissa e era falsa para o arquivo (análise, M1); a Fatia 0 a tornou verdadeira.
Soltar o arquivo em qualquer ponto da ferramenta, com o painel lateral aberto ou não, carrega a build quando o arquivo for compatível — o mesmo caminho do «Importar JSON» do painel de saves. Vai para a análise de compartilhamento por link como mais uma via de ENTRADA de build: todas passam pela mesma validação (`deserializeBuild`). Lacunas a decidir lá: arquivo com várias builds (o export do painel é uma lista), substituir a build aberta com ou sem confirmação, e o aviso bilíngue de arquivo incompatível.

**Decisões preliminares do dono (2026-11-16) `[relatado pelo dono]`**, para a análise confirmar ou recusar com UX:
- **Arquivo com várias builds:** pode importar todas, mas de preferência por um **modal com a lista**, em que o usuário marca quais importar e quais descartar — prático e intuitivo.
- **Build aberta:** **não** é substituída sem confirmação. A confirmação pode oferecer **salvar e nomear a build aberta** antes de importar.
- **Pergunta em aberto do dono:** importar para os saves **sem abrir** nenhuma das builds importadas.
- **Aviso de arquivo incompatível:** aceita a recomendação (aviso bilíngue).

### 2026-11 — Exportar só as builds escolhidas
**Status (2026-11-25):** implementada (`wo0041`) e conferida na tela pelo dono — o mesmo componente de lista da importação.
Hoje o «Exportar JSON» do painel exporta a lista inteira. A ideia é exportar **uma build específica** ou **marcar quais** exportar, com UI/UX prática. Par natural do modal de importação seletiva — o mesmo componente de lista com seleção pode servir aos dois sentidos. Vai para a mesma análise.

### 2026-11 — Filtrar, ordenar e agrupar as builds salvas
**Status (2026-11-17):** barrada em parte na DEC-038. Filtros e agrupamento: «🚫 Descartadas». Ordenar por edição **já é a ordem atual** — o `createdAt` é regravado a cada Salvar, então o `updatedAt` não é necessário. Busca por nome: «🛌 Adiadas».
Ordenar por nome (alfabético), por data de criação ou de edição; agrupar por classe; filtrar por classe, por equipamento presente, por vantagem ativa ou outra regra. O dono pediu que o assistente pese e **barre se for desnecessário**, com critério, estudo e pesquisa de UX. A pergunta que decide é **a partir de quantas builds salvas** uma lista simples deixa de servir. Observação técnica: hoje o save guarda só `createdAt`; ordenar por edição pede um campo novo (`updatedAt`) e cuidado com os saves antigos, que não o têm. Vai para a mesma análise.

### 2026-11 — Salvar com um nome que já existe: aviso ou renomear
**Status (2026-11-25):** aprovada pelo dono como proposta e implementada na `wo0043` (DEC-040).
`[relatado pelo dono, nota 261124-0856]` Hoje o «Salvar» da gaveta com um nome que já existe substitui a build salva sem aviso; o dono quer «um renomear automático ou pelo menos um aviso», como a importação já faz. Proposta: salvar por cima **em silêncio só quando o nome é o da build que foi aberta** (é a atualização normal de quem carregou, editou e salvou); com o nome de OUTRA build salva, perguntar «Substituir "X"» × «Salvar como "X (2)"» × «Cancelar». Renomear sempre quebraria a atualização; avisar sempre cobraria confirmação em todo salvar. Peça para a próxima WO, depois da decisão.

---

## 🤖 Ideias Ativas — Assistente

### 2026-12-12 — Tirar o `TechRow` de dentro do `TechniquesPanel`
O `TechRow` é declarado dentro do corpo do `TechniquesPanel` (`App.jsx`), então a cada render ele é um componente novo para o React, que desmonta e remonta todas as linhas de técnica e os `Tooltip` delas (E7 da `/sondar` da tela de edição). Nenhum defeito visível foi medido. **Gatilho:** um tooltip que pisca ou perde estado ao clicar numa técnica, ou a próxima mudança que tocar o `TechniquesPanel`. O conserto é levar o `TechRow` para fora e passar por props o que ele lê do painel (`lang`, `cls`, `layoutMode`).

### 2026-12-12 — Compor o ×2 do Ofuscado com o Dano Supremo
Hoje o cartão do Supremo do Assassino mostra «×2» e «+20%» lado a lado, sem juntar os dois num número: a pesquisa na comunidade (C3 da `/sondar` do motor) não achou se os dois somam (+120%) ou multiplicam (×2,4). **Gatilho:** uma fonte que diga a regra — teste de dano medido por jogador, nota de patch ou guia. Aí o cartão e o texto podem mostrar o dano composto.

### 2026-06-24 — Verificação de completude da build antes de exportar
Antes de gerar texto/imagem, verificar se a build está "completa" (habilidade selecionada, pelo menos 1 item por slot, props configuradas) e avisar o usuário sobre slots vazios no texto gerado.

### 2026-06-24 — Modo "comparar builds"
Mostrar duas builds lado a lado com diferenças destacadas em verde/vermelho. Útil para comparar variantes da mesma build.

### 2026-06-24 — Altura adaptativa das células no StatsPanel
Grupos de stats com hover que expande a descrição do stat (o que ele representa em termos de gameplay).

### 2026-06-24 — Undo/Redo
A arquitetura imutável do `build` state (funções sempre retornam novo objeto) já facilita muito. Um array de snapshots + índice atual habilitaria Ctrl+Z nativo.

### 2026-07-23 — Selo "Vinculado a: <classe>" no amuleto Magistral
Quando o seletor de classe vinculada foi removido (DEC-015), nada entrou no lugar. O jogador vê props e perks de classe aparecerem no amuleto sem nada na tela dizendo de onde vêm. A proposta original era um selo estático com o emoji e o nome da classe ativa — display puro, sem lógica, já que `linkedClass` sempre acompanha `classId`. Baixo custo, e fecha uma pergunta silenciosa da interface.

### 2026-07-23 — Versionar o `.claude/launch.json`
O Claude Code precisou criá-lo para subir o dev server nas conferências visuais das specs 0003 e 0004, e o apagou nas duas vezes por não estar no `.gitignore` nem previsto em spec. Versioná-lo tornaria a conferência visual barata e repetível — hoje ela custa um arquivo recriado a cada sessão. A recomendação partiu do próprio Code, duas vezes; nunca foi decidida.

### 2026-06-24 — PWA / Offline
Como não há backend, o app funciona offline se instalado como PWA. Adicionar `manifest.json` e service worker básico.

---

## 🛌 Adiadas

> Decisão consciente de não fazer agora. Cada item com **o gatilho que a traz de volta** («quando o terceiro caso aparecer», «se o build passar de X»): ideia adiada sem gatilho é ideia perdida.

- **QR Code do link** («Exportar build como link QR Code», 2026-06) — **gatilho:** o link da Fatia 2 no ar **e** alguém pedir para passar build do PC para o celular. Precisa de biblioteca: não há API nativa de QR. DEC-038.
- **Busca por nome nos salvos** (de «Filtrar, ordenar e agrupar», 2026-11) — **gatilho:** relato de uma lista de salvos em que não se acha mais a build. Um campo só, visível a partir de ~12 salvos (estimativa: o que cabe na gaveta sem rolar). DEC-038.

---

## ✅ Concluídas

- **Drawer lateral de saves** — implementado em 1.0.0-beta; substituiu `SavePanel` inline.
- **Ícones SVG de classe nos botões do header** — implementado em 1.0.0-beta.
- **Ícones PNG de técnicas sem filtro CSS** — implementado em 1.0.0-beta (DEC-003).
- **Tema claro** — implementado em 1.0.0-beta com paleta de contraste adequado.
- **HP bar só com bônus** — implementado em 1.0.0-beta; barra aparece só quando HP > 100.
- **Círculos DET dinâmicos** — implementado; só mostra os círculos ativos (FIX-004).
- **Exportação de texto Fase 2** — implementado em 1.0.0-beta; 3 modos, bilíngue, cooldowns calculados.
- **Ícone supremo (CLASS_TECH_FALLBACK) no topo da coluna stats** — `UltimateHeader` implementado.
- **Habilidades lado a lado no modo 2-col** — grid `minmax(160px,1fr)` com `whiteSpace: nowrap`.
- **Botões de export em uma linha com grupos rotulados** — `📋 Texto` e `🖼️ Print`.
- **Código Base64 opcional no texto exportado** — toggle nas configurações.
- **Nome completo dos slots sem emoji** — slotLabel sem emoji; ícone SVG substituiu.
- **Star (★) no final do nome magistral no select** — implementado; não mais na frente.
- **crédito a swiezdo nos créditos** — adicionado no SettingsModal.

---

## 🚫 Descartadas

- **html2canvas para geração de imagem** — descartado porque adiciona ~300KB, tem bugs com elementos fixed/viewport, e o resultado não é customizável. Substituído por Canvas API nativa (DEC-004).
- **React Context para temas** — descartado pela necessidade de `const T = useContext()` em todos os ~15 componentes; T mutável resolve sem overhead (DEC-002).
- **TypeScript** — descartado para manter baixa fricção no desenvolvimento iterativo assistido por IA. Pode ser reconsiderado em v2.
- **Herança de props em magistrais (`...BASE_PROPS`)** — descartado; cada magistral explícito evita bugs sutis (DEC-006).
- **Emoji de classe no select de gear (⚔️ Katana)** — descartado; substituído por ícone SVG.
- **Emoji ✨ e ⭐ nas técnicas** — descartados; ícones PNG do jogo substituem com mais fidelidade visual.
- **Botão de Layout separado no header** — incorporado no SettingsModal (⚙️); header já estava cheio.
- **Barra de HP mostrando os 100 HP base** — descartado; ficava com aspecto de "barra cheia pré-preenchida" o tempo todo. Só bônus é mostrado.
- **Link curto para a build** — barrado na DEC-038: exige serviço externo num projeto sem backend, o link passaria a depender da vida de um terceiro, e a build iria para um servidor alheio. Com a compressão (~530 caracteres), o ganho não paga.
- **Filtros por classe, equipamento e vantagem, e agrupamento dos salvos** — barrados na DEC-038: resolvem problema de catálogo, não de uma lista pessoal; a cor e o ícone da classe já agrupam; cada controle custa altura numa gaveta de 300 px.

---

## 📌 Feedback para o Kit de Contexto

*(Desvios e melhorias observadas neste projeto que valem levar ao Kit Universal)*

- O `LOG-TEMPLATE.md` poderia ter um campo "Guias entregues" — neste projeto, vários `.md` de guia foram produzidos sem ser logs de sessão, e não há campo natural para rastreá-los.
- A seção "Arquivos Críticos" do `STATUS.md` é muito valiosa; poderia ser padrão no template, não apenas mencionada como opcional.
- Projetos com assistente de IA gerando código precisam de um campo "Pendente de Aplicação" — diferente de "Em Progresso" (trabalho em andamento) e diferente de "Backlog" (não iniciado). O código existe, mas o usuário ainda não aplicou.
- *(2026-07-22)* O `_UPDATE-PROMPT.md` não diz o que fazer quando uma convenção genérica do CEREBRO/INSTRUCOES colide com uma prática já em vigor num projeto em andamento. Deveria dizer explicitamente: **é sugestão, não ordem** — adapte o CEREBRO ao projeto e gere Instruções personalizadas, nunca refatore o projeto para caber no template. (Virou DEC-008.)
- *(2026-07-22)* O prompt de update também não trata o caso de o `INSTRUCOES-DO-PROJETO.md` **não ser um arquivo do repo** — aqui ele vive nas Instruções do Projeto do claude.ai, então não há "vivo" no mount para comparar. O procedimento correto (pegar o template, especializar, respeitar o teto, entregar pronto para colar) deveria estar escrito.
- *(2026-07-22)* O `IDEAS__template-update.md` **não tem a seção «Feedback para o Kit»**, embora o CEREBRO a exija em dois lugares (regra de higiene e tabela de gatilhos). Template incompleto em relação ao próprio comportamento que prescreve.
- *(2026-07-22)* O `LOG-TEMPLATE__template-update.md` continua **sem o campo «Guias entregues»** — feedback já registrado por este projeto e não absorvido em v1.73.
- *(2026-07-22)* O `STATUS__template-update.md` continua **sem a rubrica «Pendente de Aplicação»** — idem. Sugestão concreta: manter `❌ Quebrado` e `⏳ Pendente de Aplicação` como seções distintas, foi o que este projeto adotou.
- *(2026-07-22)* O `GLOSSARY__template-update.md` não prevê seção de **glossário bilíngue de domínio** (aqui: Magistral↔Legendary, Determinação↔Resolve). Em produto multilíngue isso é estrutural, não acessório.
- *(2026-07-22)* O `gitignore__template-update` só cobre lixo de SO/editor e **não traz `node_modules/` nem `dist/`**. Aplicado ao pé da letra por cima de um `.gitignore` de stack, seria regressão grave. Deveria vir marcado no manifesto como **aditivo**, não como substituto.
- *(2026-07-22)* O `CEREBRO__template-update.md` **se contradiz**: a seção «Convenções» pede commits "no imperativo curto em PT-BR" e a seção «Commit pronto ao final» pede Conventional Commits sem acento.
- *(2026-07-22)* Falta ao kit uma classe de artefato para **"guia de aplicação"** (os `GUIA_*.md` deste projeto): não é log, não é doc de contexto, não é spec. O parente próximo é `meta/specs/`, mas o kit não faz essa ponte — e é justamente o formato que deixou a Fase 3 parada desde junho esperando aplicação manual.

---

## 🗄️ Extração retroativa — fila de leitura

Cinco arquivos de conversas antigas foram recuperados em 2026-07-22 e preservados em `meta/legacy/` (DEC-012). Documentam a origem do projeto, antes do KCM. Contêm pedidos, bugs e ideias que **nunca foram registrados em lugar nenhum**. Ver DEC-011 para o método e o porquê da ordem.

| Arquivo | Tamanho | Estado |
|---|---|---|
| `GOT_Build.md` | 40 KB | ✅ **verificado em 2026-07-25 como subconjunto estrito do `TOhno`** — mesmos prompts, sem as respostas. Nada a extrair; arquivo removido (spec0013) |
| `GOT_Build_-_Joker.md` | 15 KB | ✅ extraído em 2026-07-23 (spec0008) — arquivo removido |
| `GOT_Build_-_Alex.md` | 61 KB | ✅ extraído em 2026-07-23 (spec0009) — arquivo removido |
| `GOT_Build_-_Origem.md` | 197 KB | ✅ extraído em 2026-07-23 (spec0010) — arquivo removido |
| `GOT_Build_-_TOhno.md` | 267 KB | ✅ extraído em 2026-07-24 (spec0011) — arquivo removido · **fila encerrada** |

**Critério:** não são fatos. São pedidos históricos, muitos já atendidos, alguns contraditórios entre si, com cronologia desconhecida. Nada entra nos `meta/` sem conferência contra o código atual.

### Já extraído do `GOT_Build_-_Joker.md` (2026-07-23) — **não reabrir**
Os três pedidos do arquivo já estão no código; nada dele ficou aberto. Viraram FIX-007 (props de Magistral não sorteadas no 🎲) e DEC-013 (troca de classe propaga a técnica Magistral). O bloco 4 contém uma correção **rejeitada pelo autor** — remover o Magistral excedente ao trocar de classe: se ela reaparecer em algum guia antigo, é ruído, não pendência.

**Calibração do critério, para os próximos arquivos:** o valor do Joker não foi encontrar código faltando — foi encontrar **código sem registro**. Dois consertos em vigor há semanas não existiam em nenhum `meta/`, e um deles estava a um passo de ser lido como já coberto pelo FIX-006. Ler o arquivo perguntando "isso está no código?" acha pouco; perguntar "isso está *registrado*?" acha o que interessa.

### Já extraído do `GOT_Build_-_Alex.md` (2026-07-23) — **não reabrir**
Os cinco pedidos do arquivo estão todos no código. Viraram FIX-008, DEC-014, DEC-015, DEC-016 e DEC-017. Se reaparecerem em outro arquivo antigo, são ruído: correção do `classBinding` injetando props de sub-tipo · perk de desbloqueio obrigatório (Versátil, Zarabatana, Pacote de Bombas, Remédio Proibido) · remoção do seletor de classe vinculada · munições por classe · o `ENAMETOOLONG` do `gh-pages`.

**O critério aguentou o arquivo maior, e uma pergunta nova apareceu:** *"isso está registrado?"* pegou o FIX-008 e as decisões, mas quem pegou as munições foi *"o que este código faz que nenhum `meta/` menciona?"*. São perguntas diferentes — a primeira parte do arquivo antigo, a segunda parte do código. Para o `Origem` (197 KB) e o `TOhno` (267 KB), vale rodar as duas.

### Já extraído do `GOT_Build_-_Origem.md` (2026-07-23) — **não reabrir**
Viraram DEC-018 (tabela canônica de restrição de classe), FIX-009 (Picada Celestial, corrigido), DEC-019 (ranks de fã fora da ferramenta), DEC-020 (Flecha Perfurante por classe, não por técnica), as armadilhas 11 e 12 do `CONTEXT.md` e a seção 8 do `HISTORY.md`. Já conferido como **atendido** no código de hoje, não reabrir: um item por linha nas vantagens de classe · rótulo "Vantagem I/II/III" · 2 vantagens por equipamento (slot de 120 Ki) · Magistral com propriedade **selecionável** e valor travado no máximo · técnica bloqueada quando os Magistrais estão no limite · CDR das duas Armas Fantasma calculado em separado · cores de classe (Caçadora azul, Assassino verde) · Fúria de Hachiman com 3 golpes base · tooltip de técnica sem o payload interno (`legendarySlot +1`, `+stat`) · munição e descrições em EN no modo inglês.

**Terceira pergunta, que só apareceu neste arquivo:** *"o que a ferramenta já teve e não tem mais?"* Os dumps de interface colados pelo autor são fotografias de versões que não existem mais em lugar nenhum — as intermediárias se perderam. Foi assim que os botões de aleatório granulares apareceram. Para o `TOhno`, vale ler os dumps de tela com essa pergunta em mãos.

### 2026-07-23 — Aleatório granular *(respondido em 2026-07-25 — não é regressão)*
Os três botões da v1.1 (`🎲 Tudo`, `🎲 Classe`, `🎲 Gear`) **foram removidos porque davam problema**, e o 🎲 global que sobrou **agradou os usuários** (DEC-024). Fica como ideia, sem urgência: aleatório em cadeia, com botão por equipamento, por propriedade e até por valor de propriedade. Se voltar, volta como recurso novo e com os problemas resolvidos — não como conserto de algo perdido.

### Já extraído do `GOT_Build_-_TOhno.md` (2026-07-24) — **não reabrir**
Nenhum pedido ficou aberto. Viraram DEC-021 (Canvas puro na Fase 3), DEC-022 (os três modos e a regra das estatísticas), DEC-023 (estilos independentes por layout), a armadilha 13 do `CONTEXT.md`, a seção 9 do `HISTORY.md` e o roteiro completo da Fase 3 no `ROADMAP.md`. Já conferido como **atendido** no código de hoje: layout 3-col e 2-col · `BookmarkTab` + `SaveDrawer` com lixeira · aviso de "salvo" com altura fixa · `HpResolveBar` (barra só com bônus, número empurrado) · `UltimateHeader` no lugar do título de estatísticas · seis botões em dois quadros nomeados · dicas com `flipX`/`flipY` nas bordas · `SettingsModal` com layout, créditos e interruptor do Base64 · ícones SVG com filtro por tema e PNG de técnica sem filtro · estrela ★ no fim do nome do Magistral · contador de Magistrais por extenso nos dois idiomas.

### Fechamento do método de extração (DEC-011) — 2026-07-24
Quatro arquivos, quatro sessões. **Nenhum deles continha pedido por implementar.** O que os quatro continham era registro que nunca foi feito: três FIX, onze DEC, nove armadilhas e duas seções de histórico. Uma única linha de código mudou em todo o processo (FIX-009).

As quatro perguntas que renderam, na ordem em que apareceram:
1. *Isso está no código?* — quase sempre sim. Sozinha, acha pouco.
2. *Isso está **registrado**?* — pegou o grosso das decisões.
3. *O que o código faz que nenhum `meta/` menciona?* — pegou as munições por classe, uma funcionalidade inteira invisível.
4. *O que a ferramenta já teve e não tem mais?* — pegou as duas regressões prováveis. Só funciona onde há dumps de tela.

**Se um dia houver material antigo de novo, comece pela 3 e pela 4.** As duas primeiras são as intuitivas e as menos produtivas.

### 2026-07-27 — Onde vive o compartilhamento por link
Um botão de **Código** ao lado de Imagem e Texto foi proposto e recusado pelo autor: confunde, porque não é um formato de leitura como os outros dois. A observação abre um assunto maior, que vale tratar de uma vez em vez de aos pedaços.

Há hoje **quatro** ideias de compartilhamento espalhadas, e elas competem entre si:
1. **Código Base64** — existe, e é um interruptor nas Configurações que altera o fim do texto copiado.
2. **URL com a build na query string** (`?b=eyJ...`) — está na F4 do `ROADMAP.md`.
3. **Link curto** — mencionado, sem decisão; depende de encurtador, e encurtador é serviço externo num projeto 100% client-side.
4. **QR Code** — está na F5, e depende da URL curta existir.

**A pergunta que decide as quatro:** se a URL com a build embutida funcionar, o Base64 vira redundante — quem quer passar uma build passa um link, não um blocão de texto. Nesse caso o interruptor das Configurações some, a F4 absorve o assunto inteiro, e o painel de exportação ganha no máximo **um** controle novo, não três.

Vale resolver isso **na F4**, junto com a URL, e não antes.

### 2026-07-24 — Seletor "Só alteradas" *(respondido em 2026-07-25 — encerrado)*
Removido por dar problema, e a avaliação do autor de que era inútil se sustenta: na tela o espaço não é escasso, a tabela rola de graça e o destaque visual já mostra o que a build muda. **Não reimplementar.** O conceito não morreu — mudou de lugar: na imagem da Fase 3, onde o espaço é fixo, filtrar é obrigatório (DEC-022). Fica a regra geral, que vale para qualquer filtro futuro: **a utilidade de esconder é proporcional à escassez de espaço.**

### 2026-07-23 — Flecha Perfurante condicionada à técnica
Completar o pedido original do bloco 13: a munição exclusiva só aparece quando a técnica que a concede está equipada. Hoje aparece sempre para a classe primária (DEC-020). Precisa de dado novo em `data.js` — o vínculo técnica → munição não existe — e de passar as técnicas até `formatAmmoForClass`, que hoje é função pura de exibição. Melhoria, não defeito.

### Já verificado no `GOT_Build.md` — **não reabrir**
Estes pedidos antigos já estão atendidos no código de hoje: estrela do Magistral no fim do nome · ícones dos amuletos (`defense-charm`, `assassin-charm`, `utility-charm`, `hunter-charm`, `benkeis-last-stand`, `shoguns-fortitude`, `lady-sanjos-surprise`) · `half-bow` renomeado para `shortbow` · círculos de Determinação só quando ativos.

### Pergunta antiga ainda em aberto
Nos prompts antigos o autor cogitou **remover o modo Estatístico** caso desse trabalho demais. Ele agora funciona (FIX-005 aplicado na spec0004), mas a pergunta nunca foi formalmente encerrada. Vale confirmar com o usuário em vez de assumir que a correção respondeu por ela.

---

## 📌 Feedback para o Kit de Contexto — leva de 2026-07-23

- O `_UPDATE-PROMPT.md` não trata o caso do `INSTRUCOES-DO-PROJETO.md` **não ser um arquivo do repo**. Neste projeto ele vive nas Instruções do Projeto do claude.ai; não há "vivo" no mount para comparar. O procedimento correto — pegar o template, especializar, respeitar o teto e entregar pronto para colar — deveria estar escrito, em vez de o assistente pedir que o usuário cole o texto atual só para poder comparar.
- Falta ao kit uma **classe de artefato para material legado**: guias de aplicação, conversas antigas, snapshots de versão. Não é log, não é doc de contexto, não é spec. Este projeto resolveu com `meta/legacy/` + `.flatdropignore` (DEC-012) e a solução parece generalizável: **versionado sempre, no mount só quando em pauta**.
- O kit não diz em lugar nenhum que **uma entrada de FIX não deve ser criada a partir de código ainda não aplicado**. Este projeto perdeu um mês com FIX-005 registrado como resolvido enquanto o conserto vivia só num guia. A regra deveria estar no CEREBRO, junto das regras de higiene.
- *(2026-07-23 — FlatDrop, bug de comportamento)* **A reinclusão com `!` não funciona quando a pasta inteira está ignorada.** A `spec0007` escreveu `meta/legacy/` no `.flatdropignore` e recomendou reincluir um arquivo com `!meta/legacy/<arquivo>`. A recomendação está **errada**, e a sintaxe `.gitignore` explica por quê: *não é possível reincluir um arquivo se um diretório-pai dele estiver excluído* — o motor nem chega a avaliar os arquivos de dentro da pasta podada. Não é bug do FlatDrop; é uma regra da sintaxe que ele herda. **O que o FlatDrop poderia fazer:** avisar quando um `!` for anulado por uma exclusão de pasta, em vez de ignorá-lo em silêncio — foi exatamente o silêncio que custou tempo aqui. **Contorno adotado:** enumerar os arquivos legados um a um, em vez da pasta, e comentar a linha do que se quer no mount.
- *(2026-07-23 — FlatDrop, sugestão)* O bloco gerenciado `# >>> flatdrop-editor … # <<<` fica **no fim** do arquivo, e em `.gitignore` **o último padrão que casa é o que vale**. Toda regra manual escrita acima dele pode ser anulada pelo bloco, sem aviso. Vale documentar essa precedência no próprio cabeçalho do bloco, ou colocá-lo no topo.

---

## 📌 Feedback para o Kit de Contexto — leva de 2026-07-29 (template-update v1.90.0)

- **O `.flatdropignore` do v1.90 é a melhor peça de documentação que o kit já mandou para cá** — e nos corrigiu. Explicar que o editor reescreve o bloco inteiro, que comentário dentro do bloco some, e que nada pode vir depois do `# <<<` porque vale a última regra que casa: as três coisas eram invisíveis para quem escreveu o arquivo em 2026-07-27, e as três estavam erradas aqui. Feedback positivo, registrado com o mesmo peso das reclamações.
- **Terceira rodada consecutiva sem absorver quatro feedbacks deste projeto:** `IDEAS` sem seção «Feedback para o Kit» (registrado em 22/07 e 27/07), `LOG-TEMPLATE` sem campo de guias/WOs entregues, `STATUS` sem «Pendente de Aplicação», `GLOSSARY` sem seção de vocabulário bilíngue de domínio. Não bloqueiam nada; a observação é que já viraram padrão.
- **O kit ainda não diz onde a análise em curso aparece no STATUS.** O funil análise → WO → DECISIONS está bem descrito, mas uma análise «Em discussão» é trabalho em progresso e o kit não define se ela ganha linha em «Em Progresso». A leitura adotada aqui é que sim.
- **O `claude-settings__template-update.json` continua não sendo JSON válido** — a linha `//` depois do objeto, já reportada em 27/07.
- **Sugestão nascida do uso:** o kit não menciona `.claude/settings.local.json` em lugar nenhum, nem no template do `.gitignore`. É um arquivo que o Claude Code cria sozinho, enche de caminhos absolutos e permissões acumuladas, e que ninguém decide versionar — simplesmente acontece. O `gitignore__template-update` do nicho Desenvolvimento deveria trazê-lo por padrão.

---

## 📌 Feedback para o Kit de Contexto — leva de 2026-07-27 (template-update v1.87.0)

- **O `IDEAS__template-update.md` continua sem a seção «Feedback para o Kit»** — mesmo feedback já registrado por este projeto em 2026-07-22 e não absorvido em catorze versões. O CEREBRO exige a seção em dois lugares (regra de higiene e tabela de gatilhos): o template está incompleto em relação ao comportamento que ele mesmo prescreve.
- **O `claude-settings__template-update.json` não é JSON válido.** Traz uma linha `// Adicione seu comando de build/teste ao allow…` **depois** do objeto. Aplicado como está, quebra qualquer parser estrito. A dica deveria vir no manifesto ou como campo do próprio JSON.
- **O `gitignore__template-update` continua só com lixo de SO** — sem `node_modules/` nem `dist/`. Feedback de 2026-07-22 não absorvido. Deveria vir marcado no manifesto como **aditivo**, não como substituto.
- **O `LOG-TEMPLATE__template-update.md` continua sem «Guias entregues»** e o `STATUS__template-update.md` continua sem «Pendente de Aplicação» — as duas de 2026-07-22, idem.
- **O `GLOSSARY__template-update.md` continua sem seção de glossário bilíngue de domínio** — idem.
- **O kit repete a pergunta já respondida.** Este projeto passou pelo update duas vezes e nas duas o assistente reapresentou as MESMAS colisões (IDs em PT-BR, commits sem acento, `.gitignore`) como decisão a tomar. Custa um turno do usuário para chegar à mesma resposta, e desgasta. **Sugestão para o kit:** o `_UPDATE-PROMPT.md` deveria mandar o assistente procurar no `DECISIONS.md` do projeto se a colisão já foi julgada e, havendo julgamento, reportá-la como «colisão conhecida, sem ação». Este projeto resolveu localmente com a lista «colisões já julgadas — não reabrir» dentro da DEC-008.
- **O `taskkill` do Claude Code é perigoso e ninguém avisa.** Em pelo menos duas sessões o executor encerrou o dev server com `taskkill /F /IM node.exe /T`, que mata **todo** processo Node da máquina — não só o Vite. Ninguém reclama porque o comando "funciona". **Sugestão para o kit:** o `CLAUDE.md` de arranque deveria trazer, no nicho Desenvolvimento, a regra de encerrar servidor por **porta ou PID**, nunca por nome de imagem. Aplicado localmente no `CLAUDE.md` deste repo em 2026-07-27.
- **O funil análise → WO → DECISIONS é boa adição, mas não diz onde a análise encontra o STATUS.** Uma análise em curso é trabalho em progresso; o kit não define se ela aparece no STATUS enquanto espera decisão. Aqui a leitura adotada é que sim: análise aberta é linha em «🔧 Em Progresso» até virar decisão.

---

## 📌 Feedback para o Kit de Contexto — leva de 2026-11-15 (template-update v1.142.0, fusão pela base do pacote)

- **Custo da fusão pela base do pacote (pedido da Carta 01):** 2 turnos de chat — inventário num, gravação e WO noutro — e 1 WO (wo0030). Inventário: 93 linhas, ~8.800 caracteres, 11 trechos transplantados no CEREBRO e 2 linhas do pacote cortadas, ambas colisões já julgadas. O que barateou: comparar linha a linha por similaridade (vivo × pacote, limiar 0,6) em vez de ler os 104 KB — 149 das 259 linhas vivas saíram idênticas e não pediram juízo.
- **O que ela deixou passar, até aqui:** a lista de candidatos que veio na carta e no handoff estava meio errada — `taskkill` por PID, `LC_ALL=C.UTF-8 wc -m` e as 23 armadilhas não moravam no CEREBRO (`CLAUDE.md`, o próprio pacote e o CONTEXT). «Pista, não inventário» se confirmou. O resto só a aplicação e o uso dirão.
- **As Instruções do pacote com `Code sim` ainda mandam «sem WO, ENTREGUE o `git commit` pronto».** O CEREBRO do mesmo pacote inverte a regra no modo Code, e a tabela de revogação (v1.104.0) tira o bloco de commit do executor. Num projeto com executor, a linha das Instruções é a única regra do pacote que o transplante teve de cortar por mérito, não por colisão local.
- **O marcador `_(vazio — …)_` de «Técnicas específicas» conta como linha do pacote cortada** no inventário de corte. O manifesto podia dizer que marcador de seção vazia sai ao entrar o primeiro item e não entra na contagem.
- **O pacote não diz que «Fatia» de CEREBRO e Instruções não fecha o merge.** As skills, o `_TEMPLATE.md` de WO e os demais `template` do v1.142.0 ainda pedem comparação (os cinco carimbos devem dizer v1.142.0), então a pasta do pacote não pode ir para o arquivo morto ao fim da fusão dos dois `fusao`.
- **Desvio registrado — forma do feedback (B2 da Fatia 4):** o template põe uma seção «Feedback para o Kit» única no fim do IDEAS, com a nota «Fim do IDEAS»; aqui são levas datadas, uma por template-update, e «🔧 Correções de processo» por último. Mantido: as levas são relato datado, e reorganizá-las reescreveria o registro.
- **A `/wrap` do kit ainda usa «sessão» como cadência** — «o bloco da sessão anterior», «uma sessão futura vai ler». A revogação v1.106.0 trocou essa cadência por turno/conversa; a skill, que é lida antes de trabalhar, ficou para trás.
- **Comparar o pacote anterior com o novo barateou a Fatia 4.** O `diff` v1.138 × v1.142 mostrou que, fora o CEREBRO, mudaram 4 carimbos e um parágrafo; o resto do trabalho era dívida da v1.138, que comparara 4 de 21 arquivos. Sugestão: o `_UPDATE-PROMPT` mandar guardar o pacote anterior até o seguinte chegar, e começar por esse diff.
- **O `.flatdropignore` deste repo citava os marcadores do editor num comentário** (o de abertura e o de fecho do bloco) desde a v1.90; o aviso só chegou ao template depois. Aviso sobre algo que o próprio kit ensinou a escrever podia vir como correção obrigatória no manifesto, não só como comentário novo no template.

---

## 📌 Feedback para o Kit de Contexto — leva de 2026-11-23 (template-update v1.155.0)

- **O sistema operacional esquecido no gerador some sem aviso.** O pacote v1.155.0 veio sem a seção «Ambiente (sistema operacional)» do CEREBRO e sem a linha do Windows das Instruções, porque o dono não marcou o sistema ao gerar. Só a comparação com o pacote anterior mostrou isso. O sistema operacional podia entrar no carimbo de modos do manifesto, com o marcador `## Ambiente (sistema operacional)`, como os outros.
- **A `/wrap` do kit segue com «sessão» como cadência em v1.155.0** («o bloco da sessão anterior», «uma sessão futura vai ler») — já registrado na leva de 2026-11-15; não mudou.
- **As Instruções no painel envelhecem sem ninguém ver.** Neste projeto, o painel ficou anterior à fusão de 2026-11-15 por oito dias: o arquivo do repositório tinha voltado a ter a linha `Git só leitura (GIT_OPTIONAL_LOCKS=0)`, e o painel não. As Instruções não têm carimbo de versão; uma linha final curta («Instruções do kit vX.Y.Z — AAAA-MM-DD») tornaria a divergência visível em toda mensagem.
- **O Git da VM do chat não tem o `core.autocrlf` da máquina do dono.** Num repositório em CRLF na árvore de trabalho, o `git diff --stat` rodado pelo chat acusa o arquivo inteiro como mudado (634 linhas no molde de WO, que mudou 12). `git -c core.autocrlf=true diff --stat` mostra o diff real. Vale uma linha no «Canal do chat»: o diff medido pelo chat em projeto CRLF se lê com essa opção.
- **`wc -m` conta o `\r`, e o teto das Instruções é medido no arquivo errado.** Com o `INSTRUCOES-DO-PROJETO.md` em CRLF na árvore de trabalho, `LC_ALL=C.UTF-8 wc -m` deu 6.909 (acima do teto de 6.900) para um texto de 6.840 — o painel recebe o texto sem `\r`. A regra «meça com `wc -m`» do kit (no CEREBRO e na `/wrap`) pede `tr -d '\r' <` na frente, ou medir o blob: `git show :INSTRUCOES-DO-PROJETO.md | LC_ALL=C.UTF-8 wc -m`. Corrigido na `/wrap` deste projeto pela `wo0040`.

---

## 📌 Feedback para o Kit de Contexto — leva de 2026-12-01

- **O STATUS é «rolante», mas a `/wrap` só acrescenta à «Última Sessão».** Ninguém tem a tarefa de tirar: aqui ela foi de 0 a 24 entradas em 16 dias depois da reescrita de 2026-11-15, e a mesma linha de «Pendente» repetida em duas entradas virou âncora ambígua nas WOs. Neste projeto, o chat enxuga a cada ~10 entradas, movendo sem edição para o `STATUS-archive.md` (CEREBRO, «Técnicas específicas»; decisão do dono, 2026-12-01). O kit podia dizer no molde do STATUS, ou na `/wrap`, quem enxuga e quando.

---

## 📌 Feedback para o Kit de Contexto — leva de 2026-12-04 (template-update v1.172.0)

- **A `wrap` do pacote ainda mede as Instruções com `wc -m` direto.** Na árvore em CRLF ele conta o `\r`, que o painel não recebe (registrado na leva de 2026-11-23); a v1.172.0 não trouxe o `tr -d '\r'`. Este projeto manteve a sua linha por cima da do pacote (DEC-044).
- **O `CLAUDE.md` e a skill `apply-wo` se contradiziam aqui sem nenhum merge acusar:** o primeiro mandava fechar o vermelho com «menu numerado», a segunda com `AskUserQuestion`. O `CLAUDE.md` é `template` e o vivo fica, então a linha velha sobrevive a cada update; só a comparação linha a linha a pegou. Sugestão ao kit: o manifesto apontar as regras que existem nos dois arquivos e precisam dizer o mesmo.
- **O nome da pasta do pacote e o prompt divergiram na data** (`261203-kcm-update-…` na pasta, `261204-…` no prompt colado). A versão batia e o merge seguiu; se a versão também divergisse, o prompt mandaria parar por um motivo que não era o do pacote.

---

## 📌 Feedback para o Kit de Contexto — leva de 2026-12-11

- **A verificação de segurança barrou o chat de acrescentar uma permissão ao `.claude/settings.json`** (`Bash(npm run medir:texto:*)` no `allow`), embora o CEREBRO do kit mande o chat gravar esse arquivo inteiro no canal pasta. Na mesma conversa, tirar a linha do `deny` (`wo0058`) e acrescentar `git pull` (merge v1.172.0) passaram. A regra do kit não distingue *conceder* permissão nova — o que a barreira existe para impedir — de ajustar o resto do arquivo. Sugestão: permissão nova no `allow` vai como pedido ao dono, com a linha exata, nunca gravada pelo chat.
- **A `main` sem upstream quebra o passo 1 da WO de conferência** (`git pull --ff-only`). O molde supõe o upstream configurado; um projeto clonado ou criado sem `-u` não tem. Sugestão: o passo 1 cair para `git fetch` e comparar `HEAD` com `origin/<branch>`, como o Code fez sozinho, ou o kit conferir o upstream ao adotar o método C.

---

## 📌 Feedback para o Kit de Contexto — leva de 2026-12-12

- **Bloco de git colado não garante o push.** O dono colou o bloco e o `push` não saiu; só o `ahead 1` do `git status -sb` no turno seguinte mostrou. O ritual do kit pede `git status --short`, que não mostra isso. Sugestão: o ritual de turno usar `git status -sb` (mostra `ahead`/`behind` na primeira linha) em vez de `--short`.
- **Argumento longo de skill do Code vai em arquivo, não colado:** a regra já estava no CEREBRO («Ao final da conversa», sobre medição), mas não se aplicava explicitamente ao argumento de `/sondar`. Sugestão: a skill `/sondar` aceitar um caminho de arquivo como material e o CEREBRO dizer isso na seção de sonda e exploração.
- **O terminal do chat tem teto de ~3 min por chamada:** `npm ci` junto de outro passo passou do teto e a saída se perdeu. Sugestão: o GUIA, no método C, mandar instalar dependências numa chamada própria.

---

## 🔧 Correções de processo

### 2026-12-12 — O argumento da /sondar entregue colado, e não como arquivo

Em 2026-12-11 o chat entregou o argumento da `/sondar` do motor de cálculo (874 caracteres) num bloco para colar no Code. O dono o salvou à mão num arquivo, `261211-1805.txt`, na raiz do repositório, e passou o arquivo ao Code. O CEREBRO já dizia, em «Ao final da conversa»: o pedido de medição é um arquivo, e se o dono precisou criá-lo à mão, o pedido estava errado. **Regra que fica:** argumento de `/sondar` que passe de uma linha curta vai gravado pelo chat num arquivo da pasta-pai (`AAMMDD-HHMM-sondar-<alvo>.md`), e o bloco entregue ao dono é só `/sondar <caminho do arquivo>`.

### 2026-12-10 — Proposta de conserto antes de ler o código que ela muda

Ao triar o C5 da `/sondar` da exportação, o chat propôs ao dono «montar o link na hora do clique» sem ter lido o `useEffect` que monta o link — e o comentário dele dizia por que não: o Safari recusa a área de transferência depois de esperar uma promessa (análise 261116). O dono aprovou a proposta errada; a leitura na hora de gravar a pegou, e o desenho mudou antes de virar código (DEC-045). **Regra que fica:** a recomendação de conserto que vai para o dono decidir nasce da leitura do trecho que ela muda, não do relatório que apontou o defeito.

### 2026-12-01 — Texto novo curto que já existe no arquivo, e linha repetida como âncora

**O texto novo curto.** A Ed. 9 da `wo0053` trocava três linhas por `  return res;`, que já existia em outros pontos do `logic.js`; a conferência de idempotência do Code («o texto novo já está lá?») deu falso positivo e parou. **Regra que fica:** quando o texto novo é curto ou comum, a WO avisa que ele aparece noutros pontos e diz como conferir — a âncora sumiu e a contagem do texto novo subiu um.

**A linha repetida.** O mesmo «**Pendente:** …» em duas entradas do STATUS obrigou âncoras de três linhas nas `wo0053` e `wo0054`. **Regra que fica:** antes de usar uma linha como âncora, conte-a no arquivo; e texto que o chat escreve para virar âncora depois (o «Pendente» de cada entrada) leva algo que o distinga, como a data.

### 2026-11-26 — Marcador do gerador que sobra na WO, e idempotência por prefixo

**O marcador.** O chat monta as WOs com um gerador que troca marcadores (`CHECKS` e outros) pelo texto final. Na `wo0047`, o do passo 3 da conferência não foi trocado e a WO saiu com a palavra `CHECKS` sozinha, sem contagens. A simulação não pegou porque lê só os blocos de âncora e texto novo, não a WO inteira. Sem dano: o Code relatou e conferiu pelo build e pelo `git diff --stat`.
**Regra que fica:** antes de entregar uma WO gerada, procure no texto final os marcadores do gerador (`grep -nE '\b[A-Z_]{4,}\b'` e olhar o que não é sigla conhecida). Faz parte da simulação, não de uma releitura opcional.

**A idempotência por prefixo.** A Ed. 11 da `wo0047` trocava `…/got-legends/` por `…/`: o texto novo era prefixo da âncora, e o script do Code concluiu «já aplicada» porque achou o texto novo no arquivo. Aplicou à mão.
**Regra que fica:** idempotência se confere pelos dois lados — o texto novo está lá **e** a âncora saiu. Quem escreve a WO avisa quando o texto novo contém a âncora ou é prefixo dela (a `wo0048` avisa).

### 2026-11-17 — Fim de linha se mede com o Git, não com o shell

A `wo0036` avisou que `src/` e `meta/` estão em CRLF na árvore de trabalho. O relatório de aplicação disse que não («crlf=0 por wc/grep»), e o log do dia gravou isso como aprendizado. Remedido pelo chat no mesmo dia, com dois instrumentos que concordam: `git ls-files --eol src/App.jsx` → `i/lf w/crlf`, e `grep -c $'\r$'` → 3.611 linhas com CR em `App.jsx`, 1.581 em `logic.js`, 1.243 em `DECISIONS.md`. Só `STATUS.md` e o log do dia, regravados pelo Code, estão em LF. A causa da leitura errada não foi apurada (suspeita, não conferida: o `grep` do Git Bash não vê o `\r` como o do Linux). Sem dano: as âncoras de uma linha casam nos dois casos — e foi por isso que a WO as usou.

**Regra que fica:** fim de linha se mede com `git ls-files --eol <arquivo>`, que lê os bytes pelo próprio Git e não depende do shell. Contagem de `\r` que contradiz o `git ls-files --eol` acusa o instrumento, não o arquivo — e quem aplica relata a divergência como suspeita, não como correção da WO.

### 2026-07-27 — Procure antes de inserir

A `spec0019` criou uma entrada *Determinação* no `GLOSSARY.md` sem verificar que já havia outra três linhas abaixo. O executor seguiu a âncora — que é o comportamento certo — e reportou; as duas tiveram de ser consolidadas depois.

**Regra que fica:** antes de inserir uma entrada nova em qualquer doc (termo no GLOSSARY, item de backlog no STATUS, ideia no IDEAS, armadilha no CONTEXT), **procure o termo primeiro**. A âncora garante *onde* o texto entra, não que ele já não exista em outro lugar do arquivo. Quem escreve a WO é que tem de olhar; o executor, por desenho, não olha.

### 2026-07-26 — Hipótese de causa precisa vir com teste e com instrução de parada
A `spec0015` diagnosticou o FIX-012 a partir de capturas de tela e chegou à causa errada. O que impediu o estrago foi um portão escrito na própria spec: *rode este teste, interprete assim, e **pare** se contradisser*. O executor rodou, o resultado contradisse, ele parou e trouxe a causa real — sem aplicar código inútil.

**Regra que fica, e que vale para o kit:** quando a causa de um defeito é **hipótese** e não observação — porque quem escreveu a spec não pôde rodar o sistema —, a spec não deve mandar corrigir. Deve mandar **diagnosticar**, dizer o que cada resultado significa, e mandar parar na divergência. O custo é um passo a mais; o benefício é não gravar uma causa errada nos `meta/`, que é um estrago que sobrevive ao commit.

Nota complementar: a resposta certa já estava no `CONTEXT.md` deste projeto, na armadilha 15, escrita três specs antes. **Reler as armadilhas antes de formular uma hipótese** pertence ao ritual de diagnóstico, não ao de escrita.

*(Este item foi perdido uma vez: a `spec0016` o endereçou a uma âncora que já não existia, e o executor registrou a falha em vez de forçar um lugar próximo — que é o comportamento certo. Recuperado pela `spec0017`.)*

### Leva de 2026-07-25

### O chat afirmou "CRLF" no `.flatdropignore` em quatro specs seguidas — e o arquivo é LF
As specs 0008 a 0011 abriram a parte do `.flatdropignore` com um aviso de que o arquivo tinha quebras CRLF e que era preciso preservá-las. **Está errado:** o relatório de aplicação da spec0010 registra `git ls-files --eol` mostrando LF, e o executor manteve o formato real em vez de seguir a spec. O que induziu ao erro foi ler o `_TREE` e o `_MANIFEST` do pacote FlatDrop, esses **sim** em CRLF, e generalizar para o arquivo vizinho.

**Regra que fica:** o chat não afirma final de linha de arquivo que não pode inspecionar. Se importar, a spec pede ao executor que **verifique e preserve o que houver** — nunca nomeia o formato de cor. Vale para qualquer atributo de arquivo que só o Code enxerga: permissão, encoding, presença de BOM.

### As três perguntas ao autor — respondidas em 2026-07-25
Todas viraram DEC-024. Duas fecham, uma fica agendada:

1. **🎲 granulares** — tirados por darem problema; a simplificação agradou. Encerrado.
2. **"Só alteradas"** — tirado por dar problema, e sem utilidade na tela. Encerrado.
3. **Modo Estatístico** — **encerrado em 2026-07-25: fica.** O autor esclareceu que a dúvida vinha dos defeitos que insistiam nele, não do recurso. Com a Fase 3 entregue e o FIX-005 e o FIX-010 aplicados, os defeitos acabaram e a dúvida com eles.

### 2026-07-25 — Refinar o layout da imagem gerada *(aprovado e aplicado em 2026-07-26 — DEC-027)*
A Fase 3 entregou uma imagem correta e **mal distribuída**. Três diagnósticos:

1. **Não preenche o espaço.** As duas colunas têm conteúdos muito diferentes: no modo Build a esquerda tem ~7 linhas e a direita ~30, então a metade inferior esquerda fica vazia. O pedido original dizia, com estas palavras, *"podendo preencher bem o espaço da imagem"*.
2. **Falta a caixa.** O mesmo pedido dizia *"com caixas e formatação, e não só o texto bruto um atrás do outro"*, e o `ROADMAP.md` da F3 repetia. O que saiu é texto corrido em duas colunas.
3. **Falta o cabeçalho de estado.** HP, Determinação e o contador de Magistrais são a primeira coisa que a interface mostra e não estão na imagem em modo nenhum.

**Direção proposta — bandas:** habilidade e vantagens numa faixa de largura total abaixo do cabeçalho (quatro cartões lado a lado), equipamentos abaixo em duas colunas de cartões, e a faixa de estatísticas ao pé.

**A bifurcação:** o pedido original descrevia **três colunas** — *"Habilidades e vantagens em uma coluna, equipamentos em outra, e estatísticas em outra"*. Aquilo veio da tela, onde cada coluna rola por conta própria e altura desigual não custa nada; numa imagem de altura fixa, custa. A escolha é do autor.

**O que isso ensinou:** as três vieram da pergunta *"o que a ferramenta já teve e não tem mais?"*, e nenhuma era defeito. **Recurso ausente não é recurso perdido.** A extração fez certo em registrar sem reimplementar — reimplementar teria trazido de volta exatamente os problemas que os tiraram.
