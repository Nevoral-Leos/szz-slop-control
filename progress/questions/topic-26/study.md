# Topic 26 Study Guide

- Otázka: Klasifikace formálních jazyků, Chomského hierarchie, vlastnosti a rozhodnutelnost
- Primary agent: SZZ TIN Theoretical CS
- Primary courses: TIN
- Support courses: FLP
- Generated from: studentské materiály + lokální mapy zdrojů v `context/`

## Zdrojové Odkazy

- Aktivní studentský soubor: [old-18--tin-klasifikace-formalnich-jazyku-chomskeho-hierarchie-vlastnosti-formalnich-jaz.md](/#/topic/26?file=context%2Ftin-theoretical-cs%2Fincoming%2Fstudent-materials%2Fold-18--tin-klasifikace-formalnich-jazyku-chomskeho-hierarchie-vlastnosti-formalnich-jaz.md)
- Původní studentský zdroj: [context/shared/incoming/student-sources/avs_sui_upa_flp_msp_prl_tin-1.pdf](/#/topic/26?file=context%2Fshared%2Fincoming%2Fstudent-sources%2Favs_sui_upa_flp_msp_prl_tin-1.pdf)
- Globální výběr studentských zdrojů: [student-source-selection.md](/#/topic/26?file=context%2Fshared%2Fincoming%2Fstudent-source-selection.md)
- Manifest studentských materiálů: [student-materials manifest](/#/topic/26?file=context%2Fshared%2Fincoming%2Fstudent-materials%2Fmanifest.md)

## Doplnění Z Lokálních Materiálů

- exact: Old Chomsky hierarchy/formal-language classification question matches current topic 26.

### Lokální README Mapy

- Source map: [context/tin-theoretical-cs/incoming/slides/README.md](/#/topic/26?file=context%2Ftin-theoretical-cs%2Fincoming%2Fslides%2FREADME.md)

## Topic 26: Formal Languages, Chomsky Hierarchy, Properties, Decidability

- [tin-pr01-rj1.pdf](/#/topic/26?file=context%2Ftin-theoretical-cs%2Fincoming%2Fslides%2Ftin-pr01-rj1.pdf): theoretical CS introduction and regular-language foundations.
- [tin-pr03-bj.pdf](/#/topic/26?file=context%2Ftin-theoretical-cs%2Fincoming%2Fslides%2Ftin-pr03-bj.pdf): context-free languages; use for hierarchy placement and CFL properties.
- [tin-pr09-nr.pdf](/#/topic/26?file=context%2Ftin-theoretical-cs%2Fincoming%2Fslides%2Ftin-pr09-nr.pdf): decidability limits; use for decidability/undecidability distinctions.


## Studentská Kostra

### Studentská kostra: old-18

### 62. Klasifikace formálních jazyků (Chomského hierarchie), vlastnosti formálních jazyků a jejich rozhodnutelnost.

Odkaz na video: SZZ: Chomského hierarchie a vlastnosti jazyků

Video pokrývá témata: Chomského hierarchie a vlastnosti jazyků. Gramatika. Třídy gramatik. Chomského
hierarchie. Ukázka gramatik. Operace nad jazyky. Klasické problémy jazyků. Konečné jazyky. Regulární
jazyky. Deterministické bezkontextové jazyky. Bezkontextové jazyky. Deterministické kontextové
jazyky. Kontextové jazyky. Rekurzivní jazyky. Rekurzivně vyčíslitelné jazyky. Zjemnění Chomského
hierarchie.

### Gramatiky

Gramatika je čtveřice G = (N, Σ, P, S), kde
- N je konečná, neprázdná množina neterminálů (abeceda neterminálních symbolů)
- Σ je konečná, neprázdná množina terminálů (abeceda terminálních symbolů), kde N ∩ Σ =∅
- P ⊆ (N ∪ Σ)*N(N ∪ Σ)* × (N ∪ Σ)* je konečná množina pravidel
- S ∈ N je startující neterminál

Ať G = (N, Σ, P, S) je gramatika. Řetězec a ∈ (N ∪ Σ)* nazveme větnou formou, řetězec b ∈ Σ* nazveme
větou. Definujeme relaci derivačního kroku ⇒ mezi větnými formami jako (βαγ ⇒ βδγ) ⇔ β, γ, δ ∈ (N ∪
Σ)* ∧ α ∈ (N ∪ Σ)*N(N ∪ Σ)* ∧ (α, δ) ∈ P, tedy část větné formy α obsahující alespoň jeden
neterminální symbol je možné v rámci derivačního kroku nahradit za větnou formu δ, pokud to umožňuje
nějaké pravidlo gramatiky.

Ať G = (N, Σ, P, S) je gramatika, pak jazyk generovaný gramatikou je množina vět L(G) = {w ∈ Σ* | S
⇒+ w}.

Lze definovat různé třídy gramatik, jež se budou vzájemně lišit povoleným tvarem pravidel. Ať G =
(N, Σ, P, S) je gramatika. Dle typu pravidel rozlišujeme následující gramatiky.

### Obecná (neomezená) gramatika (gramatika typu 0)

- P ⊆ (N ∪ Σ)*N(N ∪ Σ)* × (N ∪ Σ)*, P je konečná množina
- neklademe žádné omezení na nejobecnější tvar pravidel, podstatné pouze je, aby na levé straně
  každého pravidla byl alespoň jeden neterminál

### Kontextová gramatika (gramatika typu 1)

- pravidla mají některý z následujících tvarů:
  - (βAγ, βαγ), kde β, γ ∈ (N ∪ Σ)* ∧ α ∈ (N ∪ Σ)+ ∧ A ∈ N
    - takové pravidlo vyžaduje určitý kontext kolem přepisovaného neterminálu, bez nějž není možné
      pravidlo použít
    - tento kontext zůstane zachován i po přepsání neterminálu A
    - neterminál A zde není možné přepsat na ε
  - (S, ε), pokud se S nevyskytuje na pravé straně žádného pravidla
    - toto pravidlo zajišťuje, aby gramatika mohla generovat řetězec ε
- alternativně lze kontextovou gramatiku zavést tak, že obsahuje pravidla s následujícími
  vlastnostmi:
  - (α, β), kde α ∈ (N ∪ Σ)*N(N ∪ Σ)* ∧ β ∈ (N ∪ Σ)+ ∧ |α| <= |β|
    - tato pravidla mají stejnou podobu jako u neomezených gramatik, na levé straně musí být alespoň
      jeden neterminál, na pravé cokoliv
    - nevyžaduje se zde přenášení kontextu jako v případě předchozí definice
    - pravidla ale musí být nezkracující, tedy pravá strana pravidla se musí skládat alespoň z
      tolika symbolů jako levá strana, což u neomezených gramatik nepožadujeme
    - opět si všimněme, že čistě pomocí tohoto typu pravidel nelze vygenerovat řetězec ε o délce 0,
      neboť už starující neterminál má délku 1
  - (S, ε), pokud se S nevyskytuje na pravé straně žádného pravidla
    - speciální pravidlo, které nám dovoluje vygenerovat ε
- jde o omezenou variantu obecných gramatik, tedy každá kontextová gramatika splňuje definici obecné
  gramatiky, ale existují obecné gramatiky, které nejsou kontextové

### Bezkontextová gramatika (gramatika typu 2)

- P ⊆ N × (N ∪ Σ)*, P je konečná množina
- pravidla mají vždy na levé straně právě jeden neterminál a žádný terminál, pravá strana je
  libovolná
- jde o omezenou variantu kontextových gramatik, tedy každá bezkontextová gramatika (ovšem dodatečně
  upravená tím způsobem, že neobsahuje epsilon pravida s výjimkou pravidla S → ε, přičemž S není na
  pravé straně žádného pravidla) splňuje definici kontextové gramatiky, ale existují kontextové
  gramatiky, které nejsou bezkontextové

### Regulární gramatika (gramatika typu 3)

- pravidla mají některý z následujících tvarů (pravá regulární gramatika):
  - (A, aB), kde A, B ∈ N ∧ a ∈ Σ

  - (A, a), kde A ∈ N ∧ a ∈ Σ
  - (A, ε), kde A ∈ N
- alternativně lze regulární gramatiku zavést následovně (levá regulární gramatika):
  - (A, Ba), kde A, B ∈ N ∧ a ∈ Σ
  - (A, a), kde A ∈ N ∧ a ∈ Σ

  - (A, ε), kde A ∈ N
- další alternativa (pravá lineární gramatika):
  - (A, wB), kde A, B ∈ N ∧ w ∈ Σ*

  - (A, w), kde A ∈ N ∧ w ∈ Σ*
- další alternativa (levá lineární gramatika):
  - (A, Bw), kde A, B ∈ N ∧ w ∈ Σ*
  - (A, w), kde A ∈ N ∧ w ∈ Σ*
- jde o omezenou variantu bezkontextových gramatik, tedy každá regulární gramatika splňuje definici
  bezkontextové gramatiky, ale existují bezkontextové gramatiky, které nejsou regulární

### Chomského hierarchie jazyků

Ať Σ je abeceda. Množina 2Σ* je nespočetná třída všech jazyků nad abecedou Σ. Chomského hierarchie
jazyků je hierarchie následujících významných podtříd třídy 2Σ* definovaných pomocí gramatik:
- ℒ3 - třída regulárních jazyků
  - třída jazyků generovaných regulárními gramatikami (gramatikami typu 3)
- ℒ2 - třída bezkontextových jazyků
  - třída jazyků generovaných bezkontextovými gramatikami (gramatikami typu 2)
- ℒ1 - třída kontextových jazyků
  - třída jazyků generovaných kontextovými gramatikami (gramatikami typu 1)
- ℒ0 - třída rekurzivně vyčíslitelných jazyků
  - třída jazyků generovaných obecnými gramatikami (gramatikami typu 0)

### Přičemž platí

ℒ3 ⊂ ℒ2 ⊂ ℒ1 ⊂ ℒ0 ⊂ 2Σ*, tedy
- každý regulární jazyk je bezkontextový

- každý bezkontextový jazyk je kontextový
- každý kontextový jazyk je rekurzivně vyčíslitelný
- existuje bezkontextový jazyk, který není regulární
  - neregularitu lze dokázat pomocí Pumping lemmatu pro regulární jazyky, případně pomocí
    Myhill-Nerodovy věty
  - bezkontextovost lze ukázat konstrukcí bezkontextové gramatiky
  - L = {anbn | n >= 0}
- existuje kontextový jazyk, který není bezkontextový
  - nebezkontextovost lze dokázat pomocí Pumping lemmatu pro bezkontextové jazyky
  - kontextovost lze ukázat konstrukcí kontextové gramatiky
  - L = {anbncn | n >= 0}
- existuje rekurzivně vyčíslitelný jazyk, který není kontextový
  - nekontextovost lze dokázat pomocí diagonalizace, případně pomocí redukce (redukcí typicky
    ukážeme silnější vlastnost, tedy nerekurzivitu)
  - rekurzivní vyčíslitelnost lze ukázat konstrukcí neomezené gramatiky
  - HP: L = {<M>#<w> | <M> je kód Turingova stroje, <w> je kód řetězce a M zastaví na w}
- existuje jazyk, který není rekurzivně vyčíslitelný
  - lze dokázat pomocí diagonalizace, případně pomocí redukce
  - co-HP: L = {<M>#<w> | <M> je kód Turingova stroje, <w> je kód řetězce a M cyklí na w}

### Operace nad formálními jazyky

Ať Σ je abeceda, 𝕃 je třída jazyků, kde 𝕃 ⊆ 2Σ*, a ať ○ : (2Σ*)n →2Σ* je n-ární operace na množině

2Σ*. Třída 𝕃 je uzavřena na operaci ○, pokud ∀L1, L2, …, Ln ∈ 𝕃 : ○(L1, L2, …, Ln) ∈ 𝕃. Neformálně
řečeno, pokud operace přijme na vstup pouze jazyky ze třídy 𝕃, výsledkem bude opět jazyk ze třídy 𝕃.

### V kontextu formálních jazyků se typicky bavíme o operacích

- binární operace sjednocení ∪

  - L1 ∪ L2 ≜ {w ∈ Σ* | w ∈ L1 ∨ w ∈ L2}
  - množina řetězců univerza, které patří do jazyka L1 nebo do jazyka L2
  - {a, b, ab} ∪ {bbb} = {a, b, ab, bbb}

- binární operace průniku ∩
  - L1 ∩ L2 ≜ {w ∈ Σ* | w ∈ L1 ∧ w ∈ L2}
  - množina řetězců univerza, které patří do jazyka L1 i do jazyka L2
  - {a, b, ab} ∩ {bbb, b} = {b}

- binární operace rozdílu \
  - L1 \ L2 ≜ {x ∈ Σ* | x ∈ L1 ∧ x ∉ L2}
  - množina řetězců univerza, které patří do jazyka L1, ale nepatří do jazyka L2
  - {a, b, ab} \ {bbb, b} = {a, ab}

- unární operace doplňku (komplementu) ‾, co-
  - ‾L1 = co-L1 ≜ {x ∈ Σ* | x ∉ L1}
  - množina řetězců univerza, které nepatří do jazyka L1

- binární operace konkatenace ·
  - L1 · L2 ≜ {x1 · x2 ∈ Σ* | x1 ∈ L1 ∧ x2 ∈ L2}
  - množina řetězců univerza, které lze rozdělit na dvě části tak, že první z nich patří do jazyka
    L1 a druhá z nich do jazyka L2
  - {a, b, ab} · {bbb, b} = {abbb, bbbb, abbbb, ab, bb, abb}
- unární operace reverzace R
  - LR ≜ {xR | x ∈ L}
  - množina řetězců univerza, které jsou reverzací řetězců jazyka L
  - {abbb, bbbb, abbbb, ab, bb, abb}R = {bbba, bbbb, bbbba, ba, bb, bba}
- iterace *
  - L* ≜ ∪[k = 0 → ∞] Lk

  - množina řetězců univerza, které jsou konkatenací konečně mnoha řetězců z jazyka L
  - {a}* = {an | n >= 0}
- pozitivní iterace +
  - L+ ≜ ∪[k = 1 → ∞] Lk
  - L+ = L*L
  - {a}+ = {an | n >= 1}
- nekonečné sjednocení
  - sjednocení nekonečně mnoha jazyků
- nekonečný průnik
  - průnik nekonečně mnoha jazyků

### Klasické problémy formálních jazyků

Ať Σ je abeceda. Dále ať M je nějaký výpočetní model reprezentující jazyk L(M) ∈ 2Σ* (konečný
automat, zásobníkový automat, Turingův stroj, gramatika,...). Definujeme:
- problém náležitosti
  - Je dán výpočetní model M a řetězec w ∈ Σ*. Platí, že w ∈ L(M)?
  - Je daný řetězec přijímán/generován daným výpočetním modelem?
- problém prázdnosti
  - Je dán výpočetní model M. Platí, že L(M) = ∅?
  - Přijímá/generuje daný výpočetní model prázdný jazyk?
- problém neprázdnosti
  - Je dán výpočetní model M. Platí, že ∃w ∈ Σ* : w ∈ L(M)?
  - Přijímá/generuje daný výpočetní model neprázdný jazyk?
- problém univerzality
  - Je dán výpočetní model M. Platí, že L(M) = Σ*?
  - Přijímá/generuje daný výpočetní model univerzální jazyk?
- problém konečnosti
  - Je dán výpočetní model M. Platí, že ∃n ∈ ℕ : |L(M)| = n?
  - Přijímá/generuje daný výpočetní model konečný jazyk?
- problém inkluze
  - Jsou dány dva výpočetní modelu stejného typu M1, M2. Platí, že L(M1) ⊆ L(M2)?
  - Jsou jazyky daných výpočetních modelů v relaci inkluze?
- problém ekvivalence
  - Jsou dány dva výpočetní modelu stejného typu M1, M2. Platí, že L(M1) = L(M2)?
  - Jsou jazyky daných výpočetních modelů v relaci shodné?
- problém regularity
  - Je dán výpočetní model M. Platí, že L(M) ∈ ℒ3?
  - Přijímá/generuje daný výpočetní model regulární jazyk?

Ať Σ je abeceda, 𝕃 je třída jazyků, kde 𝕃 ⊆ 2Σ*. Problém P (na nějž je odpověď ano, nebo ne) je pro
třídu 𝕃 rozhodnutelný, pokud existuje úplný Turingův stroj rozhodující jazyk problému P. Jinak je
tento problém nerozhodnutelný. Pokud existuje Turingův stroj, který jazyk problému P přijímá, ale
neexistuje úplný Turingův stroj, který tento jazyk rozhoduje, pak je tento problém částečně
rozhodnutelný.

Jinak řečeno, problém P je pro třídu 𝕃 rozhodnutelný právě tehdy, pokud existuje algoritmus, který
na vstup přijímá libovolnou instanci daného problému a v konečném čase pro každou takovou instanci
korektně skončí s korektním výsledkem (se správnou odpovědí pro daný problém) – tedy odpovídající TS
nikdy necyklí.

Například problém prázdnosti je pro třídu regulárních jazyků rozhodnutelný, neboť jazyk {<A> | <A>
je kód konečného automatu A s abecedou Σ, kde L(A) = ∅} je rekurzivní, tedy existuje úplný Turingův
stroj, který tento jazyk rozhoduje. Ovšem problém prázdnosti pro třídu kontextových jazyků
rozhodnutelný není, neboť jazyk {<M> | <M> je kód nedeterministického lineárně omezeného automatu s
abecedou Σ, kde L(M) = ∅} není rekurzivní, neexistuje žádný úplný Turingův stroj, který by tento
problém rozhodoval.

### Významné třídy jazyků a jejich vlastnosti

V následujícím textu budou představeny podrobněji jednotlivé třídy Chomského hiarerchie. Navíc bude
představeno několik dalších významných podtříd třídy 2Σ*, které však nejsou definovány pomocí
gramatik.

### Konečné jazyky

### Třída konečných jazyků ℒFIN je třída jazyků přijímána/generována

- konečnými automaty bez dosažitelných a současně ukončujících cyklů
- regulárními výrazy bez iterace
- regulárními gramatikami bez rekurze Každý konečný jazyk je regulární, ale existuji regulární
  jazyky, které nejsou konečné, tedy

### ℒFIN ⊂ ℒ3

Příkladem regulárního jazyka, který není konečný, je L = {an | n >= 0}.

### Uzávěrové vlastnosti. Třída konečných jazyků je uzavřena na

- sjednocení
- průnik
- rozdíl
- konkatenaci
- reverzaci

### Třída konečných jazyků není uzavřena na

- doplněk
  - co-∅ = Σ* ∉ ℒFIN
- iteraci
  - {a}* = {an | n >= 0} ∉ ℒFIN
- pozitivní iteraci
  - {a}+ = {an | n >= 1} ∉ ℒFIN

Rozhodnutelné problémy. Pro třídu konečných jazyků jsou rozhodnutelné problémy
- náležitosti
  - pro deterministický konečný automat A = (Q, Σ, δ, s0, F) bez dosažitelných a současně
    ukončujících cyklů a w ∈ Σ* lze v konečném čase otestovat, zda ∃f ∈ F : (s0, w) ⊢* (f, ε), tedy
    zda při čtení řetězce w skončíme v koncovém stavu
- prázdnosti
  - pro deterministický konečný automat A = (Q, Σ, δ, s0, F) bez dosažitelných a současně
    ukončujících cyklů lze v konečném čase spočítat množinu dosažitelných stavů R ⊆ Q a otestovat,
    zda R ∩ F = ∅, tedy zda jsou všechny koncové stavy nedosažitelné
- neprázdnosti
  - pro deterministický konečný automat A = (Q, Σ, δ, s0, F) bez dosažitelných a současně
    ukončujících cyklů lze v konečném čase spočítat množinu dosažitelných stavů R ⊆ Q a otestovat,
    zda R ∩ F ≠ ∅, tedy zda je některý koncový stav dosažitelný
- univerzality
  - triviálně rozhodnutelné, žádný konečný jazyk nemůže být univerzální

- konečnosti
  - triviálně rozhodnutelné, každý konečný jazyk je konečný
- inkluze
  - pro automaty A1, A2 bez dosažitelných a současně ukončujících cyklů lze v konečném čase ověřit,
    zda platí L(A1) ∩ co-L(A2) = ∅
- ekvivalence
  - pro automaty A1, A2 bez dosažitelných a současně ukončujících cyklů lze v konečném čase ověřit,
    zda platí L(A1) ⊆ L(A2) ∧ L(A2) ⊆ L(A1)

### Regulární jazyky

### Třída regulárních jazyků ℒ3 je třída jazyků přijímána/generována

- regulárními gramatikami
- konečnými automaty
- regulárními výrazy

Každý regulární jazyk je deterministický bezkontextový, ale existuji deterministické bezkontextové
jazyky, které nejsou regulární, tedy ℒ3 ⊂ ℒDZA

Příkladem deterministického bezkontextového jazyka, který není regulární, je L = {anbn | n >= 0}.

### Uzávěrové vlastnosti. Třída regulárních jazyků je uzavřena na

- sjednocení
- průnik
- rozdíl
- konkatenaci
- reverzaci
- doplněk
- iteraci
- pozitivní iteraci

Rozhodnutelné problémy. Pro třídu regulárních jazyků jsou rozhodnutelné problémy
- náležitosti
  - pro A = (Q, Σ, δ, s0, F), w ∈ Σ* lze v konečném čase otestovat, zda ∃f ∈ F : (s0, w) ⊢* (f, ε),
    tedy zda při čtení řetězce w skončíme v koncovém stavu
- prázdnosti
  - pro A = (Q, Σ, δ, s0, F) lze v konečném čase spočítat množinu dosažitelných stavů R ⊆ Q a
    otestovat, zda R ∩ F = ∅, tedy zda jsou všechny koncové stavy nedosažitelné
- neprázdnosti

  - pro A = (Q, Σ, δ, s0, F) lze v konečném čase spočítat množinu dosažitelných stavů R ⊆ Q a
    otestovat, zda R ∩ F ≠ ∅, tedy zda je některý koncový stav dosažitelný
- univerzality
  - pro A = (Q, Σ, δ, s0, F) lze v konečném čase sestrojit komplementární automat co-A a ověřit, zda
    L(co-A) = ∅
- konečnosti
  - pro A = (Q, Σ, δ, s0, F) lze v konečném čase odstranit všechny neukončující a nedosažitelné
    stavy a následně otestovat, zda je takto upravený automat acyklickým grafem
- inkluze
  - pro automaty A1, A2 lze v konečném čase ověřit, zda platí L(A1) ∩ co-L(A2) = ∅
- ekvivalence
  - pro automaty A1, A2 lze v konečném čase ověřit, zda platí L(A1) ⊆ L(A2) ∧ L(A2) ⊆

### L(A1)

### Deterministické bezkontextové jazyky

### Třída deterministických bezkontextových jazyků ℒDZA je třída jazyků přijímána/generována

- deterministickými zásobníkovými automaty

Každý deterministický bezkontextový jazyk je bezkontextový, ale existuji bezkontextové jazyky, které
nejsou deterministické bezkontextové, tedy ℒDZA ⊂ ℒ2

Příkladem bezkontextového jazyka, který není deterministický bezkontextový, je L = {wwR | w ∈ {a,
b}*}.

Uzávěrové vlastnosti. Třída deterministických bezkontextových jazyků je uzavřena na
- doplněk
- průnik s regulárním jazykem
  - průnik každého deterministického bezkontextového jazyka s libovolným regulárním jazykem je
    deterministický bezkontextový

### Třída deterministických bezkontextových jazyků není uzavřena na

- sjednocení
  - {a2nbn | n >= 0} ∪ {anbn | n >= 0} ∉ ℒDZA
  - po přečtení symbolů a není zřejmé, zda máme očekávat stejný, nebo poloviční počet symbolů b,
    nelze to deterministicky určit
- průnik

  - {anbncm | m, n >= 0} ∩ {ambncn | m, n >= 0} = {anbncn | n >= 0} ∉ ℒDZA
- konkatenaci
  - L1 = {#}{a2nbn | n >= 0} ∪ {anbn | n >= 0} ∈ ℒDZA

  - L2 = {#}* ∈ ℒDZA
  - L2 · L1 = {#}*({#}{a2nbn | n >= 0} ∪ {anbn | n >= 0}) = {#}+{a2nbn | n >= 0} ∪ {#}*{anbn |

n >= 0} ∉ ℒDZA
  - zde jsme si vypůjčili jazyk {a2nbn | n >= 0} ∪ {anbn | n >= 0} z příkladu neuzavřenosti ℒDZA na
    sjednocení. Tento jazyk není deterministický bezkontextový, ale pokud před řetězce z první části
    jazyka umístíme řetězec #, tzn. {#}{a2nbn | n >= 0} ∪ {anbn | n >= 0}, tento jazyk již
    deterministický bezkontextový je, neboť přítomnost symbolu # nám dává informaci o tom, kolik
    symbolů b máme očekávat po dočtení symbolů a
  - Pokud před takový jazyk přikonkatenujeme jazyk {#}*, který je deterministický bezkontextový,
    získáme {#}+{a2nbn | n >= 0} ∪ {#}*{anbn | n >= 0}), tzn. informace o symbolu # na začátku
    řetězce nám již nestačí k určení, kolik symbolů b máme očekávat po přečtení symbolů a, nelze to
    deterministicky stanovit
  - deterministické bezkontextové jazyky tedy nejsou uzavřeny na konkatenaci
- iteraci
  - L1 = {#}{a2nbn | n >= 0} ∪ {anbn | n >= 0} ∪ {#} ∈ ℒDZA
  - L2 = {#}{anbm | m, n >= 0} ∈ ℒ3

  - L1 ∩ L2 ∈ ℒDZA (z uzavřenosti na průnik s regulárními jazyky)
  - (L1)* ∩ L2 = {#}{a2nbn | n >= 0} ∪ {#}{anbn | n >= 0} ∉ ℒDZA
  - v tomto průniku mohou být obsaženy pouze řetězce, které začínají na #, pokračují nějakou
    posloupností symbolů a a dále posloupností symbolů b
  - průnik tedy z (L1)* odstraní všechny řetězce, které nezačínají na # (tzn. část {anbn | n >= 0}
    jazyka L1 zmizí), ale oproti jazyku L1 přidá řetězce typu {#}{anbn | n >= 0} (neboť iterace
    obsahuje i jazyk L1 · L1)
  - výsledkem průniku je tedy (L1)* ∩ L2 = {#}{a2nbn | n >= 0} ∪ {#}{anbn | n >= 0}, ovšem tento
    jazyk nemůže být deterministický bezkontextový, neboť přítomnost symbolu # nám opět neříká nic o
    tom, kolik máme očekávat symbolů b po přečtení symbolů a
  - jelikož deterministické bezkontextové jazyky jsou uzavřeny na průnik s regulárními jazyky a
    jazyk L2 je regulární, pak by (L1)* ∩ L2 byl deterministický bezkontextový právě tehdy, pokud by
    i (L1)* byl deterministický bezkontextový
  - jazyk (L1)* ∩ L2 ale není deterministický bezkontextový, takže ani (L1)* nemůže být
    deterministický bezkontextový

  - jazyk L1 je deterministický bezkontextový a jazyk (L1)* není deterministický bezkontextový,
    takže deterministické bezkontextové jazyky nejsou uzavřeny na iteraci
- pozitivní iteraci
  - lze použít obdobný příklad jako v předchozím bodě
- reverzaci
  - L = {#}{a2nbn | n >= 0} ∪ {anbn | n >= 0} ∈ ℒDZA
  - LR = {bna2n | n >= 0}{#} ∪ {bnan | n >= 0} ∉ ℒDZA

### Rozhodnutelné problémy. Pro třídu deterministických bezkontextových jazyků jsou rozhodnutelné problémy

- náležitosti
  - pro deterministický zásobníkový automat A = (Q, Σ, Γ, δ, s0, Z0, F) a řetězec w ∈ Σ* lze v
    konečném čase otestovat, zda ∃f ∈ F : (s0, w, Z0) ⊢* (f, ε, γ), tedy zda při čtení řetězce w
    skončíme v koncovém stavu s libovolným obsahem zásobníku
- prázdnosti
  - pro deterministický zásobníkový automat A = (Q, Σ, Γ, δ, s0, Z0, F) lze v konečném čase provést
    jeho transformaci na ekvivalentní bezkontextovou gramatiku G = (N, Σ, P, S), zkonstruovat
    množinu Nt = {B ∈ N | ∃w ∈ Σ* : B ⇒+ w} neterminálů generujících terminální řetězce a ověřit,
    zda S ∉ Nt, tedy zda startující symbol generuje nějakou větu
- neprázdnosti
  - pro deterministický zásobníkový automat A = (Q, Σ, Γ, δ, s0, Z0, F) lze v konečném čase provést
    jeho transformaci na ekvivalentní bezkontextovou gramatiku G = (N, Σ, P, S), zkonstruovat
    množinu Nt = {B ∈ N | ∃w ∈ Σ* : B ⇒+ w} neterminálů generujících terminální řetězce a ověřit,
    zda S ∈ Nt, tedy zda startující symbol generuje nějakou větu
- univerzality
  - jelikož deterministické bezkontextové jazyky jsou uzavřeny na doplněk, lze deterministický
    zásobníkový automat A = (Q, Σ, Γ, δ, s0, Z0, F) komplementovat a následně komplement otestovat
    na prázdnost
- konečnosti
  - pro deterministický zásobníkový automat A = (Q, Σ, Γ, δ, s0, Z0, F) lze v konečném čase provést
    jeho transformaci na ekvivalentní bezkontextovou gramatiku G = (N, Σ, P, S), z níž lze odstranit
    ε-pravidla a jednoduchá pravidla
  - dále je třeba zkonstruovat množinu Nt = {B ∈ N | ∃w ∈ Σ* : B ⇒+ w} neterminálů generujících
    terminální řetězce
  - dále sestrojit relaci ⤷ ⊆ N × N, kde ∀B, C ∈ N : B ⤷ C ⇔∃α,β ∈ (N ∪ Σ)*: (B, αCβ) ∈ P, tedy dva
    neterminály jsou v relaci ⤷, pokud lze první přepsat v jednom kroku na větnou formu obsahující
    druhý neterminál

  - otestujeme, zda ∃B ∈ Nt : S ⤷* B ∧ B ⤷+ B, tedy zda je možné z neterminálu S zderivovat
    neterminál, který se jednak v kladném počtu kroků přepíše sám za sebe, jednak generuje nějakou
    větu
  - pokud ne, gramatika generuje konečný jazyk
- ekvivalence
  - příliš komplikované, odolávalo důkazu desítky let

### Nerozhodnutelné problémy. Pro třídu deterministických bezkontextových jazyků jsou nerozhodnutelné problémy

- inkluze

### Bezkontextové jazyky

### Třída bezkontextových jazyků ℒ2 je třída jazyků přijímána/generována

- bezkontextovými gramatikami
- zásobníkovými automaty

Každý bezkontextový jazyk je kontextový, ale existuji kontextové jazyky, které nejsou bezkontextové,
tedy ℒ2 ⊂ ℒ1

Příkladem kontextového jazyka, který není bezkontextový, je L = {ww | w ∈ {a, b}*}.

### Uzávěrové vlastnosti. Třída bezkontextových jazyků je uzavřena na

- sjednocení
- konkatenaci
- iteraci
- pozitivní iteraci
- reverzaci

### Třída bezkontextových jazyků není uzavřena na

- doplněk
  - L = co-{anbncn | n >= 0} ∈ ℒ2
  - co-L = {anbncn | n >= 0} ∉ ℒ2
- průnik
  - {anbncm | m, n >= 0} ∩ {ambncn | n >= 0} = {anbncn | n >= 0} ∉ ℒ2
- rozdíl
  - {anbncm | m, n >= 0} \ {w ∈ {a, b, c}* | #b(w) ≠ #c(w)} = {anbncn | n >= 0} ∉ ℒ2

Rozhodnutelné problémy. Pro třídu bezkontextových jazyků jsou rozhodnutelné problémy
- náležitosti

  - pro bezkontextovou gramatiku G = (N, Σ, P, S) převedenou do Chomského normální formy a pro
    řetězec w ∈ Σ*, lze využít algoritmus Cocke-Younger-

### Kasami

- prázdnosti
  - pro bezkontextovou gramatiku G = (N, Σ, P, S) lze vytvořit množinu Nt = {B ∈ N | ∃w ∈ Σ* : B ⇒+
    w} neterminálů generujících terminální řetězce lze ověřit, zda S ∉

### Nt, tedy zda startující symbol generuje nějakou větu

- neprázdnosti
  - pro bezkontextovou gramatiku G = (N, Σ, P, S) lze vytvořit množinu Nt = {B ∈ N | ∃w ∈ Σ* : B ⇒+
    w} neterminálů generujících terminální řetězce lze ověřit, zda S ∈

### Nt, tedy zda startující symbol generuje nějakou větu

- konečnosti
  - pro bezkontextovou gramatiku G = (N, Σ, P, S), z níž jsou odstraněna ε-pravidla a jednoduchá
    pravidla, je třeba zkonstruovat množinu Nt = {B ∈ N | ∃w ∈ Σ* : B ⇒+ w} neterminálů generujících
    terminální řetězce
  - dále sestrojit relaci ⤷ ⊆ N × N, kde ∀B, C ∈ N : B ⤷ C ⇔∃α,β ∈ (N ∪ Σ)*: (B, αCβ) ∈ P, tedy dva
    neterminály jsou v relaci ⤷, pokud lze první přepsat v jednom kroku na větnou formu obsahující
    druhý neterminál
  - otestuje se, zda ∃B ∈ Nt : S ⤷* B ∧ B ⤷+ B, tedy zda je možné z neterminálu S zderivovat
    neterminál, který se jednak v kladném počtu kroků přepíše sám za sebe, jednak generuje nějakou
    větu
  - pokud ne, gramatika generuje konečný jazyk

Nerozhodnutelné problémy. Pro třídu bezkontextových jazyků jsou nerozhodnutelné problémy
- inkluze
- univerzality
- ekvivalence

### Deterministické kontextové jazyky

### Třída deterministických kontextových jazyků ℒDLOA je třída jazyků přijímána/generována

- deterministickými lineárně omezenými automaty

K 29. červnu 2023 není dle dostupných informací známo, zda je tato třída vlastní podtřídou třídy
kontextových jazyků, nebo je jí rovna. ℒDLOA = DSPACE[n], zatímco ℒLOA= ℒ1 = NSPACE[n]. Není známo,
zda DSPACE[n] = NSPACE[n].

### Kontextové jazyky

### Třída kontextových jazyků ℒ1 je třída jazyků přijímána/generována

- kontextovými gramatikami

- nedeterministickými lineárně omezenými automaty

Každý kontextový jazyk je rekurzivní, ale existuji rekurzivní jazyky, které nejsou kontextové, tedy
ℒ1 ⊂ ℒREC

Mějme kódování kontextových gramatik nad abecedou {0, 1}. Pro w ∈ {0, 1}*, kde w je kódem kontextové
gramatiky, je GW kontextovou gramatikou s kódem w. Pokud w ∈ {0, 1}* není

korektním kódem kontextové gramatiky, pak GW = ({S}, {a}, ∅, S).

Příkladem rekurzivního jazyka, který není kontextový, je L = {w ∈ {0, 1}* | w ∉ L(Gw)}, což lze
ukázat pomocí diagonalizace a pomocí konstrukce úplného Turingova stroje akceptujícího L.

### Uzávěrové vlastnosti. Třída kontextových jazyků je uzavřena na

- sjednocení
- průnik
- rozdíl
- doplněk
- konkatenaci
- iteraci
- pozitivní iteraci
- reverzaci

Rozhodnutelné problémy. Pro třídu kontextových jazyků jsou rozhodnutelné problémy
- náležitosti
  - lineárně omezený automat (LOA) M = (Q, Σ, Γ, δ, q0, qf) je úplným Turingovým strojem, jenž je
    možné determinizovat (výsledný úplný deterministický Turingův stroj M’ nemusí být
    deterministickým lineárně omezeným automatem). Stačí zahájit deterministický běh stroje M’ na
    vstupu w ∈ Σ*, který vždycky skončí v konečném počtu kroků.

Částečně rozhodnutelné problémy. Pro třídu kontextových jazyků jsou částečně rozhodnutelné problémy
- neprázdnosti
  - lineárně omezený automat (LOA) M = (Q, Σ, Γ, δ, q0, qf) je úplným Turingovým strojem, jenž je
    možné determinizovat (výsledný úplný deterministický Turingův stroj M’ nemusí být
    deterministickým lineárně omezeným automatem). Stačí lexikograficky generovat veškerá slova w ∈
    Σ* a zahajovat běh stroje M’ na těchto slovech. Pokud je jazyk stroje M neprázdný, některé slovo
    bude dříve či později akceptováno. Pokud je jazyk stroje M prázdný, bude generování a testování
    slov cyklit.

Nerozhodnutelné problémy. Pro třídu kontextových jazyků jsou nerozhodnutelné problémy
- prázdnosti

- univerzality
- konečnosti
- inkluze
- ekvivalence

### Rekurzivní jazyky

### Třída rekurzivních jazyků ℒREC je třída jazyků přijímána/generována

- úplnými Turingovými stroji

Každý rekurzivní jazyk je rekurzivně vyčíslitelný, ale existuji rekurzivně vyčíslitelné jazyky,
které nejsou rekurzivní, tedy ℒREC ⊂ ℒRE

Příkladem rekurzivně vyčíslitelného jazyka, který není rekurzivní, je L = {<M>#<w> | <M> je kód
Turingova stroje M, <w> je kód řetězce w a M zastaví na w}.

### Uzávěrové vlastnosti. Třída rekurzivních jazyků je uzavřena na

- sjednocení
- průnik
- rozdíl
- doplněk
- konkatenaci
- iteraci
- pozitivní iteraci
- reverzaci

Rozhodnutelné problémy. Pro třídu rekurzivních jazyků jsou rozhodnutelné problémy
- náležitosti
  - úplný Turingův stroj M = (Q, Σ, Γ, δ, q0, qf) lze determinizovat a vytvořit tak stroj M’. Stačí
    zahájit deterministický běh stroje M’ na vstupu w ∈ Σ*, který vždycky skončí v konečném počtu
    kroků.

Částečně rozhodnutelné problémy. Pro třídu rekurzivních jazyků jsou částečně rozhodnutelné problémy
- neprázdnosti
  - úplný Turingův stroj M = (Q, Σ, Γ, δ, q0, qf) lze determinizovat a vytvořit tak stroj M’. Stačí
    lexikograficky generovat veškerá slova w ∈ Σ* a zahajovat běh stroje M’ na těchto slovech. Pokud
    je jazyk stroje M neprázdný, některé slovo bude dříve či později akceptováno. Pokud je jazyk
    stroje M prázdný, bude generování a testování slov cyklit.

Nerozhodnutelné problémy. Pro třídu kontextových jazyků jsou nerozhodnutelné problémy

- prázdnosti
- univerzality
- konečnosti
- inkluze
- ekvivalence

### Rekurzivně vyčíslitelné jazyky

### Třída rekurzivně vyčíslitelných jazyků ℒRE = ℒ0 je třída jazyků přijímána/generována

- obecnými gramatikami
- (obecnými) Turingovými stroji

### Existuji jazyky, které nejsou rekurzivně vyčíslitelné, tedy

### ℒRE ⊂ 2Σ*

Příkladem jazyka, který není rekurzivně vyčíslitelný, je L = {<M>#<w> | <M> je kód Turingova stroje
M, <w> je kód řetězce w a M cyklí na w}.

Uzávěrové vlastnosti. Třída rekurzivně vyčíslitelných jazyků je uzavřena na
- sjednocení
- průnik
- konkatenaci
- iteraci
- pozitivní iteraci
- reverzaci

### Třída rekurzivně vyčíslitelných jazyků není uzavřena na

- doplněk
  - Ať L je rekurzivně vyčíslitelný nerekurzivní jazyk, pak jeho doplněk není rekurzivně
    vyčíslitelný
  - Předpokládejme, že rekurzivně vyčíslitelné jazyky jsou uzavřeny na doplněk. Ať L je rekurzivně
    vyčíslitelný nerekurzivní jazyk, pak by existoval Turingův stroj M, kde L(M) = L. Pokud by
    rekurzivně vyčíslitelné jazyky byly uzavřeny na doplněk, musel by existovat i Turingův stroj M’,
    kde L(M’) = co-L. Potom by bylo možné sestrojit Turingův stroj M’’, který by střídavě po jednom
    kroku simuloval stroje M, M’ na svém vstupu w. Pokud by simulace M skončila přijetím, stroj M’’
    by akceptoval. Pokud by simulace stroje M’ skončila přijetím, stroj M’’ by odmítl. Jeden ze
    strojů M, M’ by musel dříve či později akceptovat, tedy M’’ je úplný Turingův stroj rozhodující
    L. To je ale spor, protože L je nerekurzivní. Tedy doplněk rekurzivně vyčíslitelného
    nerekurzivního jazyka není rekurzivně vyčíslitelný.
  - Z toho plyne, že rekurzivně vyčíslitelné jazyky nejsou uzavřeny na doplněk.
- rozdíl

  - Σ* \ HP ∉ ℒRE

Částečně rozhodnutelné problémy. Pro třídu rekurzivně vyčíslitelných jazyků jsou částečně
rozhodnutelné problémy
- náležitosti
  - Turingův stroj M = (Q, Σ, Γ, δ, q0, qf) je možné determinizovat, výsledkem je deterministický
    Turingův stroj M’. Stačí zahájit deterministický běh stroje M’ na vstupu w ∈ Σ*, který skončí
    akceptováním, pokud w ∈ L(M). V případě, že w ∉ L(M), může běh cyklit.
- neprázdnosti
  - Turingův stroj M = (Q, Σ, Γ, δ, q0, qf) je možné determinizovat, výsledkem je deterministický
    Turingův stroj M’. Turingův stroj N řešící problém neprázdnosti nedeterministicky vygeneruje
    řetězec w ∈ Σ* a spustí simulaci M’ na w. Pokud M’ přijímá nějaký řetězec, může být
    nedeterministicky vygenerován. V případě, že L(M) = ∅, může běh cyklit.

Nerozhodnutelné problémy. Pro třídu rekurzivně vyčíslitelných jazyků jsou nerozhodnutelné problémy
- prázdnosti
- univerzality
- konečnosti
- inkluze
- ekvivalence

### Jazyky mimo třídu rekurzivně vyčíslitelných jazyků

Třída jazyků, které nejsou rekurzivně vyčíslitelné, tzn. třída 2Σ* \ ℒRE, obsahuje nespočetně mnoho
jazyků. Není znám žádný konečně stavový model, který by ji přijímal.

### Uzávěrové vlastnosti. Tato třída jistě není uzavřena na

- sjednocení
  - {<M> | M je úplný TS} ∪ co-{<M> | M je úplný TS} = Σ* ∉ 2Σ* \ ℒRE
- průnik
  - {<M> | M je úplný TS} ∩ co-{<M> | M je úplný TS} = ∅ ∉ 2Σ* \ ℒRE
- doplněk
  - co-(co-HP) ∉ 2Σ* \ ℒRE
- rozdíl
  - co-HP \ co-HP = ∅ ∉ 2Σ* \ ℒRE
- konkatenaci
  - ({<M> | M je úplný TS} ∪ {ε}) · (co-{<M> | M je úplný TS} ∪ {ε}) = Σ* ∉ 2Σ* \ ℒRE
- iteraci

  - (co-HP ∪ Σ)* = Σ* ∉ 2Σ* \ ℒRE
- pozitivní iteraci
  - (co-HP ∪ Σ)+ = Σ+ ∉ 2Σ* \ ℒRE

Nerozhodnutelné problémy. Pro tuto třídu není rozhodnutelný žádný výše z uvedených problémů.

### Shrnutí

Uzávěrové vlastnosti ℒFIN ℒ3 ℒDZA ℒ2 ℒ1 ℒREC ℒRE

sjednocení

průnik

rozdíl

doplněk

konkatenace

iterace

pozitivní iterace

reverzace

průnik s ℒ3

nekonečné sjednocení

nekonečný průnik

rozhodnutelné ℒFIN ℒ3 ℒDZA ℒ2 ℒ1 ℒREC ℒRE problémy

náležitost částečně

prázdnost

neprázdnost částečně částečně částečně

univerzalita triviálně

konečnost triviálně

inkluze

ekvivalence

regularita triviálně triviálně

Pokud v textu najdete chybu, nebudete něčemu rozumět nebo budete mít dojem, že by bylo vhodné něco
doplnit, kontaktujte na discordu uživatele kocotom.
