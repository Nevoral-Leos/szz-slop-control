# Old SZZ 52: AGS - Programování BDI agentů v systémech AgentSpeak(L).

## Import Metadata

- Source: `SZZ – NISY.html`
- Source type: old student-made Google Docs export, not official current topic wording
- Old section: 52
- Old course label: AGS
- Mapping status: exact
- Primary/current agent context: szz-ags-multiagent-systems
- Current topic IDs: 48
- Related topic IDs: none
- Mapping note: Old BDI/AgentSpeak question maps to current topic 48.

## Current Topic Mapping

- 48: Programování BDI agentů v systémech AgentSpeak(L)

## Related Current Topics

- None.

## Imported Student Notes

BDI = believes - představy, desires - přání (long-term), intentions - záměry (short-term)

BDI Raova řídící smyčka - opakují se operace:

- Přehodnocování představ na základě nových vjemů.

- Zjištění, zdali se mají přehodnotit záměry / vznikla příležitost. Reaguje na změnu prostředí.

- Výběr nových přání a záměrů podle aktuálních představ.

- Vyhovu je současný plán novým představám a záměrům?

- Pokud ne, plánovač slouží pro sestavování nového plánu pro zvolené záměry podle aktuálních představ.

AgentSpeak(L) je formální výpočetní systém vycházejí z BDI principů, zahrnuje řídící jazyk a interpretátor jazyka a obsahuje představy, cíle (místo přání), akce, plány a spouštěcí události. Příklad realizace takového jazyka je JASON.

Představy - mají formu formulí predikátové logiky (1. řádu), jsou to jednoduchá fakta o okolí nebo o agentovi (styl Prologová databáze). Atomické představy nebo jejich negace jsou literály.

Agent je struktura Ag = <B, P, E, A, I, Sε, So, St>

- B je množina představ, P je množina plánů, E je množina událostí, A je množina akcí, I je množina záměrů, Sε je funkce výběru události, So je funkce výběru aplikovatelného plánu, St je funkce výběru záměru

- Záměr představuje zásobník plánů [p1, p2, …pz]

- Spouštěcí událost je dvojice <d,i>, kde d je událost a i je záměr, který událost vyvolal. Pro externí události je i=T. (tedy žádný záměr)

Cíle jsou dvojího druhu:

- Dosažení (snaží se něčeho dosáhnout): !a(t1 , t2 , ... tn ), !a(t)

- Testování (agent nehledá plán, pouze testuje platnost podmínky): ?a(t1 , t2 , ... tn ), ?a(t)

Spouštěcí události mohou vyvolat plán, který má danou událost definovanou jako spouštěcí. Spouštěcí události tvoří přidání nebo odebrání cíle nebo představy. Existují vnější spouštěcí události (na základě pozorování) a vnitřní spouštěcí události (generované agentem, během vykonávání plánu). Pokud například b(t) je atomická představa, !g(t) a ?g(t) jsou cíle, potom jsou spouštěcí události: +b(t) (přidání představy), –b(t) (odebrání představy), +!g(t) (přidání dosažení cíle), -!g(t) (odebrání dosažení cíle), +?g(t) (přidání testování cíle) a -?g(t) (odebrání testování cíle). Události mohou být vnější (na základě pozorování, nebo žádosti o přijetí cíle) nebo vnitřní, generované agentem během vykonávání plánu.

Akce a(t1, t2, ... tn) – a je akční (predikátový) symbol a t1, t2, ... tn jsou termy. Akcí agent ovlivňuje prostředí, pokud je v množině akcí A, např: pick(apple), drop(apple).

Plán

![Image from original document](images/old-52-image-001.png)

- e je spouštěcí událost, bn jsou podmínky spuštění, hn jsou cíle nebo akce

- např: +location(X): appleLocation(X) <- pick(apple)

- jsem na pozici X, je na pozici X jablko? jestli ano, seber ho.

Unifikátor znamená, že máme-li dvě predikátové formule, tak jsou unifikovatelné, pokud můžeme najít substituci, která po aplikování na obě formule učiní tyto formule logicky ekvivalentní (budou tedy společně pravdivé a společně nepravdivé). Substituce je nahrazení všech výskytů proměnné nějakým termem, tedy množina dvojic takových nahrazení.

Aplikovatelný plán

Plán p má spouštěcí událost ε a nastala událost e, potom plán je:

- relevantní, pokud pro ε a e existuje unifikátor σ (plán jde přiřadit zachycené události a lze v jeho rámci provést odpovídající substituci),

- aplikovatelný, pokud je:

- relevantní a pokud podmínky spuštění sedí s beliefs, jinými slovy:

- existuje substituce θ pro podmínky spuštění B|=( b1 , b2 , .. bm )σθ

- a kompozice substitucí σθ je aplikovatelný unifikátor.

Z aplikovatelných plánů Oε pro událost ε je vybírán plán p, ze kterého se stane záměr, pokud So(Oε) = p a množina záměrů I je aktualizována:

- pokud ε je vnější událost, vytvoří se nový záměr (zásobník plánu s jednou položkou)

- pokud ε je vnitřní událost, vloží se plán na začátek záměru, který událost vyvolal.

Vykonání záměru

Pokud je zvolen záměr i funkcí výběru záznamu St(I) = i, jeho první formule může být buďto některý z cílů, akce, nebo logická konstanta T.

Operační sémantika první formule zvoleného záměru je pro jednotlivé případy (neformálně):

- ?g(t): hledá se nejobecnější unifikátor pro g(t) a B a pokud existuje, je provedena substituce i pro formule ve zbytku plánu

- !g(t): je generována (vnitřní) událost pro sestavení podplánu pro dosažení g(t)

- a(t): akce a(t) je přidána do množiny akcí

- T: případné vyvolání plánu s tělem, které má pouze tuto konstantu, vyvolá substituci následujícího plánu s unifikátorem pro spouštěcí podmínky aktuálního a následujícího plánu.

Příklad, konfigurace:

![Image from original document](images/old-52-image-002.png)

Příklad, událost:

![Image from original document](images/old-52-image-003.png)
