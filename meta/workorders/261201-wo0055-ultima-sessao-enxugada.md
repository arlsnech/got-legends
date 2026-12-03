# wo0055 — Enxuga a «Ultima Sessao» do STATUS

**Data:** 2026-12-01 · **Autora:** raia de planejamento (chat) · **Executor:** Claude Code
**Tipo:** WO de DOC (`meta/STATUS.md`, `meta/STATUS-archive.md`, `meta/CEREBRO.md`, `meta/IDEAS.md`, `logs/2026-12-01.md`). **Toca codigo do produto?** Nao. **Build:** nao precisa (a rede e o `git diff`).
**Config sugerida:** Sonnet, `/effort` baixo.
**Pre-requisito:** `main` @ `c4a03fa` = `origin/main`; fora desta WO, a arvore so tem os tres arquivos da Ed. 0 modificados.
**Base:** pedido do dono em 2026-12-01 11:52: «wo0054 aplicada; relatório na pasta-pai; próxima frente: enxugar a Última Sessão do STATUS». Relatorio `../261201-1149-…-apply-wo0054.txt` lido inteiro pelo chat.
**Depende de:** `wo0054` (`c4a03fa`).

> **Ancoras lidas em:** 2026-12-01, neste turno, do disco em `c4a03fa`, linhas inteiras comparadas sem `\r`, cada ancora com **1** ocorrencia como bloco contiguo:
> - Ed. 1 — `meta/IDEAS.md` (CRLF), 3 linha(s), contendo: `## 🔧 Correções de processo`
> - Ed. 2 — `logs/2026-12-01.md` (LF), 1 linha(s), contendo: `- **Linha repetida de propósito vira âncora ambígua:** o «**Pendente:** …» igual em dua…`
>
> **Simulada pelo chat** numa copia: as 2 edicoes casaram e as contagens abaixo bateram.
>
> **Ancora semantica:** trecho que nao bater EXATAMENTE → **PARE e reporte**. **Idempotencia pelos dois lados:** nas Ed. 1 e 2 o texto novo contem a ancora inteira (no fim na Ed. 1, no comeco na Ed. 2); confira pelas contagens do passo 2.
>
> **Canal dos meta neste ciclo = CODE** (esta WO), menos os tres arquivos da Ed. 0, gravados inteiros pelo chat (curadoria, DEC-035 D2). **Ela faz o papel do fecho: NAO rode `/wrap` depois dela.**
>
> **Proximo comando:** nenhum.

---

## 1. Por que

A «Ultima Sessao» do STATUS tinha 24 entradas desde a reescrita de 2026-11-15 e ja produzia ancora ambigua. O chat moveu as 17 mais antigas, sem edicao, para o `STATUS-archive.md`, e escreveu a regra de quando enxugar.

## Edicao 0 — conferir os arquivos gravados pelo chat

Rode `sha1sum` e compare. **Hash diferente → PARE e reporte.**

````
1ffa27c61fab11675e2f32d38d9f8f4fb220f081  meta/STATUS.md
7c746102d916fc8e529a87cf45bfc37360f00aaf  meta/STATUS-archive.md
ca904eff17b735eee214a61e53596bb5532006c8  meta/CEREBRO.md
````

Os tres em CRLF, como estavam. `git -c core.autocrlf=true diff --stat` esperado nesses tres: STATUS 7+/115-, STATUS-archive 119+, CEREBRO 1+.


## Edicao 1 — `meta/IDEAS.md` · feedback ao kit e correcao de processo (ancora de 3 linhas)

**Ancora:**

````
## 🔧 Correções de processo

### 2026-11-26 — Marcador do gerador que sobra na WO, e idempotência por prefixo
````

**Substituir por:**

````
## 📌 Feedback para o Kit de Contexto — leva de 2026-12-01

- **O STATUS é «rolante», mas a `/wrap` só acrescenta à «Última Sessão».** Ninguém tem a tarefa de tirar: aqui ela foi de 0 a 24 entradas em 16 dias depois da reescrita de 2026-11-15, e a mesma linha de «Pendente» repetida em duas entradas virou âncora ambígua nas WOs. Neste projeto, o chat enxuga a cada ~10 entradas, movendo sem edição para o `STATUS-archive.md` (CEREBRO, «Técnicas específicas»; decisão do dono, 2026-12-01). O kit podia dizer no molde do STATUS, ou na `/wrap`, quem enxuga e quando.

---

## 🔧 Correções de processo

### 2026-12-01 — Texto novo curto que já existe no arquivo, e linha repetida como âncora

**O texto novo curto.** A Ed. 9 da `wo0053` trocava três linhas por `  return res;`, que já existia em outros pontos do `logic.js`; a conferência de idempotência do Code («o texto novo já está lá?») deu falso positivo e parou. **Regra que fica:** quando o texto novo é curto ou comum, a WO avisa que ele aparece noutros pontos e diz como conferir — a âncora sumiu e a contagem do texto novo subiu um.

**A linha repetida.** O mesmo «**Pendente:** …» em duas entradas do STATUS obrigou âncoras de três linhas nas `wo0053` e `wo0054`. **Regra que fica:** antes de usar uma linha como âncora, conte-a no arquivo; e texto que o chat escreve para virar âncora depois (o «Pendente» de cada entrada) leva algo que o distinga, como a data.

### 2026-11-26 — Marcador do gerador que sobra na WO, e idempotência por prefixo
````

## Edicao 2 — `logs/2026-12-01.md` · log: a Ultima Sessao enxugada

**Ancora:**

````
- **Linha repetida de propósito vira âncora ambígua:** o «**Pendente:** …» igual em duas entradas do STATUS obrigou âncoras de três linhas nas `wo0053` e `wo0054`. O Pendente novo leva a data, para não repetir.
````

**Substituir por:**

````
- **Linha repetida de propósito vira âncora ambígua:** o «**Pendente:** …» igual em duas entradas do STATUS obrigou âncoras de três linhas nas `wo0053` e `wo0054`. O Pendente novo leva a data, para não repetir.

---

## Raia do chat (wo0055, «Última Sessão» enxugada)

### Feito
- `wo0054` aplicada (`c4a03fa`, relatório `261201-1149`).
- Frente escolhida pelo dono: enxugar a «Última Sessão» `[relatado pelo dono]`. O chat leu o STATUS inteiro, moveu sem edição as 17 entradas de 2026-11-15 a 2026-11-26 (`wo0030` a `wo0047`) para o fim do `meta/STATUS-archive.md` (Parte 3) e deixou a última da conversa anterior (`wo0048`) e as desta. Conferido por script: toda linha que saiu do STATUS está no arquivo morto, fora o item do backlog sobre o próprio crescimento, que foi resolvido. O STATUS passou de 246 para 138 linhas (`wc -l`).
- Antes de mover, cada «Pendente» das entradas movidas foi conferido: fechado por uma entrada seguinte ou registrado em DEC.
- A regra («Última Sessão» guarda a conversa em curso e a última entrada da anterior; passando de ~10, o chat enxuga) foi para o cabeçalho do STATUS e para o CEREBRO, «Técnicas específicas». Feedback ao kit e a correção de processo do dia no IDEAS.

### Decisões
- `/wrap` continua acrescentando; quem enxuga é o chat `[decisão do dono, 2026-12-01, ao escolher a frente]`. Sem DEC nova: é regra de higiene, registrada no CEREBRO.
````

---

## Armadilhas desta WO

- **Fim de linha:** `meta/IDEAS.md` em CRLF; `logs/2026-12-01.md` em LF. Grave no fim de linha da ancora.
- **Ed. 1:** a secao nova de feedback entra ANTES de «🔧 Correções de processo», nao no fim do arquivo (o fim do IDEAS e outra secao).
- **Ed. 0:** nao reescreva nem «arrume» os tres arquivos: o hash e o do byte gravado.

## Depois de aplicar — conferencia antes do commit

1. **Quem roda:** quem aplica. `git status --short` → `meta/STATUS.md`, `meta/STATUS-archive.md`, `meta/CEREBRO.md`, `meta/IDEAS.md`, `logs/2026-12-01.md` e esta WO.
2. **Quem roda:** quem aplica. Contagens (LINHAS; `tr -d '\r'` antes):
   - `meta/STATUS.md`: `grep -c "^### "` → **8**; `grep -c "^- \[ \] \*\*«💬 Última Sessão» voltou a crescer"` → **0** (a frase segue citada, uma vez, na entrada nova); `tail -1` → `**Pendente:** escolher a próxima frente (backlog), a partir do enxugamento de 2026-12-01.`
   - `meta/STATUS-archive.md`: `grep -c "^# Parte 3"` → **1**
   - `meta/IDEAS.md`: `grep -c "^## 📌 Feedback para o Kit de Contexto — leva de 2026-12-01"` → **1**; `grep -c "^### 2026-12-01 — Texto novo curto"` → **1**; `grep -c "^## 🔧 Correções de processo"` → **1**
   - `logs/2026-12-01.md`: `grep -c "^## Raia do chat (wo0055"` → **1**
3. **Quem roda:** quem aplica. `git -c core.autocrlf=true diff --stat` → nada em `src/`.

## Commit

````
docs(meta): enxuga a Ultima Sessao do STATUS e escreve a regra de quando enxugar
````

Depois do commit: `git push`. Relatorio em `../AAMMDD-HHMM-code-got-legends-planner-apply-wo0055.txt`.
