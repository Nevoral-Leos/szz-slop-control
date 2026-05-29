# Old SZZ 59: SFC - Hrubé množiny (definice, aproximační prostory).

## Import Metadata

- Source: `SZZ – NISY.html`
- Source type: old student-made Google Docs export, not official current topic wording
- Old section: 59
- Old course label: SFC
- Mapping status: extra-old-topic
- Primary/current agent context: szz-sfc-soft-computing
- Current topic IDs: none
- Related topic IDs: 55
- Mapping note: Old rough-set question is not a current standalone SZZ topic; keep as SFC background only.

## Current Topic Mapping

- None; old topic is background/unmatched for the current 62-topic list.

## Related Current Topics

- 55: Fuzzy množiny, fuzzy k-means, fuzzy logika, fuzzy řízení a neuro-fuzzy systémy

## Imported Student Notes

![Image from original document](images/old-59-image-001.png)

Teorie hrubých množin pracuje s daty uloženými v tabulkách. (Řádky jsou entity.) Tyto tabulky určují dva typy atributů pro každý prvek univerza:

1. podmínkové atributy (např. symptomy pacientů)

2. rozhodovací atributy (např. diagnostikované nemoci, rozhoduje se na základě podmínkových)

Nad univerzem (záznamy v tabulce) lze vytvořit relaci ekvivalence podle všech jednotlivých atributů (např. pacienti se stejnou teplotou). Dle těchto relací lze pak vytvořit rozklady univerza, čímž vznikají podmnožiny obsahující prvky univerza, které jsou podle jednoho (i více) z atributů (ať už podmínkových či rozhodovacích) ekvivalentní.

![Image from original document](images/old-59-image-002.png)

Prvkům rozkladu rozhodovacích atributů se říká pojmy (tj. množiny obsahující prvky se stejnou hodnotou daného rozhodovacího atributu).

Například pro R3 = {(u, v), u a v mají stejný srdeční problém} platí R*3 = {Y1, Y2} = {{a, b, d}, {c, e, f}}, kde Y1 a Y2jsou pojmy (srdeční problém hrozí, resp. nehrozí).

Indukce pravidel

Jednotlivé rozklady a jejich ekvivalenční třídy jsou:

- R1* = {R11, R12} = {{a,b,c}, {d,e,f}} (mají stejnou teplotu)

- R2* = {R21, R22, R23} = {{a,b}, {c,d}, {e,f}} (mají stejný tlak)

- R3* = {Y1, Y2} = {{a,b,d}, {c,e,f}} (mají stejný srdeční problem)

Lze definovat i rozklady na složených relacích (součin rozkladů jednotlivých relací): R4* = (R1 ⋂ R2)* = {X1, X2, X3, X4} = {{a,b}, {c}, {d}, {e,f}}

Teorie hrubých množin slouží k mapování rozkladů podmínkových atributů na pojmy (tvořené rozhod. atributem). Pro konzistentní (všechny kombinace podmínek mají stejný výsledek, nelze mit dva lidi se stejnými podmínky a různými hodnotami rozhodovacího atributu) záznamy z tabulky lze vytvořit (indukovat) pravidla jednoduše:

Nechť máme R4, pak s uvažováním předchozího rozdělení R3 (vytvořeno rozhodovacím atributem) můžeme snadno odvodit následující pravidla:

if X1 then Y1 ⇒ if {a, b} then {a, b, d} (pouze sem rozepsal R41 a R31)

if X2 then Y2 ⇒ if {c} then {c ,e, f}

if X3 then Y1 ⇒ if {d} then {a ,b, d}

if X4 then Y2 ⇒ if {e, f} then {c, e, f}

Aproximační prostor je dvojice S = (U, R), kde U je univerzum prvků a R ⊆ U × U je relace ekvivalence.

- ekvivalenčním třídám relace R se v terminologii Aproximačních prostorů říká elementární množiny v S (ti co mají stejný tlak)

- každé sjednocení libovolných elementárních množin je definovatelná (rozlišitelná) množina v S (lze v nich rozlišit elementární množiny, př. sjednoceni lidi s vysokym a nizkym tlakem)

- množina, která není definovatelnou množinou: hrubá množina v S (např 1 s nizkym a jeden s vysokym -> nelze rozlišit)

Nechť X ⊆ U a nechť Xi jsou ekv. třídy (elementarni tridy). Pak lze definovat:

![Image from original document](images/old-59-image-003.png)

Dolní aproximace - tj. sjednocení všech elementárních množin, které jsou podmnožinami X

Horní aproximace - tj. sjednocení všech elementárních množin, jejichž průnik s X je neprázdný

množina X je rozlišitelná ⇔ dolní aprox = horní aprox.

množina X není rozlišitelná (hrubá) ⇔ dolní aprox. != horní aprox.

Příklad:

Pro relaci R2 = {(u, v), u a v mají stejný krevní tlak} jsou elementárními množinami množiny X1 = {a, b}, X2 = {c, d} a X3 = {e, f, g}.

Definovatelnou (rozlišitelnou) množinou v aproximačním prostoru S = (U, R2) je pak například množina X1 ∪ X2 = {a, b, c, d}.

Pro nedefinovatelnou (hrubou - jelikož nevznikla sjednocením elementárních množin) množinu v S, např. X = {b, c, d} pak platí:

![Image from original document](images/old-59-image-004.png)

Indukce pravidel na aproximačním prostoru

- pravidla indukovaná z dolní aproximace (poz. oblasti) jsou pro jakýkoli pojem jistá

- pravidla induk. z hraniční oblasti jsou nejistá a zavádí se pro ně faktor důvěry

Faktor důvěry

Při indukci pravidel pro podmínkový parametr Xi a pojem Yj je vytvořeno pravidlo:

if Xi then Yj s faktorem důvěry α = |Xi ∩ Yj| / |Xi| (tj. počet prvků v hraniční oblasti, které vyhovují danému pojmu / počet prvků v hraniční oblasti)

Příklad nad nekonzistentní tabulkou (nekonzistence je v f, g v srdecnim problému):

![Image from original document](images/old-59-image-005.png)

R*4 = {X1, X2, X3, X4}, {{a, b}, {c}, {d}, {e, f, g}}

R*3 = {Y1, Y2} = {{a, b, d, g}, {c, e, f}}

Pravidla jistá:

- Jestliže teplota je normální a krevní tlak je střední, pak srdeční problém hrozí if X2 then Y2 → if {c} then {c, e, f}

- Jestliže teplota je vyšší a krevní tlak je střední, pak srdeční problém nehrozí if X3 then Y1 → if {d} then {a, b, d, g}

- Jestliže teplota je normální a krevní tlak je nízký, pak srdeční problém nehrozí if X1 then Y1 → if {a, b} then {a, b, d, g}

Pravidla nejistá:

- Jestliže teplota je vyšší a krevní tlak je vyšší, pak srdeční problém ne s faktorem důvěry 0.33: if X4 then Y1 → if {e, f, g} then {a, b, d, g} with α = |{g}| / |{e, f, g}| = 1/3 = 0.33

- Jestliže teplota je vyšší a krevní tlak je vyšší, pak srdeční problém ano, faktor důvěry 0.67 if X4 then Y2 → if {e, f, g} then {c, e, f} with α = |{e, f}| / |{e, f, g}| = 2/3 = 0.67

Použití hrubých množin při dolování z dat

Vstupem do dolování je datový sklad - opět tabulka obsahující podmínkové a rozhodovací atributy. Nad relacemi ekvivalence podle těchto atributů jsou utvořeny rozklady.

Postup pro indukci konzistentních pravidel:

hledání pozitivních oblastí na jednotlivých podmínkových atributech pro každý prvek rozkladu se zjistí, zda není celý podmnožinou některého pojmu. Poté následuje stejný proces pro dvojice, (trojice, …) podmínkových atributů. Konec nastane při konzistentní tabulce v případě, že všechny řádky tabulky jsou zachyceny v indukovaných pravidlech.

U nekonzistentní tabulky je postup stejný, ovšem rozklady, které „zbydou“ jsou hrubými množinami a pravidla z nich odvozená jsou uvedena pro všechny varianty pojmů a ohodnocená faktorem důvěry.
