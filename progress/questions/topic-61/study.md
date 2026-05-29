# Topic 61 Study Guide

- Otázka: Softcomputing a expertní systémy v řízení, fuzzy regulátor, posilované učení
- Primary agent: SZZ SIN Control IoT
- Primary courses: SIN
- Support courses: SFC, SUI
- Generated from: studentské materiály + lokální mapy zdrojů v `context/`

## Zdrojové Odkazy

- Aktivní studentský soubor: [old-66--sin-softcomputing-a-expertni-systemy-v-rizeni-fuzzy-regulator-posilovane-uceni.md](/#/topic/61?file=context%2Fsin-control-iot%2Fincoming%2Fstudent-materials%2Fold-66--sin-softcomputing-a-expertni-systemy-v-rizeni-fuzzy-regulator-posilovane-uceni.md)
- Původní studentský zdroj: [SZZ – NISY.html](/#/topic/61?file=SZZ%20%E2%80%93%20NISY.html)
- Globální výběr studentských zdrojů: [student-source-selection.md](/#/topic/61?file=context%2Fshared%2Fincoming%2Fstudent-source-selection.md)
- Manifest studentských materiálů: [student-materials manifest](/#/topic/61?file=context%2Fshared%2Fincoming%2Fstudent-materials%2Fmanifest.md)
- Referenční soubor: [doc.pdf](/#/topic/61?file=context%2Fsin-control-iot%2Fincoming%2Freference%2Fdoc.pdf)

## Doplnění Z Lokálních Materiálů

- exact: Old softcomputing/expert systems in control question maps to current topic 61.

### Lokální README Mapy

- Source map: [context/sin-control-iot/incoming/slides/README.md](/#/topic/61?file=context%2Fsin-control-iot%2Fincoming%2Fslides%2FREADME.md)

## Topic 61: Expert Systems, Fuzzy Control, RL in Control

- [SIN06a-HierarchicalAndReconfigurableSys.pdf](/#/topic/61?file=context%2Fsin-control-iot%2Fincoming%2Fslides%2FSIN06a-HierarchicalAndReconfigurableSys.pdf): hierarchical and reconfigurable systems.
- [SIN06b-ExpertControlSystems.pdf](/#/topic/61?file=context%2Fsin-control-iot%2Fincoming%2Fslides%2FSIN06b-ExpertControlSystems.pdf): expert control systems.
- [SIN06c-FuzzyControl.pdf](/#/topic/61?file=context%2Fsin-control-iot%2Fincoming%2Fslides%2FSIN06c-FuzzyControl.pdf): fuzzy control.
- [SIN07a-RL.pdf](/#/topic/61?file=context%2Fsin-control-iot%2Fincoming%2Fslides%2FSIN07a-RL.pdf): reinforcement learning in control.
- [SIN05-MDD-DEVS.pdf](/#/topic/61?file=context%2Fsin-control-iot%2Fincoming%2Fslides%2FSIN05-MDD-DEVS.pdf): model-driven/DEVS support where modeling comes up.

Additional RL support is copied from SFC into [../support-sfc/SFC-RL.pdf](/#/topic/61?file=context%2Fsin-control-iot%2Fincoming%2Fsupport-sfc%2FSFC-RL.pdf). Use it only as support for topic 61; SIN remains the primary owner.


## Studentská Kostra

### Studentská kostra: old-66

Expertní řídící systémy

Řídící systém, který využívá expertní systém pro řešení problémů, obsahuje expertní bázi znalostí a její pomocí odvozuje výstupy kontroleru na základě vstupů v reálném čase.

Expertní systém simuluje uvažování experta v daném oboru. Obsahuje inferenční mechanismus a bázi znalostí obsahující fakta typu pravidel if-then. Inferenční mechanismus odvozuje nová fakta ze známých faktů v souladu s pravidly. Typicky kombinuje dopředné a zpětné řetězení pravidel a snaží se komunikací s uživatelem chybějící fakta doplňovat. Pravidla obvykle umožňují pracovat s neurčitostí. Obvykle poskytuje uživateli vysvětlení, jak došel k novým faktům.

Dopředné řetězení pravidel (forward chaining) vychází z faktů a propracovává se pravidly k aplikovatelným závěrům.

Zpětné řetězení pravidel (backward reasoning) vychází z formulace cíle a následného hledání pravidly korespondujících faktů.

Klasifikace:

- Interpretace - inference popisu situací dle dat ze senzorů (Hearsay - speech recognition)

- Predikce - inference pravděpodobných dopadů situací (Preterm birth risk assessment)

- Diagnóza - inference systémových chyb (CADUCEUS - medicine expert system)

- Design - konfigurování objektů za přítomnosti omezení (Mortgage Loan Advisor)

- Plánování - design akcí (Mission Planning for Autonomous Underwater Vehicle)

- Monitoring - srovnávání pozorovaného chování s očekávaným (REACTOR - nuclear energy)

- Debugging - poskytování inkrementálních řešení komplexních problémů (MATLAB)

- Opravy - tvorba plánu k poskytnutí předepsaného řešení (Toxic Spill Crisis Management)

- Instrukce - diagnóza, zhodnocení a oprava chování studentů (SMH.PAL - ADHD studenti)

- Kontrola - interpretace, predikce, oprava a monitorování systémů (Space Shuttle Mis. Con.)

Dále se rozlišuje:

- dohledový expertní řídící systém - zařízení jinak funguje autonomně, interpretuje, predikuje, opravuje a monitoruje zařízení

- přímý (realtime) expertní řídící systém - systém a inference je součástí řídící smyčky zařízení

Fuzzy množiny jsou zobecněním teorie množin umožňujícím částečnou příslušnost prvku množině. Příslušnost je tedy reálné číslo z intervalu <0, 1> a funkce příslušnosti ji přiřazuje každému prvku. Funkce se mohou překrývat a prvek může tedy patřit do několika množin s různými hodnotami příslušnosti současně.

Fuzzy řízení má za úkol emulovat lidského experta. Znalosti experta jsou uloženy ve formě množiny fuzzy pravidel typu if x = small then z = big. Jedná se o lingvistické proměnné, hodnotami jsou termy. Fuzzifikace znamená, že ostrá hodnota stavové proměnné je převeda na míry příslušnosti jednotlivým termům. Fuzzy inference je aplikování pravidel provedením operací na levé straně a vypočítání měr jejich výstupů. Defuzzifikace je sloučení výstupů všech pravidel a získání ostré hodnoty, např. metodou těžiště.

Logické operace se realizují jako operace nad fuzzy množinami:

![Image from original document](/api/files?path=context%2Fsin-control-iot%2Fincoming%2Fstudent-materials%2Fimages%2Fold-66-image-001.png)

Známe-li míry příslušnosti ostrých hodnot vstupních proměnných jednotlivým termům (jako výsledek fuzzifikace), můžeme vypočítat míru pravdivosti předpokladu pravidla. Pravidla se uplatňují do té míry, do jakých platí jejich předpoklad. Funkci příslušnosti termu, odpovídajícího hodnotě výstupní proměnné, ořežeme podle toho, jakou měrou se má pravidlo uplatnit. Výstupy všech pravidel platí současně, proto provedeme sjednocení fuzzy množin všech výstupních termů pro každou výstupní proměnnou a získáme výslednou fuzzy množinu.

Výhody:

- srozumitelné

- nevyžaduje znalost přesných parametrů řízené soustavy

- robustní, odolné vůči chybám

Nevýhody:

- specifikace fuzzy množin pro lingvistické hodnoty může být problematická (hodnoty jsou chápat různě)

- nalezení optimální sady pravidel může být náročné

- nalezení optimálních specifikací fuzzy množin může být náročné

Posilované učení (reinforcement learning)

Agent situovaný v prostředí se může průběžně učit během života na základě interakcí s prostředím. Prostředí je nedostupné (částečně pozorovatelné) a nedeterministické. Zpětná vazba (odměna/trest) přichází jen občas a opožděně. Jedná se o obecný model inteligentního chování v reálném světě.

Agent tedy opakovaně volí akci a provádí ji v prostředí, následně pozoruje stav (částečně) a pozoruje odměnu (občas). Přitom se učí strategii (policy) maximalizující odměnu z libovolného startovního stavu.

Lze popsat Markovskými rozhodovacími procesy s odměnami. MDP jsou konečná množina stavů S, konečná množina akcí A, přechodovou funkcí δ a funkcí odměn r. Pozoruje se stav, vybírá akce použitím nějaké strategie, získá okamžitá odměna a pozoruje nový stav. Funkce π: S → A je strategie. Agent se snaží naučit optimální strategii π* na základě trénovacích dat tvaru <<s, a>, r> maximalizující kumulativní odměnu. Učení s učitelem nelze použít, protože nejsou k dispozici trénovací data tvary <s, a*>, kde a* je optimální akce pro stav s.

Pro danou strategii π se definuje ohodnocení stavů (value function

![Image from original document](/api/files?path=context%2Fsin-control-iot%2Fincoming%2Fstudent-materials%2Fimages%2Fold-66-image-002.png)

) jako kumulovaná budoucí odměna pro čas t a stav s. Pro optimální strategii π* platí, že se pro všechny stavy snažíme kumulovanou odměnu maximalizovat. Výběr optimální akce pro daný stav je následně taková akce, která povede k největší okamžité odměně a zároveň největší kumulativní odměně (V*).

Iterační učení V* v MDP upravuje hodnocení každého stavu podle Bellmanovy rovnice (okamžitá odměna + kumulativní odměna), končí, pokud je změna hodnoty všech stavů dostatečně malá. V konverguje k V*, π k π*. Problémem je, že agent musí znát model prostředí (musí znát funkci přechodů stavů i funkci odměn). Simuluje si, co se stane, a na základě toho vybírá nejlepší akci.

Potřeba znát model lze eliminovat zavedením funkce Q - ohodnocení akcí. Q je funkce zapouzdřující maximální kumulativní ohodnocení stavu V*, funkci přechodu δ a funkci okamžité odměny r.

V = cumulative reward of being in s. Q = cumulative reward of being in s and taking action a.

Naučíme-li se Q, tj. ohodnocení akcí, lze vybrat optimální akci bez explicitní znalosti modelu.

Je-li model stále k dispozici, iterativní učení V lze přeformulovat na učení Q upravením hodnocení podle Bellmanovy rovnice Q konverguje k Q*, π k π*.

Q-Learning pro deterministický POMDP (partially observable markov decision process)

Není k dispozici MDP a model, nelze tedy libovolně procházet stavy modelu jako v případě dynamického programování. Lze ale provádět akce a sledovat stav prostředí a získávat odměny. Matice akcí a stavů je nejprve inicializována náhodně, nebo nulově. Po každé akci agent pozoruje odměnu své akce a aktualizuje její Q hodnotu.

Zde je potřeba vzít v potaz problém Explorace vs. Exploitace. Exploitace je snaha vybírat vždy akci s nejvyšším ohodnocením (Greedy Action Selection). Explorace naproti tomu zkouší a ohodnocuje méně slibné akce, protože dlouhodoběji mohou vést k lepším výsledkům. ε-greedy Action Selection sleduje Greedy Action Selection s pravděpodobností 1-ε, jinak vybírá náhodnou akci. Postupně se ε snižuje k nule pro t blížící se k nekonečnu (jde tedy o jakýsi kompromis). Probabilistic Action Selection znamená, že pravděpodobnost výběru akce je proporcionální k jejímu Q.

V nedeterministickém MDP jsou přechody stochastické (náhodné). Akce ze stavu povede do jiného s nějakou pravděpodobností. Odměna je definována jako střední očekávaná hodnota možné odměny. Bellmanovu rovnici je tedy tímto způsobem nutno modifikovat. Obdobnou úpravu je potřeba udělat pro nedeterministický POMDP. Pro epizodická prostředí lze využít pro učení V a Q metodu Monte Carlo. Ta ohodnotí naráz všechny navštívené stavy (akce), ale až na konci epizody. Problém má tedy s dlouhými nebo nekončícími epizodami.

TD(λ): Temporal Difference Learning

Q learning redukuje rozdíl mezi po sobě následujícími odhady Q. K učení používá jednokrokovou temporální diferenci. Lze ale použít dva kroky, případně n kroků. Použije-li se n kroků (všechny), dá se této opravě přiřadit určitá váha. TD(0) je tedy v podstatě klasický Q-learning (), TD(1) je Monte Carlo.

Model-Based Learning

Reinforced learning je vhodné pro situace, kdy neznáme model prostředí. Q-learning je varianta RL, která nepotřebuje model, a ani s ním explicitně nepracuje, je jednoduchý. Byl-li však k dispozici model, bylo by možné zjistit optimální strategii “offline”, dynamickým programováním. Model se můžeme naučit interakcí s prostředím. Model-free metody tedy provádí výpočet pouze nad stavy, ve kterých agent skutečně je. Mají dobrý real-time výkon, ale neefektivní využití dat. Model-based metody kvalitně ohodnotí všechny možné stavy v každém čase. Data využívají skvěle, ale mají hrozné časové nároky. Dyna algoritmus se dá považovat za middle ground. Každý krok inkrementálně updatuje model na základě nových dat, strategii na základě nových dat, a následně strategii na základě nového modelu.

tl;dr – Dynamické programování a MDP → výpočet V* iteračním řešením Bellmanových rovnic, analogicky lze vypočítat Q* a odtud vyvodit optimální strategii. Učení bez modelu interakcí s prostředím → Q-Learning. Prostředí jsou epizodické/neepizodické, deterministické/nedeterministické. Online → interakcí s reálným prostředím, offline → nad modelem, onpolicy → k učení se použije hodnota akce, kterou agent použil, offpolicy → k učení se použije hodnota nejlepší akce bez ohledu na to, co agent použil, model-based → používá explicitní reprezentaci MDP, model-free → používají se jen hodnoty akcí, tedy Q
