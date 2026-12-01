# wo0053 — C3/C4: toda porta de entrada limpa o que nao existe ou nao vale no lugar

**Data:** 2026-12-01 · **Autora:** raia de planejamento (chat) · **Executor:** Claude Code
**Tipo:** WO de CODIGO (`src/logic.js`, `src/App.jsx`) + registro (`meta/STATUS.md`, `meta/DECISIONS.md`, `meta/CHANGELOG.md`, `logs/2026-12-01.md`). **Build:** SIM, `npm run build` antes do commit.
**Config sugerida:** Sonnet, `/effort` medio (diff exato, ja simulado).
**Pre-requisito:** `main` @ `601a633` = `origin/main`, arvore limpa (fora esta WO).
**Base:** pedido do dono em 2026-12-01 10:10: «wo0052 aplicada; relatório na pasta-pai; próxima frente: C3/C4 (ids que não existem nas outras portas)». Relatorio `../261201-0957-…-apply-wo0052.txt` lido inteiro pelo chat.
**Depende de:** `wo0052` (`601a633`).

> **Ancoras lidas em:** 2026-12-01, neste turno, do disco em `601a633`, linhas inteiras comparadas sem `\r`, cada ancora com **1** ocorrencia como bloco contiguo:
> - Ed. 1 — `src/logic.js` (CRLF), 1 linha(s), contendo: `import { CLASSES, GEAR, CLASS_EXCLUSIVE_CHARM_PROPS, CLASS_EXCLUSIVE_CHARM_PERKS, REQUI…`
> - Ed. 2 — `src/logic.js` (CRLF), 2 linha(s), contendo: ` * NÃO confere se os ids existem em data.js: id desconhecido não quebra o`
> - Ed. 3 — `src/logic.js` (CRLF), 1 linha(s), contendo: ` * @returns {{ ok: boolean, build?: Object, fixed?: number, error?: string, code?: stri…`
> - Ed. 4 — `src/logic.js` (CRLF), 2 linha(s), contendo: `  const { build, fixed } = clampPropValues(normalizeLegendaryProps(saved.build));`
> - Ed. 5 — `src/logic.js` (CRLF), 1 linha(s), contendo: `    return { ok: true, name: json.name, build: result.build, fixed: result.fixed };`
> - Ed. 6 — `src/logic.js` (CRLF), 28 linha(s), contendo: ` * Esvazia o que a build cita e o data.js não tem mais — item de um slot,`
> - Ed. 7 — `src/logic.js` (CRLF), 1 linha(s), contendo: ` * Depois de validar, esvazia o que não existe mais (dropUnknownIds).`
> - Ed. 8 — `src/logic.js` (CRLF), 1 linha(s), contendo: `      res = r.ok ? { ok: true, build: r.build, name: typeof payload.n === 'string' ? pa…`
> - Ed. 9 — `src/logic.js` (CRLF), 3 linha(s), contendo: `  if (!res.ok) return res;`
> - Ed. 10 — `src/App.jsx` (CRLF), 3 linha(s), contendo: `  return en ? ʼ${fixed} properties were out of the item's range and were adjustedʼ`
> - Ed. 11 — `src/App.jsx` (CRLF), 1 linha(s), contendo: `      onOpenBuild(r.build, entry.name || '', fixedNote(r.fixed, lang))`
> - Ed. 12 — `src/App.jsx` (CRLF), 5 linha(s), contendo: `    const droppedNote = !r.dropped ? ''`
> - Ed. 13 — `meta/STATUS.md` (CRLF), 1 linha(s), contendo: `- [ ] **C3/C4 — só o link limpa id que não existe** ʼ[medido pelo Code, /sondar de 2026…`
> - Ed. 14 — `meta/STATUS.md` (CRLF), 3 linha(s), contendo: `O dono pediu o corte ʼ[relatado pelo dono, 2026-12-01]ʼ. CHANGELOG: ʼ[Não lançado]ʼ esv…`
> - Ed. 15 — `meta/DECISIONS.md` (CRLF), 1 linha(s), contendo: `- Item ou propriedade que o ʼdata.jsʼ não tem continua fora deste conserto (C3/C4 do ba…`
> - Ed. 16 — `meta/CHANGELOG.md` (CRLF), 1 linha(s), contendo: `_Nada ainda._`
> - Ed. 17 — `logs/2026-12-01.md` (LF), 1 linha(s), contendo: `Versão 1.1.1 a cortar pela ʼwo0052ʼ. Backlog: C3/C4, C6, cópias do ʼGUIA_COMPLETOʼ, ʼnp…`
>
> **Simulada pelo chat** numa copia em `601a633`: as 17 edicoes casaram em ordem; `npm run build` verde (33 modulos); prova de vida no Node 15 de 15 (1.200 `randomBuild` sem mudanca nem aviso; onze casos montados, cada um conta 1; link do README com 0).
>
> **Ancora semantica:** trecho que nao bater EXATAMENTE → **PARE e reporte**. As ancoras de varias linhas sao um bloco contiguo. **Idempotencia pelos dois lados:** texto novo presente **e** ancora fora; nas Ed. 10, 14, 15 e 17 o texto novo COMECA pela ancora — ali confira que ela aparece **uma** vez, seguida do texto novo.
>
> **Canal dos meta neste ciclo = CODE** (esta WO). **Ela faz o papel do fecho: NAO rode `/wrap` depois dela.**
>
> **Proximo comando:** nenhum. Depois do push, o dono faz o roteiro de tela (Ed. 17, no log).

---

## 1. Por que

C3: so o link passava por `dropUnknownIds`; salvo, `.json` e codigo antigo nao. C4: ela nao conferia propriedade, vantagem, Sopro do Ronin nem vinculo do amuleto. Agora `deserializeBuild` chama `dropUnknownIds` (as quatro portas passam por ele), e ela confere todo campo que guarda id — inclusive o que existe mas nao vale no lugar (tipo do item no slot, P da propriedade, tier da tecnica). Detalhe na DEC-042 (Ed. 15).


## Edicao 1 — `src/logic.js` · importa SLOT_TYPES

**Ancora:**

````
import { CLASSES, GEAR, CLASS_EXCLUSIVE_CHARM_PROPS, CLASS_EXCLUSIVE_CHARM_PERKS, REQUIRED_PERKS } from './data.js';
````

**Substituir por:**

````
import { CLASSES, GEAR, CLASS_EXCLUSIVE_CHARM_PROPS, CLASS_EXCLUSIVE_CHARM_PERKS, REQUIRED_PERKS, SLOT_TYPES } from './data.js';
````

## Edicao 2 — `src/logic.js` · comentario de hasBuildShape

**Ancora:**

````
 * NÃO confere se os ids existem em data.js: id desconhecido não quebra o
 * cálculo (medido em 2026-11-16) e o aviso dele é trabalho da Fatia 2 (link).
````

**Substituir por:**

````
 * NÃO confere se os ids existem em data.js: isso é de dropUnknownIds, que
 * deserializeBuild chama logo depois desta forma mínima (DEC-042).
````

## Edicao 3 — `src/logic.js` · deserializeBuild: doc do retorno

**Ancora:**

````
 * @returns {{ ok: boolean, build?: Object, fixed?: number, error?: string, code?: string }}
````

**Substituir por:**

````
 * @returns {{ ok: boolean, build?: Object, dropped?: number, fixed?: number, error?: string, code?: string }}
 *   dropped: escolhas que não existem mais ou não valem no lugar, esvaziadas por
 *   dropUnknownIds (DEC-042), para quem abre avisar.
````

## Edicao 4 — `src/logic.js` · deserializeBuild limpa ids em toda porta

**Ancora:**

````
  const { build, fixed } = clampPropValues(normalizeLegendaryProps(saved.build));
  return { ok: true, build, fixed };
````

**Substituir por:**

````
  // Primeiro o que não existe ou não vale no lugar (DEC-042), depois a faixa
  // das propriedades que sobraram (DEC-041): as quatro portas passam por aqui.
  const { build: known, dropped } = dropUnknownIds(saved.build);
  const { build, fixed } = clampPropValues(normalizeLegendaryProps(known));
  return { ok: true, build, dropped, fixed };
````

## Edicao 5 — `src/logic.js` · decodeBuild repassa dropped

**Ancora:**

````
    return { ok: true, name: json.name, build: result.build, fixed: result.fixed };
````

**Substituir por:**

````
    return { ok: true, name: json.name, build: result.build, dropped: result.dropped, fixed: result.fixed };
````

## Edicao 6 — `src/logic.js` · dropUnknownIds confere tudo que guarda id

**Ancora:**

````
/**
 * Esvazia o que a build cita e o data.js não tem mais — item de um slot,
 * técnica, habilidade — e conta quantos foram. Build de link pode ter sido
 * montada numa versão anterior da ferramenta; slot vazio com aviso é melhor que
 * slot fantasma. NÃO confere propriedade e vantagem de item que existe.
 * @param {Object} build  build já validada por deserializeBuild
 * @returns {{ build: Object, dropped: number }}
 */
export function dropUnknownIds(build) {
  const cls = getClass(build.classId);
  let dropped = 0;
  const gear = {};
  for (const [slot, st] of Object.entries(build.gear)) {
    if (st?.itemId && !getItem(st.itemId)) {
      dropped++;
      gear[slot] = slot === 'charm' ? { ...emptySlot(), linkedClass: build.classId } : emptySlot();
    } else {
      gear[slot] = st;
    }
  }
  const techs = { ...build.techs };
  for (const tier of Object.keys(techs)) {
    if (techs[tier] && !cls.techs.some(t => t.id === techs[tier])) { dropped++; techs[tier] = null; }
  }
  let abilityId = build.abilityId;
  if (abilityId && !cls.abilities.some(a => a.id === abilityId)) { dropped++; abilityId = null; }
  return dropped ? { build: { ...build, gear, techs, abilityId }, dropped } : { build, dropped: 0 };
}
````

**Substituir por:**

````
/**
 * Esvazia o que a build cita e não existe mais no data.js, ou existe mas não
 * vale naquele lugar, e conta quantos foram (DEC-042). Confere todo campo que
 * guarda id: o item de cada slot (e se o tipo dele cabe no slot), a propriedade
 * de P1/P2 (no item efetivo, e se vale naquele P), as duas vantagens, a técnica
 * de cada tier (e se é daquele tier), a habilidade e o Sopro do Ronin. Build de
 * fora pode ter sido montada numa versão anterior da ferramenta, ou editada à
 * mão; escolha vazia com aviso é melhor que escolha fantasma.
 * O vínculo do amuleto passa a ser o da classe da build, em silêncio: ele é
 * automático (DEC-015), então outro valor não é escolha de ninguém.
 * NÃO confere restrição de classe do item nem perk obrigatório (REQUIRED_PERKS).
 * @param {Object} build  build com a forma mínima e classe conhecida
 * @returns {{ build: Object, dropped: number }}
 */
export function dropUnknownIds(build) {
  const cls = getClass(build.classId);
  let dropped = 0;
  let changed = false;
  const gear = {};
  for (const [slot, st] of Object.entries(build.gear)) {
    const raw = st.itemId ? getItem(st.itemId) : null;
    if (st.itemId && (!raw || !SLOT_TYPES[slot]?.includes(raw.type))) {
      dropped++;
      gear[slot] = slot === 'charm' ? { ...emptySlot(), linkedClass: build.classId } : emptySlot();
      continue;
    }
    let next = st;
    if (slot === 'charm' && next.linkedClass !== build.classId) {
      next = { ...next, linkedClass: build.classId };
      changed = true;
    }
    if (raw) {
      // Amuleto com classBinding: props e perks de classe só existem no item efetivo
      const item = slot === 'charm' ? getEffectiveCharm(raw.id, next.linkedClass) : raw;
      for (const ps of ['p1', 'p2']) {
        const propId = next[ps].propId;
        const P = ps.toUpperCase();
        if (propId && !item.props.some(p => p.id === propId && p.sl.includes(P))) {
          dropped++;
          next = { ...next, [ps]: { propId: null, value: 0 } };
        }
      }
      for (const pk of ['perk1', 'perk2']) {
        if (next[pk] && !item.perks.some(p => p.id === next[pk])) {
          dropped++;
          next = { ...next, [pk]: null };
        }
      }
    }
    gear[slot] = next;
  }
  const techs = { ...build.techs };
  for (const tier of Object.keys(techs)) {
    if (techs[tier] && !cls.techs.some(t => t.id === techs[tier] && t.tier === tier)) { dropped++; techs[tier] = null; }
  }
  let abilityId = build.abilityId;
  if (abilityId && !cls.abilities.some(a => a.id === abilityId)) { dropped++; abilityId = null; }
  // O Sopro só existe no Ronin, e a variante depende da técnica do tier III
  let roninBreath = build.ronin_breath ?? null;
  if (roninBreath !== null
      && !(build.classId === 'ronin' && getBreathVariants({ ...build, techs }).some(b => b.id === roninBreath))) {
    dropped++;
    roninBreath = null;
  }
  return dropped || changed
    ? { build: { ...build, gear, techs, abilityId, ronin_breath: roninBreath }, dropped }
    : { build, dropped: 0 };
}
````

## Edicao 7 — `src/logic.js` · decodeBuildLink: doc

**Ancora:**

````
 * Depois de validar, esvazia o que não existe mais (dropUnknownIds).
````

**Substituir por:**

````
 * deserializeBuild já esvazia o que não existe mais (dropUnknownIds, DEC-042).
````

## Edicao 8 — `src/logic.js` · decodeBuildLink repassa dropped (link novo)

**Ancora:**

````
      res = r.ok ? { ok: true, build: r.build, name: typeof payload.n === 'string' ? payload.n : '', fixed: r.fixed } : r;
````

**Substituir por:**

````
      res = r.ok ? { ok: true, build: r.build, name: typeof payload.n === 'string' ? payload.n : '', dropped: r.dropped, fixed: r.fixed } : r;
````

## Edicao 9 — `src/logic.js` · decodeBuildLink nao limpa de novo

**Ancora:**

````
  if (!res.ok) return res;
  const { build, dropped } = dropUnknownIds(res.build);
  return { ...res, build, dropped };
````

**Substituir por:**

````
  return res;
````

## Edicao 10 — `src/App.jsx` · openNote junta os dois avisos

**Ancora:**

````
  return en ? `${fixed} properties were out of the item's range and were adjusted`
    : `${fixed} propriedades estavam fora da faixa do item e foram ajustadas`
}
````

**Substituir por:**

````
  return en ? `${fixed} properties were out of the item's range and were adjusted`
    : `${fixed} propriedades estavam fora da faixa do item e foram ajustadas`
}

/**
 * Aviso completo ao abrir uma build: as escolhas esvaziadas por dropUnknownIds
 * (DEC-042) e as propriedades ajustadas (DEC-041). As portas que abrem — clique
 * num salvo, link ou código — usam esta mesma frase.
 * @param {{ dropped?: number, fixed?: number }} r  resultado de deserializeBuild ou decodeBuildLink
 * @param {string} lang
 * @returns {string}  vazio quando nada mudou
 */
function openNote(r, lang) {
  const n = r.dropped || 0
  const en = lang === 'en'
  const dropped = !n ? ''
    : n === 1
      ? (en ? '1 choice in this build is no longer valid and was cleared' : '1 escolha desta build não vale mais e ficou vazia')
      : (en ? `${n} choices in this build are no longer valid and were cleared` : `${n} escolhas desta build não valem mais e ficaram vazias`)
  return [dropped, fixedNote(r.fixed, lang)].filter(Boolean).join(' · ')
}
````

## Edicao 11 — `src/App.jsx` · abrir um salvo usa openNote

**Ancora:**

````
      onOpenBuild(r.build, entry.name || '', fixedNote(r.fixed, lang))
````

**Substituir por:**

````
      onOpenBuild(r.build, entry.name || '', openNote(r, lang))
````

## Edicao 12 — `src/App.jsx` · abrir link ou codigo usa openNote

**Ancora:**

````
    const droppedNote = !r.dropped ? ''
      : r.dropped === 1
        ? tl('1 item desta build não existe mais e ficou vazio', '1 item of this build no longer exists and was cleared')
        : tl(`${r.dropped} itens desta build não existem mais e ficaram vazios`, `${r.dropped} items of this build no longer exist and were cleared`)
    const note = [droppedNote, fixedNote(r.fixed, lang)].filter(Boolean).join(' · ')
````

**Substituir por:**

````
    const note = openNote(r, lang)
````

## Edicao 13 — `meta/STATUS.md` · backlog: C3/C4 vira a conferencia de tela

**Ancora:**

````
- [ ] **C3/C4 — só o link limpa id que não existe** `[medido pelo Code, /sondar de 2026-11-27]`: `dropUnknownIds` roda só em `decodeBuildLink`; o salvo e o `.json` importado não passam por ele. E ele não confere `ronin_breath`, `perk1`/`perk2`, `propId` nem `linkedClass`.
````

**Substituir por:**

````
- [ ] **Conferência de tela da `wo0053`** (C3/C4, DEC-042): roteiro em `logs/2026-12-01.md`, «Roteiro de tela da wo0053». Só depois do deploy do push.
````

## Edicao 14 — `meta/STATUS.md` · Ultima Sessao: C3/C4

**Ancora:**

````
O dono pediu o corte `[relatado pelo dono, 2026-12-01]`. CHANGELOG: `[Não lançado]` esvaziado e `[1.1.1] — 2026-12-01` aberto sem reorganizar as subseções; `package.json` e lock em 1.1.1; tag anotada `v1.1.1` no commit da versão. **Fecha o «Pendente» da entrada acima.**

**Pendente:** escolher a próxima frente (backlog). Nada pendente de aplicação.
````

**Substituir por:**

````
O dono pediu o corte `[relatado pelo dono, 2026-12-01]`. CHANGELOG: `[Não lançado]` esvaziado e `[1.1.1] — 2026-12-01` aberto sem reorganizar as subseções; `package.json` e lock em 1.1.1; tag anotada `v1.1.1` no commit da versão. **Fecha o «Pendente» da entrada acima.**

**Pendente:** escolher a próxima frente (backlog). Nada pendente de aplicação.

### 2026-12-01 — C3/C4: toda porta limpa o que não existe ou não vale no lugar (wo0053, DEC-042)

Frente escolhida pelo dono `[relatado pelo dono, 2026-12-01]`. `deserializeBuild` passa a chamar `dropUnknownIds`, então salvo, `.json`, código antigo e link limpam igual; `dropUnknownIds` passa a conferir também o tipo do item no slot, a propriedade em P1/P2, as duas vantagens, o tier da técnica e o Sopro do Ronin, e devolve o vínculo do amuleto à classe da build. O aviso ao abrir junta as escolhas esvaziadas e as propriedades ajustadas (`openNote`). **Fecha o «Pendente» da entrada acima.**

**Pendente:** conferência de tela pelo dono (backlog).
````

## Edicao 15 — `meta/DECISIONS.md` · DEC-042 no fim

**Ancora:**

````
- Item ou propriedade que o `data.js` não tem continua fora deste conserto (C3/C4 do backlog).
````

**Substituir por:**

````
- Item ou propriedade que o `data.js` não tem continua fora deste conserto (C3/C4 do backlog).

---

## DEC-042 — Toda porta limpa o que não existe ou não vale no lugar

**Data:** 2026-12-01 · **Status:** aceita · **Aplicada pela** `wo0053`

### Contexto
A `/sondar` de 2026-11-27 achou o C3 e o C4: só o link passava por `dropUnknownIds`, e ele só conferia o item de cada slot, a técnica e a habilidade. Um salvo antigo ou um `.json` com id que o `data.js` não tem mais abria com a escolha fantasma; propriedade, vantagem, Sopro do Ronin e vínculo do amuleto não eram conferidos em porta nenhuma. O dono escolheu esta frente em 2026-12-01 `[relatado pelo dono]`.

### Decisão
- `deserializeBuild` chama `dropUnknownIds` antes de `clampPropValues` (DEC-041). Como as quatro portas passam por ele, todas limpam igual, e `decodeBuildLink` deixa de limpar à parte.
- `dropUnknownIds` esvazia, e conta, o que não existe **ou não vale naquele lugar**: item que não existe ou cujo tipo não cabe no slot; propriedade que o item efetivo não tem ou que não vale naquele P; vantagem fora do pool do item efetivo; técnica que não é daquele tier; habilidade da classe; Sopro do Ronin fora do Ronin ou sem a técnica de tier III que o libera.
- O vínculo do amuleto volta à classe da build **sem contar**: ele é automático (DEC-015), então outro valor não é escolha de ninguém.
- Abrir um salvo, um código ou um link avisa numa frase só (`openNote`): as escolhas esvaziadas e as propriedades ajustadas.

### Alternativas consideradas
- **Recusar a build inteira** quando um id não vale: perderia o resto, que abre bem. Escolha vazia com aviso deixa a pessoa completar.
- **Só os ids que não existem**, como a sondagem pedia ao pé da letra: deixaria passar a técnica de outro tier e a propriedade de P2 no P1, que o cálculo soma sem erro. O custo de conferir era o mesmo laço.

### Consequências
- **Não conferido:** a restrição de classe do item (`by`) e o perk obrigatório (`REQUIRED_PERKS`) — a regra mora nos dois juntos (DEC-014, DEC-018) e pede conserto próprio.
- A importação de `.json` limpa em silêncio, como na DEC-041: o modal lista, não abre. O salvo já fica limpo.
- Medido na simulação `[medido pelo chat, Node]`: 1.200 builds de `randomBuild` passam sem nenhuma mudança e sem aviso; cada um dos onze casos montados à mão conta exatamente 1; o link do README abre com 0.
````

## Edicao 16 — `meta/CHANGELOG.md` · Corrigido do [Nao lancado]

**Ancora:**

````
_Nada ainda._
````

**Substituir por:**

````
### Corrigido
- **Toda build que entra — salvo, `.json`, código ou link — esvazia o que não existe mais ou não vale ali** (DEC-042): item que não existe ou não cabe no slot, propriedade, vantagem, técnica de outro tier, habilidade e Sopro do Ronin. Antes só o link limpava, e só item, técnica e habilidade. Abrir um salvo, um código ou um link avisa quantas escolhas ficaram vazias.
````

## Edicao 17 — `logs/2026-12-01.md` · log: wo0053 e o roteiro

**Ancora:**

````
Versão 1.1.1 a cortar pela `wo0052`. Backlog: C3/C4, C6, cópias do `GUIA_COMPLETO`, `npm run deploy` e a «Última Sessão» crescendo.
````

**Substituir por:**

````
Versão 1.1.1 a cortar pela `wo0052`. Backlog: C3/C4, C6, cópias do `GUIA_COMPLETO`, `npm run deploy` e a «Última Sessão» crescendo.

---

## Raia do chat (wo0053, C3/C4)

### Feito
- `wo0052` aplicada: versão 1.1.1 em `601a633`, tag `v1.1.1` no GitHub (relatório `261201-0957`).
- Frente escolhida pelo dono: C3/C4 `[relatado pelo dono]`. `wo0053` escrita e simulada numa cópia (build verde; 15 de 15 no Node). DEC-042.
- Arquivo de teste `261201-teste-c3c4.json` gravado na pasta-pai (fora do Git): uma build «Teste C3» com quatro escolhas que não valem.

### Decisões
- DEC-042: a limpeza confere também o que existe mas não vale no lugar (tipo no slot, P de propriedade, tier da técnica). Fica de fora a restrição de classe com perk obrigatório.

### Roteiro de tela da wo0053 (dono, depois do deploy do push)
**Antes de tudo:** confira no GitHub que o commit `fix(builds): limpa ids que nao existem ou nao valem em toda porta de entrada` está na `main` e que o workflow dele terminou verde. Fazer no `arlsnech.github.io/got-legends/`.
1. Abrir `https://arlsnech.github.io/got-legends/#b=1.vVIxboQwEPzKaWorCqRzexV9emsxG7AwxrHNJdHJf48Mh0QuVYpcN54d7YzWc4WDxCvHxKfzy8kaN0KghbxCW4qx6SARaVoCGQhQa6xJX4V1i7UCYXbGqTYwpQESG1AtRYZAYj3EsqqBROA3qwJbmjwEmmbf0OwwC_RMoehHSuSoIJN4WjNslPKcAhMEfFXGPsx-HXfkZqU1BC5kF4Z8fqqygK-Pqs1wF5Qxh7Ha-fKoIXEhl6jnSb0vrBzNij9NTIwsEMj13P3IRUHP98r7dL99_x7rdiE9UJiOAW6if_ETKH3g7lyacOhB-amP6lEpVrf6YW45528`. **Certo:** rodapé «Build "Teste C3 link" aberta — 4 escolhas desta build não valem mais e ficaram vazias»; Katana Pétrea com Dano Corpo a Corpo 10% e a Vantagem II vazia; Longo Alcance vazio; nenhuma técnica marcada na Vantagem I. (Antes do conserto, o mesmo link dizia «1 item…».)
2. Trocar para EN e repetir o 1. **Certo:** «… — 4 choices in this build are no longer valid and were cleared».
3. Gaveta → «⬆ Importar» → `261201-teste-c3c4.json` (pasta-pai). **Certo:** a linha «Teste C3» aparece válida; importar; clicar nela abre com os mesmos quatro campos vazios e **sem** a nota (a importação limpa em silêncio).
4. Salvo antigo com ids que não valem. **Isto troca os salvos do github.io neste navegador.** No console, colar a linha abaixo, apertar F5, abrir a gaveta e clicar em «Teste C3 salvo». **Certo:** rodapé com «4 escolhas desta build não valem mais e ficaram vazias».
   ```
   localStorage.setItem('gotlegends_v1_builds', '[{"version":"1.0","game":"got-legends","id":"mx4pwpwhqet42","name":"Teste C3 salvo","createdAt":"2026-12-01T13:13:28.865Z","build":{"classId":"samurai","abilityId":null,"ronin_breath":"breath_base","techs":{"I":"refl_relamp","II":null,"III":null},"gear":{"katana":{"itemId":"katana_petrea","p1":{"propId":"dano_cc","value":0.1},"p2":{"propId":null,"value":0},"perk1":null,"perk2":"vantagem_que_nao_existe"},"ranged":{"itemId":"arco_que_nao_existe","p1":{"propId":null,"value":0},"p2":{"propId":null,"value":0},"perk1":null,"perk2":null},"charm":{"itemId":null,"p1":{"propId":null,"value":0},"p2":{"propId":null,"value":0},"perk1":null,"perk2":null,"linkedClass":"samurai"},"gw1":{"itemId":null,"p1":{"propId":null,"value":0},"p2":{"propId":null,"value":0},"perk1":null,"perk2":null},"gw2":{"itemId":null,"p1":{"propId":null,"value":0},"p2":{"propId":null,"value":0},"perk1":null,"perk2":null}}}}]')
   ```
5. Regressão: o link de exemplo do README abre sem nota; o link «Teste C2» (log de 2026-11-27) segue com «2 propriedades… ajustadas» e nada mais.
````

---

## Armadilhas desta WO

- **Fim de linha (medido com `git ls-files --eol`):** `src/*.js*`, `meta/STATUS.md`, `meta/DECISIONS.md` e `meta/CHANGELOG.md` em CRLF; `logs/2026-12-01.md` em LF. Grave cada trecho no fim de linha da propria ancora; nao normalize.
- **Ed. 14:** a linha `**Pendente:** escolher a próxima frente (backlog). Nada pendente de aplicação.` aparece **duas** vezes no STATUS (a da `wo0048` e a da `wo0052`). Por isso a ancora tem TRES linhas (o paragrafo da 1.1.1, a linha em branco e o Pendente) — casa so no fim do arquivo.
- **Ed. 6:** substitui a funcao `dropUnknownIds` inteira, com a docstring. Ela usa `getBreathVariants` e `getEffectiveCharm`, que ja existem no arquivo, e `SLOT_TYPES`, que a Ed. 1 importa.
- **Ed. 9:** o fim de `decodeBuildLink` vira so `return res;` — a limpeza ja aconteceu em `deserializeBuild`. Chamar `dropUnknownIds` de novo zeraria o `dropped`.
- **Ed. 17:** o roteiro traz um link longo e um comando de console longo; copie os blocos inteiros, sem quebrar linha.
- **Nao rode o servidor de desenvolvimento:** a conferencia de tela e do dono, no site publicado.

## Depois de aplicar — conferencia antes do commit

1. **Quem roda:** quem aplica. `npm run build` → **0 erros**, 33 modulos.
2. **Quem roda:** quem aplica. Prova de vida, na raiz do repo:
   `node -e "import('./src/logic.js').then(async L=>{const b=L.createEmptyBuild('samurai');b.gear.ranged.itemId='nao_existe';b.gear.katana={...b.gear.katana,itemId:'katana_petrea',perk2:'nada'};b.techs.II='nada';b.ronin_breath='breath_base';b.gear.charm.linkedClass='ronin';const r=L.deserializeBuild({game:'got-legends',build:b});const k=await L.decodeBuildLink(await L.encodeBuildLink(b,'T'));let n=0;for(let i=0;i<400;i++){const x=L.randomBuild(L.createEmptyBuild(['samurai','hunter','ronin','assassin'][i%4]));if(L.deserializeBuild({game:'got-legends',build:x}).dropped)n++}console.log(r.dropped,r.build.gear.charm.linkedClass,k.dropped,n)})"`
   → `4 samurai 4 0`
3. **Quem roda:** quem aplica. Contagens (LINHAS; `tr -d '\r'` antes):
   - `src/logic.js`: `grep -c "dropUnknownIds(saved.build)"` → **1**; `grep -c "const { build, dropped } = dropUnknownIds(res.build);"` → **0**; `grep -c "SLOT_TYPES } from './data.js'"` → **1**
   - `src/App.jsx`: `grep -c "^function openNote"` → **1**; `grep -c "openNote(r, lang)"` → **3** (a definicao e os dois usos); `grep -c "const droppedNote"` → **0**
   - `meta/DECISIONS.md`: `grep -c "^## DEC-042"` → **1**; `meta/STATUS.md`: `grep -c "C3/C4 — só o link"` → **0**, `grep -c "Conferência de tela da \`wo0053\`"` → **1**, `tail -1` → `**Pendente:** conferência de tela pelo dono (backlog).`
   - `meta/CHANGELOG.md`: `grep -c "^_Nada ainda._"` → **0**
4. **Quem roda:** quem aplica. `git status --short` → os seis arquivos e esta WO. **Nao responde:** se a tela ficou certa — isso e o roteiro do dono.

## Commit

````
fix(builds): limpa ids que nao existem ou nao valem em toda porta de entrada
````

Corpo sugerido (um `-m` por linha): `C3: deserializeBuild chama dropUnknownIds; salvo, json, codigo e link limpam igual` · `C4: confere tipo no slot, propriedade, vantagens, tier da tecnica e Sopro do Ronin; vinculo do amuleto segue a classe` · `aviso unico ao abrir (openNote)` · `DEC-042`. Depois: `git push`. Relatorio em `../AAMMDD-HHMM-code-got-legends-planner-apply-wo0053.txt`.
