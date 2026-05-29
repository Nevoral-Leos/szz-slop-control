# Topic 55 Study Guide

- Otázka: Fuzzy množiny, fuzzy k-means, fuzzy logika, fuzzy řízení a neuro-fuzzy systémy
- Primary agent: SZZ SFC Soft Computing
- Primary courses: SFC
- Support courses: SIN
- Generated from: studentské materiály + lokální mapy zdrojů v `context/`

## Zdrojové Odkazy

- Aktivní studentský soubor: [old-58--sfc-fuzzy-mnoziny-a-fuzzy-logika-fuzzy-rizeni-fuzzyfikace-inference-defuzzyfikac.md](/#/topic/55?file=context%2Fsfc-soft-computing%2Fincoming%2Fstudent-materials%2Fold-58--sfc-fuzzy-mnoziny-a-fuzzy-logika-fuzzy-rizeni-fuzzyfikace-inference-defuzzyfikac.md)
- Původní studentský zdroj: [SZZ – NISY.html](/#/topic/55?file=SZZ%20%E2%80%93%20NISY.html)
- Globální výběr studentských zdrojů: [student-source-selection.md](/#/topic/55?file=context%2Fshared%2Fincoming%2Fstudent-source-selection.md)
- Manifest studentských materiálů: [student-materials manifest](/#/topic/55?file=context%2Fshared%2Fincoming%2Fstudent-materials%2Fmanifest.md)

## Doplnění Z Lokálních Materiálů

- partial: Old fuzzy sets/control question maps to current topic 55; current wording also includes fuzzy k-means and neuro-fuzzy systems.

### Lokální README Mapy

- Source map: [context/sfc-soft-computing/incoming/slides/README.md](/#/topic/55?file=context%2Fsfc-soft-computing%2Fincoming%2Fslides%2FREADME.md)

## Topic 55: Fuzzy Sets, Fuzzy Logic, Fuzzy Control, Neuro-Fuzzy Systems

- [SFC-4.pdf](/#/topic/55?file=context%2Fsfc-soft-computing%2Fincoming%2Fslides%2FSFC-4.pdf): fuzzy sets, fuzzy logic, and selected applications.
- [SFC-12.pdf](/#/topic/55?file=context%2Fsfc-soft-computing%2Fincoming%2Fslides%2FSFC-12.pdf): hybrid approaches combining neural networks, fuzzy logic, genetic algorithms, rough sets, and chaos.


## Související Studentské Materiály

- [old-59--sfc-hrube-mnoziny-definice-aproximacni-prostory.md](/#/topic/55?file=context%2Fsfc-soft-computing%2Fincoming%2Fstudent-materials%2Fold-59--sfc-hrube-mnoziny-definice-aproximacni-prostory.md): Old rough-set question is not a current standalone SZZ topic; keep as SFC background only.

## Studentská Kostra

### Studentská kostra: old-58

Fuzzy množiny jsou zobecněním obyčejných (ostrých) množin, kdy s každým prvkem je spojena hodnota z intervalu <0,1> udávající stupeň příslušnosti (membership degree) prvku z daného univerza k dané fuzzy množině (nula značí, že prvek v množině určitě není, jednička naopak, že prvek v množině určitě je).

Univerzum může být: diskrétní konečné/nekonečné (přirozená čísla), spojité (pak je nekonečné) . Funkce příslušnosti - přiřazuje každému prvku x jeho stupeň příslušnosti m(x) k dané fuzzy množině:

- může být diskrétní (zadána tabulkou)

- spojitá: m(x) = {x pro 0 <= x <= 1; 0 jinak}

Lingvistické proměnné a lingvistické hodnoty: Nechť x je lingvistická proměnná, př. x = věk. Její hodnoty jsou lingvistické termy, př. T(věk) = {mladý, střední, starý}, které jsou představované fuzzy množinami na univerzu, například na intervalu reálných čísel U = 0,100:

![Image from original document](/api/files?path=context%2Fsfc-soft-computing%2Fincoming%2Fstudent-materials%2Fimages%2Fold-58-image-001.png)

![Image from original document](/api/files?path=context%2Fsfc-soft-computing%2Fincoming%2Fstudent-materials%2Fimages%2Fold-58-image-002.png)

Důležité pojmy (všechny se vztahují na fuzzy množinu A):

- Suport (nosič) je ostrá množina prvků majících

nenulový stupeň příslušnosti

- Jádro je množina všech prvků, které mají stupeň

příslušnosti 1

- α-cut (-řez) je ostrá množina prvků pro které platí: m(x) ≥ α

- Bod zvratu (Crossover point) je bod x z U, jehož m(x) = 0.5

- Výška je dána maximální hodnotou stupně příslušnosti prvku této množiny

- Šířka je definována jako vzdálenost mezi dvěma body zvratu

- Convex (konvexní) fuzzy množina je taková množina, jejíž každý její alfa-řez je souvislý interval

- Fuzzy číslo je normální konvexní fuzzy množina na univerzu reálných čísel, jejíž jádro má jediný prvek.

Základní fuzzy relace a operace

- Rovnost A = B, jen a pouze když mA(x) = mB(x) pro ∀x ∈ U

- Podmnožina A ⊆ B, když a jen když mA(x) ≤ mB(x) pro ∀x ∈ U

- Průnik A ∩ B = {min(mA(x), mB(x)) | x ∈ U}

- Sjednocení A U B = {max(mA(x), mB(x)) | x ∈ U}

- Doplněk ¬A = {(1 – mA(x)) | x ∈ U}

- Koncentrace con(A) = {mA2(x) | x ∈ U}

- Dilatace dil(A) = {√mA(x) | x ∈ U}

![Image from original document](/api/files?path=context%2Fsfc-soft-computing%2Fincoming%2Fstudent-materials%2Fimages%2Fold-58-image-003.png)

![Image from original document](/api/files?path=context%2Fsfc-soft-computing%2Fincoming%2Fstudent-materials%2Fimages%2Fold-58-image-004.png)

Fuzzy logika

Vychází z fuzzy množin, určuje pravděpodobnost výroku.

Fuzzy množiny x Fuzzy logika:

stupeň příslušnosti x pravdivostní hodnota výroku

⋂ x AND

⋃ x OR

¬ x NOT

Fuzzy implikace: a → b reprezentuje f. mozina ma → b; a rep. mA(a); b rep. mB(b)

![Image from original document](/api/files?path=context%2Fsfc-soft-computing%2Fincoming%2Fstudent-materials%2Fimages%2Fold-58-image-005.png)

(Pozn. Jsou ruzne implementace te implikace. Implikace Larsena a Mamdaniho z čistě matematického hlediska implikacemi nejsou. Pro svoji jednoduchost jsou však přesto v technické praxi často používány (především pak implikace Mamdaniho))

Mamdaniho fuzzy implikace A ⇒ B (if A then B)

A je fuzzy množina na univerzu U

B je fuzzy množina na univerzu V

A ⇒ B = A × B = {min(mA(x), mB(y) | x ∈ U, y ∈ V}

Fuzzy inference se používá pro odvozování se ve fuzzy logice

![Image from original document](/api/files?path=context%2Fsfc-soft-computing%2Fincoming%2Fstudent-materials%2Fimages%2Fold-58-image-006.png)

![Image from original document](/api/files?path=context%2Fsfc-soft-computing%2Fincoming%2Fstudent-materials%2Fimages%2Fold-58-image-007.png)

Fuzzyfikace
Proces převodu přesných hodnot na příslušnosti k liguistickým fuzzy množinám. Při fuzzyfikaci jsou vstupní hodnoty transformovány pomocí příslušnostních funkcí. Tyto funkce určují, jak dobře daná hodnota odpovídá jednotlivým příslušnostním stupňům množiny. Výsledkem fuzzyfikace je přiřazení hodnoty příslušnosti každému příslušnostnímu stupni v rámci daného rozsahu.

Defuzzyfikace
Při defuzzyfikaci jsou využívány různé metody, které kombinují fuzzy množiny a jejich příslušnostní stupně, aby získaly jedinou výstupní hodnotu. Mezi tyto metody patří například centrum těžiště (centroid), který určuje střed hodnoty fuzzy množiny, maximální příslušnost (maximum membership), který určuje hodnotu s nejvyšší příslušností, a vážený průměr (weighted average), který kombinuje hodnoty fuzzy množin s jejich příslušnostními stupni.
