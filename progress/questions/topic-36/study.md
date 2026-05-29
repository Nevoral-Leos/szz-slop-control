# Topic 36 Study Guide

- Otázka: Markovské řetězce a Markovské rozhodovací procesy
- Primary agent: SZZ MSP Statistics Stochastic
- Primary courses: MSP
- Support courses: SUI
- Generated from: studentské materiály + lokální mapy zdrojů v `context/`

## Zdrojové Odkazy

- Aktivní studentský soubor: [old-30--msp-markovske-retezce-a-zakladni-techniky-pro-jejich-analyzu.md](/#/topic/36?file=context%2Fmsp-statistics-stochastic%2Fincoming%2Fstudent-materials%2Fold-30--msp-markovske-retezce-a-zakladni-techniky-pro-jejich-analyzu.md)
- Původní studentský zdroj: [context/shared/incoming/student-sources/avs_sui_upa_flp_msp_prl_tin-1.pdf](/#/topic/36?file=context%2Fshared%2Fincoming%2Fstudent-sources%2Favs_sui_upa_flp_msp_prl_tin-1.pdf)
- Globální výběr studentských zdrojů: [student-source-selection.md](/#/topic/36?file=context%2Fshared%2Fincoming%2Fstudent-source-selection.md)
- Manifest studentských materiálů: [student-materials manifest](/#/topic/36?file=context%2Fshared%2Fincoming%2Fstudent-materials%2Fmanifest.md)

## Doplnění Z Lokálních Materiálů

- exact: Old Markov-chain analysis maps to current topic 36; current wording also includes MDPs.

### Lokální README Mapy

- Source map: [context/msp-statistics-stochastic/incoming/slides/README.md](/#/topic/36?file=context%2Fmsp-statistics-stochastic%2Fincoming%2Fslides%2FREADME.md)

## Topic 36: Markov Chains and Markov Decision Processes

- [Markov chains.pdf](/#/topic/36?file=context%2Fmsp-statistics-stochastic%2Fincoming%2Fslides%2FMarkov%20chains.pdf): transient analysis, reachability, and steady-state analysis.
- [Markov Decision Processes.pdf](/#/topic/36?file=context%2Fmsp-statistics-stochastic%2Fincoming%2Fslides%2FMarkov%20Decision%20Processes.pdf): MDP framing and probabilistic reasoning in computer science.


## Studentská Kostra

### Studentská kostra: old-30

### 52. Markovské řetězce a základní techniky pro jejich analýzu.

### Markovské řetězce

Uspořádanou trojici M = (S, s0, P) nazveme Markovským řetězcem (pracujícím s diskrétním časem) DTMC,
pokud
- S je konečná a neprázdná množina stavů
- s0 ∈ S je počáteční stav
- P : S × S → <0, 1> je přechodová matice pravděpodobností, kde
  - ∀𝑠 ∈ 𝑆 ∶ ∑! ∈ $ 𝑃(𝑠, 𝑡) = 1, tedy suma ohodnocení všech hran vystupujících z libovolného stavu s
    sumuje do jedničky
  - zobrazení definujeme jako totální

Pozn.: Typicky se Markovský řetězec definuje jako čtveřice M = (S, s0, P, L), kde význam složek S,
s0, P odpovídá definici uvedené výše a L: S → 2%& je zobrazení anotující stavy atomickými
pozorováními z množiny AP. Anotování stavů má význam pro rozhodování vlastností o těchto modelech,
přičemž dané vlastnosti jsou popsány pomocí pravděpodobnostních logik. V rámci této otázky se ovšem
anotování stavů neprojeví v žádném z prezentovaných témat, je tedy pro jednoduchost vypuštěno z
definice.

### Markovský řetězec je možné znázornit

- maticově
  - využijeme matici P, která obsahuje všechny potřebné informace
  - matice má rozměry |S| × |S|
  - ze záhlaví matice lze poznat, který stav je počáteční (označen s0)
  - buňka pa,b matice P (buňka na řádku a, ve sloupci b) obsahuje hodnotu P(a, b)
    - všimněme si kupříkladu řádku s2, který sumuje do jedničky, neboť platí, že 1/6 + 1/3 + 1/2 = 1
    - zde musí každý řádek sumovat do jedničky P s0 s1 s2 s3 s4

s0 0 1/2 0 1/2 0

s1 1/3 0 1/3 1/3 0

s2 0 1/6 1/3 0 1/2

s3 0 0 0 1/2 1/2

s4 0 1 0 0 0
- graficky

  - využijeme nákres podobný konečným automatům
  - tento model ovšem nebude mít žádné koncové stavy a přechody budou ohodnoceny reálnými čísly z
    intervalu <0, 1>, nikoliv libovolnými symboly
  - pokud P(s, t) = 0 pro nějaké dva stavy s, t ∈ S, pak příslušnou hranu vynecháme
  - uvažujme například o následujícím Markovském řetězci

    - všimněme si kupříkladu stavu s2, kde 1 1 1 0 𝑃(𝑠' , 𝑡) = 𝑃(𝑠' , 𝑠( ) + 𝑃(𝑠' , 𝑠' ) + 𝑃(𝑠' , 𝑠)
      ) = + + =1 6 3 2 !∈$

Markovský řetězec je tedy stavový stochastický model, který popisuje diskrétní přechody mezi stavy
pomocí pravděpodobnostní distribuce.

Pozn.: Místo počátečního stavu lze také případně definovat iniciální distribuci, tedy nějaké
iniciální zobrazení I : S → <0, 1>, kde ∑* ∈ $ 𝐼(𝑠) = 1. V takovém případě se všechna
pravděpodobnost nemusí nutně na začátku nacházet ve stavu s0, ale může být jinak rozprostřená skrze
Markovský řetězec. Zde si ale vystačíme s iniciálním stavem.

### Definujeme následující pojmy

- vlastnost bezpaměťovosti (memorylessness, Markovská vlastnost)
  - ať X je náhodná veličina nad nějakým pravděpodobnostním prostorem (Ω, 𝕊, P)
  - řekneme, že náhodná veličina X má vlastnost bezpaměťovosti, pokud platí:
    - 𝑃(𝑋 > 𝑠 + 𝑡 | 𝑋 ≥ 𝑠) = 𝑃(𝑋 > 𝑡)
- musí platit P(X >= s) > 0, aby tato podmíněná pravděpodobnost byla dobře definovaná
    - to lze ekvivalentně zapsat jako 𝑃(𝑋 > 𝑠 + 𝑡 ) = 𝑃( 𝑋 ≥ 𝑠) ⋅ 𝑃(𝑋 > 𝑡)
  - pro lepší ilustraci uvažujme o následujícím příkladu:
    - snažím se v tělocvičně opakovaně házet míč na koš, trefím se s pravděpodobnostní 1/10, s
      pravděpodobností 9/10 tragicky selžu
    - během tohoto výkonu se žádným způsobem nemění mé schopnosti, házím pořád stejně kvalitně
    - počítám, kolik se objevilo neúspěšných pokusů před prvním úspěchem
    - první tři hody byly neúspěšné

    - do tělocvičny náhle vstoupí kamarád, který rovněž začne počítat moje neúspěšné pokusy před
      prvním úspěchem
    - kamarád nemá ponětí o tom, že už jsem třikrát hodil míčem, proto začíná počítat od nuly
    - následující pokus je z mého pohledu čtvrtý, z jeho pohledu první, avšak náhodná veličina
      popisující toto snažení má vlastnost bezpaměťovosti, tedy minulé pokusy neovlivní úspěch v
      budoucnu
    - bude tedy například platit 𝑃(𝑋 > 3 + 2 | 𝑋 ≥ 3) = 𝑃(𝑋 > 2)
- tedy pravděpodobnost, že neúspěšných bude více než pět pokusů za předpokladu, že již byly
  provedeny tři neúspěšné pokusy, je stejná jako pravděpodobnost, že neúspěšné budou více než dva
  pokusy
  - 𝑃(𝑋 > 5 | 𝑋 ≥ 3) = 𝑃(𝑋 > 2)
- tedy tři již provedené neúspěšné pokusy nemají naprosto žádný vliv na budoucí úspěch
- po úpravě 𝑃(𝑋 > 5) = 𝑃(𝑋 ≥ 3) ⋅ 𝑃(𝑋 > 2)
  - použili jsme vzorec pro podmíněnou pravděpodobnost
- 1 − 𝐹(5) = (1 − 𝐹(2)) ⋅ (1 − 𝐹(2))
  - upravili jsme do podoby 𝑃(𝑋 > 5) = 𝑃(𝑋 > 2) ⋅ 𝑃(𝑋 > 2), abychom mohli použít distribuční funkci
    ( ,-( ( '-( ( '-(
- >1 − (+? = >1 − (+? ⋅ >1 − (+?
  - jde o distribuční funkci geometrického rozdělení pravděpodobnosti
    - Markovské řetězce mají vlastnost bezpaměťovosti, tedy tuto situaci by bylo možné namodelovat
      pomocí níže uvedeného Markovského řetězce
- lze snadno nahlédnout, že po neúspěšném hodu zůstaneme ve stejném stavu, aniž bychom si tento
  konkrétní neúspěch jakkoliv pamatovali

  - geometrické rozdělení pravděpodobnosti je jediné diskrétní rozdělení pravděpodobnosti s
    vlastností bezpaměťovosti
  - exponenciální rozdělení pravděpodobnosti je jediné spojité rozdělení pravděpodobnosti s
    vlastností bezpaměťovosti
- cesta v Markovském řetězci
  - ať M = (S, s0, P) je Markovský řetězec
  - posloupnost stavů s0s1s2… nazveme cestou v Markovském řetězci M, pokud
    - ∀k ∈ ℕ : P(sk, sk+1) > 0
    - tedy cesta začíná v počátečním stavu a pokračuje způsobem, který povolují existující hrany

  - cesta může být konečná, nebo nekonečná
  - mějme Markovský řetězec vyobrazený níže
    - posloupnost s0s1s2s2s4 je cesta v tomto Markovském řetězci
    - posloupnost s0s1s3s2s4 není cesta v tomto Markovském řetězci
- není zde přechod ze stavu s3 do stavu s2, tedy P(s3, s2) = 0

- pravděpodobnost cesty v Markovském řetězci Pr
  - konečné cesty
    - pro konečnou cestu s0s1s2…sn platí
- Pr(s0s1s2…sn) = ∏./( 01+ 𝑃(𝑠0 , 𝑠0-( )
- násobíme pravděpodobnosti hran na této cestě
    - pro konečnou cestu s0 platí
- Pr(s0) = 1
    - uvažujme o následujícím Markovském řetězci

- mějme konečnou cestu s0s1s2s2s4
- její pravděpodobnost činí Pr(s0s1s2s2s4) = P(s0, s1) · P(s1, s2) · P(s2, s2) · P(s2, s4) = 1/2 ·
  1/3 · 1/3 · 1/2 = 1/36
  - nekonečné cesty
    - pokud má nekonečná cesta s0s1s2… nekonečnou příponu sksk+1sk+2…, kde platí, že ∀i ∈ ℕ : i >= k
      ⇒ P(si, si+1) = 1, pak
- Pr(s0s1s2…) = ∏2/( 01+ 𝑃(𝑠0 , 𝑠0-( )
- tedy najdeme produkt pouze konečného množství pravděpodobností, pokud všechny následující hrany
  mají pravděpodobnost 1

    - jinak Pr(s0s1s2…) = 0

### Tranzientní analýza Markovských řetězců

Na Markovské řetězce lze rovněž nahlížet jako na nekonečné posloupnosti diskrétních náhodných
veličin. Ať X0, X1, X2,... jsou diskrétní náhodné veličiny nad nějakými pravděpodobnostními prostory
(Ωt, 𝕊t, Pt), tedy ať pro každé t ∈ Xt platí, že Xt je diskrétní náhodná veličina nad nějakým
pravděpodobnostním prostorem (Ωt, 𝕊t, Pt).

Náhodná veličina Xt+1 bude popisovat chování Markovského řetězce v diskrétním čase t+1. Pomocí
náhodné veličiny Xt+1 jsme schopni popsat pravděpodobnost, že se Markovský řetězec bude v čase t+1
nacházet v nějakém stavu st+1 za předpokladu, že se v čase t nacházel ve stavu st, tedy díky
vlastnosti bezpaměťovosti se nezabýváme tím, ve kterých stavech se Markovský řetězec nacházel v
minulosti. 𝑃(𝑋!-( = 𝑠!-( | 𝑋! = 𝑠! , 𝑋!/( = 𝑠!/( , ⋯ , 𝑋+ = 𝑠+ ) = 𝑃(𝑋!-( = 𝑠!-( | 𝑋! = 𝑠! )

Pozn.: Tento vztah platí, pokud jsou jednotlivé složky podmíněné pravděpodobnosti dobře definované,
zde nenulové.

Ať M = (S, s0, P) je Markovský řetězec. Uvažujme o náhodných veličinách definovaných výše.
Definujeme tranzientní pravděpodobnost pro Markovský řetězec M jako zobrazení t : ℕ × S → <0, 1>
(psáno tn(s)), kde: 𝑡. (𝑠) = 𝑃(𝑋. = 𝑠 | 𝑋+ = 𝑠+ ) , tedy jako pravděpodobnost, že se v diskrétním
čase n Markovský řetězec nachází ve stavu s za předpokladu, že v čase 0 byl ve stavu s0 (což je naše
iniciální podmínka).

Tuto pravděpodobnost lze určit pomocí enumerace všech cest délky n v Markovském řetězci, nebo lze
využít dopřednou propagaci pravděpodobnosti pomocí vzorců: 𝑡+ (𝑠+ ) = 1 𝑡+ (𝑠) = 0, 𝑠 ≠ 𝑠+

𝑡. (𝑠) = 0 𝑡./( (𝑣) ⋅ 𝑃(𝑣, 𝑠), 𝑛 > 0 3∈$

Vycházíme tedy z iniciální pravděpodobnosti stavu s0, což je tranzientní pravděpodobnost v čase
0. Postupně počítáme tranzientní pravděpodobnosti v časech 1, 2, …, dokud nedospějeme do času n,
   přičemž využíváme výsledky z předchozí časové jednotky.

Symbolem Tn značme vektor tranzientních pravděpodobností všech stavů v čase n (vektor o délce |S|).
Máme-li k dispozici vektor Tn, lze vypočítat vektor Tn+1 za použití přechodové matice. To lze
vyjádřit jako násobení vektoru s maticí P: 𝑇.-( = 𝑇. ⋅ 𝑃

Tranzientní pravděpodobnosti v čase n lze tedy vypočítat pomocí opakovaného umocňování matice P
následovně: 𝑇. = 𝑇+ ⋅ 𝑃.

Tento výpočet tedy lze realizovat v čase O(|S|3 · n + |S|2). Využijeme-li při umocňování vhodně
asociativitu násobení matic, lze dosáhnout času O(|S|3 · log(n) + |S|2).

Příklad.

### Uvažujme o následujícím Markovském řetězci

Proveďme tranzientní analýzu. Zkusme najít hodnoty t4(s) pro všechny stavy, tedy najděme vektor T4.
stav s0 s1 s2 s3 s4

### T0 1 0 0 0 0

Iniciální distribuce, jistě se nacházíme ve výchozím stavu s0. stav s0 s1 s2 s3 s4

### T1 0 1/2 0 1/2 0

### Zde počítáme

- t1(s0) = t0(s0) · P(s0, s0) + t0(s1) · P(s1, s0) + t0(s2) · P(s2, s0) + t0(s3) · P(s3, s0) +
  t0(s0) · P(s4, s0) = 1 · 0 + 0 · 1/3 + 0 · 0 + 0 · 0 + 0 · 0 = 0
- t1(s1) = t0(s0) · P(s0, s1) + t0(s1) · P(s1, s1) + t0(s2) · P(s2, s1) + t0(s3) · P(s3, s1) +
  t0(s0) · P(s4, s1) = 1 · 1/2 + 0 · 0 + 0 · 1/6 + 0 · 0 + 0 · 1 = 1/2
- t1(s2) = t0(s0) · P(s0, s2) + t0(s1) · P(s1, s2) + t0(s2) · P(s2, s2) + t0(s3) · P(s3, s2) +
  t0(s0) · P(s4, s2) = 1 · 0 + 0 · 1/2 + 0 · 1/2 + 0 · 0 + 0 · 0 = 0
- t1(s3) = t0(s0) · P(s0, s3) + t0(s1) · P(s1, s3) + t0(s2) · P(s2, s3) + t0(s3) · P(s3, s3) +
  t0(s0) · P(s4, s3) = 1 · 1/2 + 0 · 0 + 0 · 1/3 + 0 · 1/3 + 0 · 0 = 1/2

- t1(s4) = t0(s0) · P(s0, s4) + t0(s1) · P(s1, s4) + t0(s2) · P(s2, s4) + t0(s3) · P(s3, s4) +
  t0(s0) · P(s4, s4) = 1 · 0 + 0 · 0 + 0 · 1/2 + 0 · 1/2 + 0 · 0 = 0

Další iterace proběhnou obdobně. stav s0 s1 s2 s3 s4

### T2 1/6 0 1/6 5/12 1/4

### T3 0 13/36 1/18 7/24 7/24

### T4 13/108 65/216 5/36 115/432 25/144

Spočítali jsme vektor T4, tedy pravděpodobnosti, že v čase 4 budeme v jednotlivých stavech
Markovského řetězce.

### Pokud bychom tuto skutečnost počítali maticově, postupovali bychom následovně

𝑇) = 𝑇+ ⋅ 𝑃 ⋅ 𝑃 ⋅ 𝑃 ⋅ 𝑃 𝑇) = 𝑇+ ⋅ (𝑃 ⋅ 𝑃) ⋅ (𝑃 ⋅ 𝑃)

### 𝑇) = 𝑇+ ⋅ (𝑃' ⋅ 𝑃' )

### 𝑇) = 𝑇+ ⋅ 𝑃)

Tedy s využitím asociativity maticového násobení stačí počítat generace P2, P4 a znovu přitom použít
mezivýsledky z předchozích iterací. P s0 s1 s2 s3 s4

s0 0 1/2 0 1/2 0

s1 1/3 0 1/3 1/3 0

s2 0 1/6 1/3 0 1/2

s3 0 0 0 1/2 1/2

s4 0 1 0 0 0

P2 s0 s1 s2 s3 s4

s0 1/6 0 1/6 5/12 1/4

s1 0 2/9 1/9 1/3 1/3

s2 1/18 5/9 1/6 1/18 1/6

s3 0 1/2 0 1/4 1/4

s4 1/3 0 1/3 1/3 0

P4 s0 s1 s2 s3 s4

s0 13/108 65/216 5/36 115/432 25/144

s1 19/162 5/18 25/162 89/324 19/108

s2 2/27 79/324 25/162 31/108 13/54

s3 1/12 17/72 5/36 5/16 11/48

s4 2/27 19/54 1/9 13/54 2/9

Všimněme si, že T4 = T0 · P4 je vlastně pouze projekcí prvního řádku matice P4. Matice Pn tedy pro
každý svůj řádek sk říká, jaká je pravděpodobnost, že po provedení n kroků se budeme nacházet ve
stavu daném konkrétním sloupcem za předpokladu, že právě sk byl iniciální stav.

### Neohraničená dosažitelnost

Ať M = (S, s0, P) je Markovský řetězec. Dále ať T ⊆ S je množina stavů Markovského řetězce M
(množina cílových stavů). Upravme zobrazení P tak, že P(s, s) = 1, pokud s ∈ T, tedy stavy z množiny
stavů T jsou nově absorbující. Rovněž uvažujme o množině N ⊆ S stavů Markovského řetězce M, která
obsahuje stavy, z nichž není možné dosáhnout žádný stav z množiny T.

Pozn.: Množinu N lze zkonstruovat pomocí prohledávání do šířky/do hloubky grafu, který odpovídá
Markovskému řetězci M. To se nám povede v čase lineárním vzhledem k velikosti reprezentace tohoto
grafu.

Zobrazení x : S →<0, 1> je neohraničená dosažitelnost množiny T, pokud

- s ∈ T ⇒ x(s) = 1
  - množina T je triviálně dosažitelná z prvku z množiny T
- s ∈ N ⇒ x(s) = 0
  - množina T je triviálně nedosažitelná z prvku z množiny N
- s ∈ S \ (T ∪ N) ⇒ x(s) = ∑4 ∈ $ 𝑃(𝑠, 𝑢) ⋅ 𝑥(𝑢)
  - tedy uvažujeme o všech stavech u, které jsou jednokrokově dosažitelné z s
  - pravděpodobnost tohoto přechodu pronásobíme neohraničenou dosažitelností množiny T ze stavu u

Tímto způsobem vytvoříme soustavu |S| lineárních rovnic, jde tedy o zpětnou propagaci
pravděpodobností.

Příklad. Mějme dvě karty se stejným rubovým značením (rub [revers] je ta část karty, na níž není
poznat hodnota karty, část s hodnotou je líc [avers]). První z karet je eso, zatímco druhá je špatně
vytištěná, tedy i na lícové straně má stejný obrázek jako na rubové (má rub z obou stran). Jedna z
karet je náhodně vytažena z váčku a položena na stůl tak, že není vidět její spodní strana. Pokud je
na viditelné straně karty symbol esa (vylosována byla první karta a byla položena lícem vzhůru), je
karta vrácena do balíčku a pokus se opakuje. Pokud na viditelné straně karty není symbol esa, karta
je otočena. Pokud se po otočení ukáže, že bylo vylosováno eso, vyhrávám, jinak vyhrává soupeř. Jaká
je pravděpodobnost, že ve hře zvítězím? Je hra spravedlivá?

### Situaci můžeme modelovat pomocí Markovského řetězce

Pokus začíná ve stavu s0. Buď vylosujeme špatně vytištěnou kartu (stav s1) nebo eso (stav s2). Pokud
je na stole eso položené lícem vzhůru, vracíme se do stavu s0 (opakujeme pokus novým losováním
karty). Jinak kartu otočíme a odhalíme výsledek (stav R1 a R2 - bylo odhaleno, že vybraná karta je
špatně vytištěná, stav A - bylo odhaleno, že karta je eso).

Chceme zjistit, jaká je pravděpodobnost mé výhry, tedy počítáme neohraničenou dosažitelnost stavu A
ze stavu s0, což značí mou výhru. Proto T = {A} je množina cílů. Konstruujeme dále množinu N = {S1,
R1, R2}, tedy množinu stavů, z nichž není možné dosáhnout žádný stav v T.

### Sestavíme rovnice 𝑥(𝐴) = 1 𝑥(𝑠( ) = 0

𝑥(𝑅( ) = 0 𝑥(𝑅' ) = 0 𝑥(𝑠' ) = 𝑃(𝑠' , 𝐴) ⋅ 𝑥(𝐴) + 𝑃(𝑠' , 𝑠+ ) ⋅ 𝑥(𝑠+ ) 𝑥(𝑠+ ) = 𝑃(𝑠+ , 𝑠( ) ⋅ 𝑥(𝑠( )
+ 𝑃(𝑠+ , 𝑠' ) ⋅ 𝑥(𝑠' )

### Dosazujeme

1 1 𝑥(𝑠' ) = + ⋅ 𝑥(𝑠+ ) 2 2 1 𝑥(𝑠+ ) = ⋅ 𝑥(𝑠' ) 2

### Dále dosadíme x(s2) do druhé rovnice

1 1 1 𝑥(𝑠+ ) = ⋅ N + ⋅ 𝑥(𝑠+ )O 2 2 2 1 1 𝑥(𝑠+ ) = + ⋅ 𝑥(𝑠+ ) 4 4 3 1 ⋅ 𝑥(𝑠+ ) = 4 4 1 𝑥(𝑠+ ) = 3

Pravděpodobnost, že bude v libovolném (neomezeném) počtu kroků dosažen stav A, odpovídá 1/3.
Pravděpodobnost mé výhry tedy činí pouze 1/3. Spravedlivost je subjektivní koncept, ovšem dle
všeobecně uznávaných měřítek bychom řekli, že hra spravedlivá není.

### Analýza ustáleného stavu

### Definujeme následující pojmy

- silně souvislá komponenta grafu
  - ať G = (V, E) je orientovaný graf
  - silně souvislá komponenta (SCC) grafu G je taková množina vrcholů U ⊆ V, kde
    - ∀u, v ∈ U : uE*v
- tedy každé dva uzly z množiny U jsou v G vzájemně dosažitelné
    - U je ⊆-maximální taková množina
- tedy neexistuje vlastní nadmnožina U splňující podmínku o vzájemné dosažitelnosti všech uzlů
  - každý uzel grafu vždy leží právě v jedné silně souvislé komponentě grafu, tedy lze
    - vytvořit rozklad množiny uzlů V na silně souvislé komponenty grafu
    - definovat relaci ekvivalence leží ve stejné silně souvislé komponentě na množině uzlů
  - žádné dvě silně souvislé komponenty v grafu nejsou nikdy vzájemně dosažitelné
  - uvažujme o níže vyobrazeném orientovaném grafu

    - graf obsahuje silně souvislé komponenty {1, 4, 6}, {2, 3}, {5, 7, 8}
- všimněme si například, že všechny uzly v množině {5, 7, 8} jsou vzájemně dosažitelné
- všimněme si, že současně všechny uzly v množině {5, 8} jsou vzájemně dosažitelné, ovšem množina
  {5, 8} není silně souvislou komponentou, protože není maximální množinou splňující podmínku
  vzájemné dosažitelnosti, neboť {5, 8} ⊂ {5, 7, 8}
- spodní silně souvislá komponenta grafu
  - ať G = (V, E) je orientovaný graf
  - ať U ⊆ V je jeho silně souvislá komponenta
  - řekněme, že U je spodní silně souvislá komponenta (BSCC) pokud
    - ∀u ∈ U : ∀v ∈ V \ U : ¬(uE*v)
- tedy z vrcholů v silně souvislé komponentě U není dosažitelný žádný vrchol, který leží mimo tuto
  silně souvislou komponentu
- pokud pomocí přechodů v grafu dospějeme do této silně souvislé komponenty, již neexistuje možnost,
  jak ji opustit, jsme v pasti
  - v každém orientovaném grafu musí vždy existovat alespoň jedna spodní silně souvislá komponenta
    - pokud je v grafu jediná silně souvislá komponenta, je triviálně spodní
    - pokud je v grafu více silně souvislých komponent, alespoň jedna musí být spodní, jinak by
      musely být některé silně souvislé komponenty vzájemně dosažitelné, což je spor
  - spodní silně souvislé komponenty mohou být klidně všechny silně souvislé komponenty grafu
    - např. u grafu bez jakýchkoliv hran
  - uvažujme o níže vyobrazeném orientovaném grafu

    - tento graf má jedinou spodní silně souvislou komponentu {2, 3}
    - z této silně souvislé komponenty není možné dosáhnout žádný uzel, který není součástí této
      silně souvislé komponenty
    - z ostatních silně souvislých komponent {1, 4, 6}, {5, 7, 8} jsou dosažitelné uzly 2, 3, které
      v nich neleží, tedy tyto silně souvislé komponenty nejsou spodní
  - v Markovských řetězcích bude v každém nekonečném běhu s pravděpodobností 1 někdy dosažena nějaká
    spodní silně souvislá komponenta
- ireducibilní Markovský řetězec
  - ať M = (S, s0, P) je Markovský řetězec
  - Markovský řetězec je ireducibilní, pokud celá množina S je jedinou silně souvislou komponentou
    tohoto Markovského řetězce
  - uvažujme o následujícím Markovském řetězci

    - všechny stavy v něm jsou vzájemně dosažitelné, tedy tvoří jedinou silně souvislou komponentu
    - Markovský řetězec na obrázku je tedy ireducibilní
- tranzientní stav Markovského řetězce
  - ať M = (S, s0, P) je Markovský řetězec
  - stav s ∈ S tohoto Markovského řetězce nazveme tranzientním stavem, pokud platí (následující
    podmínky jsou ekvivalentní):
    - pokud by v M byl stav s iniciální, pak 𝑙𝑖𝑚 𝑡. (𝑠) = 0 . →6
- tedy pravděpodobnost, že se “v nekonečnu” budeme nacházet ve stavu s, je nulová
- stav s bude navštíven nejvýše konečně mnohokrát

    - s leží v některé silně souvislé komponentě Markovského řetězce M, která není spodní
  - při posuzování, zda je stav s tranzientní, je skutečně třeba se zamyslet nad jeho chováním v
    případě, že by byl iniciální
  - mohlo by se totiž stát, že existuje stav, který není z s0 vůbec dosažitelný, ale přesto je
    součástí spodní silně souvislé komponenty, takže tranzientní být nemůže, ačkoliv by platilo 𝑙𝑖𝑚
    𝑡. (𝑠) = 0, neboť nikdy není z s0 dosažen . →6
  - uvažujme o následujícím Markovském řetězci

    - stavy s0, s3, s4, s5, s6, s7 jsou zde tranzientní, neboť leží mimo spodní silně souvislé
      komponenty
    - pravděpodobnost, že se v těchto stavech budeme nacházet v nekonečnu, je nulová
    - “v nekonečnu z tohoto stavu odteče veškerá pravděpodobnost”
- rekurentní stav Markovského řetězce
  - ať M = (S, s0, P) je Markovský řetězec
  - stav s ∈ S tohoto Markovského řetězce nazveme rekurentním stavem, pokud

### (následující podmínky jsou ekvivalentní)

    - pokud by v M byl stav s iniciální, pak 𝑙𝑖𝑚 𝑡. (𝑠) > 0 . →6
- tedy pravděpodobnost, že se “v nekonečnu” budeme nacházet ve stavu s, je určitě nenulová
- stav může být navštíven nekonečně mnohokrát
    - s leží v některé spodní silně souvislé komponentě Markovského řetězce M
  - opět si uvědomme, že stav s teoreticky nemusí být dosažitelný z iniciálního stavu, tedy by
    platilo 𝑙𝑖𝑚 𝑡. (𝑠) = 0, ovšem to ještě neznamená, že není rekurentní, . →6 protože podmínku s
    limitou vyhodnocujeme pro případ, že by stav s iniciální byl
  - uvažujme o následujícím Markovském řetězci

    - stavy s1, s2 jsou zde rekurentní, neboť leží ve spodní silně souvislé komponentě
    - pravděpodobnost, že se v těchto stavech budeme nacházet v nekonečnu, je nenulová
    - “ani v nekonečnu z tohoto stavu neodteče veškerá pravděpodobnost”
- periodický stav Markovského řetězce
  - ať M = (S, s0, P) je Markovský řetězec
  - stav s ∈ S je periodický, pokud NSD{n ∈ ℕ+ | Pn(s, s) > 0} > 1
  - Pn je zde mocnina matice P, NSD(.) je největší společný dělitel všech čísel v dané množině
  - to lze vysvětlit následovně:
    - řekněme, že bych stav s považoval za iniciální v M a začal bych provádět tranzientní analýzu
    - zaznamenával bych si číslo každého kroku, v němž byla pravděpodobnost stavu s nenulová
    - takto bych vytvořil posloupnost všech diskrétních časových okamžiků, v nichž existuje kladná
      pravděpodobnost, že se nacházíme ve stavu s
    - nyní bych našel největší společný dělitel celé této posloupnosti
    - pokud by byl vyšší než 1, pak pro libovolnou cestu v Markovském řetězci platí, že stav s se na
      této cestě indexované od nuly může nacházet pouze na násobcích tohoto největšího společného
      dělitele, nikdy ne mimo
    - pokud by se rovnal 1, pak vždy pro každé přirozené číslo n najdu v tomto Markovském řetězci
      takovou cestu, že se na ní stav s vyskytuje na pozici, která není násobkem n
  - uvažujme o následujícím Markovském řetězci vyobrazeném níže

    - stanovme s0 = 0

    - veškeré cesty v tomto Markovském řetězci budou zřejmě odpovídat řetězcům typu 012(012 + 342)ω
- zdá se, že na všech cestách bude stav 0 vždy na pozicích odpovídajících násobku čísla 3, nikdy
  jinde
- např. máme cesty
  - 012012012012012012012…
    - stav 0 je zde na pozicích 0, 3, 6, 9, 12, 15, 18,...
  - 012342342012342012342…
    - stav 0 je zde na pozicích 0, 9, 15,...
  - 012012342342342342012…
    - stav 0 je zde na pozicích 0, 3, 18,...
- ať se tedy vydávám jakoukoliv cestou, nikdy se mi nestane, že by stav 0 byl na této cestě na
  pozici, jejíž index není dělitelný třemi
- toto samozřejmě bude platit jen tehdy, pokud se na stav, jehož periodicitu zkoumáme, díváme jako
  na iniciální stav
    - zkusme provést transientní analýzu pro několik prvních kroků stav 0 1 2 3 4

### T0 1 0 0 0 0

### T1 0 1 0 0 0

### T2 0 0 1 0 0

### T3 1/2 0 0 1/2 0

### T4 0 1/2 0 0 1/2

### T5 0 0 1 0 0

### T6 1/2 0 0 1/2 0

### T7 0 1/2 0 0 1/2

### T8 0 0 1 0 0

    - vektory pravděpodobností se od T2 dále periodicky opakují s periodou 3
- tento Markovský řetězec v čase nespěje k žádnému ustálenému stavu

    - stav 0 je v tomto Markovském řetězci periodický
- platí totiž NSD{n ∈ ℕ+ | Pn(0, 0) > 0} = NSD{0, 3, 6, 9, 12, 15, …} = 3>1
- aperiodický stav Markovského řetězce
  - ať M = (S, s0, P) je Markovský řetězec
  - stav s ∈ S je aperiodický, pokud NSD{n ∈ ℕ+ | Pn(s, s) > 0} = 1
  - stav je aperiodický právě tehdy, pokud není periodický
  - uvažujme o následujícím Markovském řetězci vyobrazeném níže

    - stanovme s0 = 0
    - zřejmě pro každé přirozené číslo n najdeme cestu takovou, že stav 0 bude na této cestě právě
      na pozici n
    - stav 0 je tedy aperiodický
  - všimněme si, že pokud nad stavem s existuje smyčka s nenulovou pravděpodobností, pak tento stav
    nikdy nemůže být periodický, neboť P1(s, s) > 0, tedy vyhodnocujeme NSD pro množinu obsahující i
    číslo 1, což si jako největší společný dělitel vynutí právě číslo 1
- periodický Markovský řetězec
  - ať M = (S, s0, P) je Markovský řetězec
  - Markovský řetězec M je periodický, pokud alespoň jeden jeho stav je periodický
- aperiodický Markovský řetězec
  - ať M = (S, s0, P) je Markovský řetězec
  - Markovský řetězec M je aperiodický, pokud jsou všechny jeho stavy aperiodické

Ať M = (S, s0, P) je Markovský řetězec. Při analýze ustáleného stavu (steady-state) zkoumáme, jakým
způsobem se ustálí pravděpodobnosti jednotlivých stavů v limitním případě. Ustálený stav by se tedy
dal chápat jako vektor 𝑇6 , tedy vektor hodnot 𝑡6 (𝑠) = 𝑙𝑖𝑚 𝑡. (𝑠) pro s ∈ S. Průběh . →6 takové
analýzy závisí na typu daného Markovského řetězce.
- analýza ustáleného stavu periodických Markovských řetězců

  - jak jsme viděli výše, u periodických Markovských řetězců nemusí ustálený stav vůbec existovat

  - viděli jsme, že vektory Ti se stále opakovaly, tedy limitní vektor 𝑇6 neexistoval
  - nebudeme dále řešit 🙈 🙉
- analýza ustáleného stavu neperiodických (aperiodických) ireducibilních

### Markovských řetězců

  - ať M = (S, s0, P) je Markovský řetězec, který je neperiodický a ireducibilní
  - takový Markovský řetězec tedy tvoří jedinou silně souvislou komponentu
  - ustálený stav v něm nijak nezávisí na tom, který stav je iniciální
  - lze řešit pomocí soustavy balančních rovnic a normalizační rovnice
    - 𝑡6 (𝑠) = ∑3 ∈ $ 𝑃(𝑣, 𝑠) ⋅ 𝑡6 (𝑣)
- balanční rovnice
- tímto způsobem je sestaveno |S| rovnic, kde t∞(s) pro stavy s jsou jednotlivé neznámé
- rovnice vyjadřuje, že pravděpodobnost stavu s v nekonečnu závisí na pravděpodobnosti ostatních
  stavů v nekonečnu a na pravděpodobnostech, že stav s bude z ostatních stavů jednokrokově dosažen
- vyjadřujeme tím, “kolik pravděpodobnosti může v nekonečnu do stavu s vtéct”
    - ∑3 ∈ $ 𝑡6 (𝑣) = 1
- normalizační rovnice, která vyjadřuje, že i v ustáleném stavu musí být pravděpodobnost v
  Markovském řetězci rozprostřena očekávatelným způsobem respektujícím axiomatickou definici
  pravděpodobnosti
- ostatní rovnice jsou na sobě lineárně závislé, tedy bez této rovnice typicky není možné najít
  právě jedno řešení soustavy
  - uvažujme o níže vyobrazeném Markovském řetězci

    - vypočítejme jeho ustálený stav

    - sestavíme následující soustavu rovnic:
- t∞(s0) = 2/3 · t∞(s0) + 2/3 · t∞(s1)
- t∞(s1) = 1/3 · t∞(s0) + 1/2 · t∞(s2)

- t∞(s2) = 1/3 · t∞(s1) + 1/2 · t∞(s2)
- t∞(s0) + t∞(s1) + t∞(s2) = 1

    - soustava má jediné řešení [t∞(s0), t∞(s1), t∞(s2)] = [6/11, 3/11, 2/11]
- analýza ustáleného stavu obecných neperiodických Markovských řetězců
  - takové Markovské řetězce nemusí být složeny z jediné silně souvislé komponenty
  - tentokrát se mohou výsledky lišil v závislosti na iniciálním stavu
  - při analýze ustáleného stavu je nejprve nutné rozlišit jednotlivé silně souvislé komponenty a
    detekovat spodní silně souvislé komponenty, tedy rozlišit tranzientní a rekurentní stavy
  - v ustáleném stavu bude pravděpodobnost tranzientních stavů vždy nulová
    - z tranzientních stavů v nekonečnu vždy veškerá pravděpodobnost odteče
    - tak to dopadne vždy, a to nehledě na to, který stav byl v daném

### Markovském řetězci iniciální

  - pokud je některý rekurentní stav nedosažitelný z iniciálního stavu, v ustáleném stavu bude jeho
    pravděpodobnost nulová
  - pokud je některý rekurentní stav dosažitelný z iniciálního stavu, jeho pravděpodobnost v
    ustáleném stavu bude nenulová
    - stav je součástí spodní silně souvislé komponenty, do níž “vteče nějaká pravděpodobnost” a už
      ji nikdy neopustí
  - pro každou spodní silně souvislou komponentu provedeme analýzu neohraničené dosažitelnosti této
    komponenty
  - pro každou spodní silně souvislou komponentu provedeme analýzu ustáleného stavu, přičemž se na
    tuto komponentu díváme jako na samostatný aperiodický ireducibilní Markovský řetězec
  - zjištěné pravděpodobnosti ustáleného stavu spodních silně souvislých komponent pronásobíme
    pravděpodobností, že bude tato komponenta dosažena z iniciálního stavu
  - mějme níže zobrazený Markovský řetězec

    - v Markovském řetězci jsou již vyznačeny jednotlivé silně souvislé komponenty
- {s2} je spodní silně souvislá komponenta
- {s0, s1} není spodní silně souvislá komponenta
- {s3, s4} je spodní silně souvislá komponenta
    - proveďme nyní analýzu ustáleného stavu spodních silně souvislých komponent
- uvažujme o komponentě {s2} jako o samostatném Markovském řetězci
  - t∞(s2) = t∞(s2)
  - t∞(s2) = 1

  - z dvou výše uvedených rovnic plyne t∞(s2) = 1
- uvažujme o komponentě {s3, s4} jako o samostatném Markovském řetězci
  - t∞(s3) = 2/3 · t∞(s4)
  - t∞(s4) = t∞(s3) + 1/3 · t∞(s4)

  - t∞(s3) + t∞(s4) = 1

  - soustava má jediné řešení [t∞(s3), t∞(s4)] = [2/5, 3/5]
    - analyzujme neohraničenou dosažitelnost komponenty {s2}
- T = {s2}
- N = {s3, s4}
- x(s2) = 1
- x(s3) = x(s4) = 0
- x(s0) = P(s0, s3) · x(s3) + P(s0, s1) · x(s1)
- x(s1) = P(s1, s0) · x(s0) + P(s1, s1) · x(s1) + P(s1, s2) · x(s2) + P(s1, s4) · x(s4)
- zde bychom dospěli k hodnotě x(s0) = 1/5
    - analyzujme neohraničenou dosažitelnost komponenty {s3, s4}

- T = {s3, s4}
- N = {s2}
- x(s2) = 0
- x(s3) = x(s4) = 1
- x(s0) = P(s0, s3) · x(s3) + P(s0, s1) · x(s1)
- x(s1) = P(s1, s0) · x(s0) + P(s1, s1) · x(s1) + P(s1, s2) · x(s2) + P(s1, s4) · x(s4)
- zde bychom dospěli k hodnotě x(s0) = 4/5
  - je zřejmé, že neohraničená dosažitelnost všech spodních silně souvislých komponent musí sumovat
    do jedničky, 1/5 + 4/5 = 1
    - ustálený stav Markovského řetězce tedy odpovídá vektoru T∞, který lze vyjádřit jako [t∞(s0),
      t∞(s1), t∞(s2), t∞(s3), t∞(s4)] = [0, 0, 1/5 · 1, 4/5 · 2/5, 4/5 · 3/5] = [0, 0, 1/5, 8/25,
      12/25]

### Analýza očekávaného počtu kroků

Ať M = (S, s0, P) je Markovský řetězec, T ⊆ S je množina stavů. Upravme zobrazení P tak, že P(s, s)
= 1, pokud s ∈ T, tedy stavy z množiny stavů T jsou nově absorbující. Očekávaný počet kroků k
dosažení některého ze stavů z množiny T ze stavu s popisuje zobrazení e : S → ℝ ∪ {∞} definované
následovně:
- s ∈ T ⇒ e(s) = 0
  - pokud je stav s z množiny T, není třeba z něj vykonat žádný krok, abychom se v množině T ocitli
- s ∈ S \ T ⇒ e(s) = 1 + ∑3 ∈ $ 𝑃(𝑠, 𝑣) ⋅ 𝑒(𝑣)
  - pokud stav s není z množiny T, přičítáme 1 ke každému vykonanému kroku, přičemž zpětně
    propagujeme očekávaný počet kroků z dalších stavů

Příklad. Uvažujme o hře se dvěma kartami popsané v sekci o neohraničené dosažitelnosti. Spočtěme
očekávaný počet úkonů nutných k dokončení hry (mezi úkony počítáme vylosování karty, vrácení karty,
otočení karty).

### Situaci modelujeme pomocí Markovského řetězce

### Mějme množinu T = {R1, R2, A}. Zavedeme rovnice 𝑒(𝑅( ) = 0 𝑒(𝑅' ) = 0

𝑒(𝐴) = 0 𝑒(𝑠( ) = 1 + 𝑃(𝑠( , 𝑅' ) ⋅ 𝑒(𝑅' ) + 𝑃(𝑠( , 𝑅( ) ⋅ 𝑒(𝑅( ) 𝑒(𝑠' ) = 1 + 𝑃(𝑠' , 𝐴) ⋅ 𝑒(𝐴) +
𝑃(𝑠' , 𝑠+ ) ⋅ 𝑒(𝑠+ ) 𝑒(𝑠+ ) = 1 + 𝑃(𝑠+ , 𝑠( ) ⋅ 𝑒(𝑠( ) + 𝑃(𝑠+ , 𝑠' ) ⋅ 𝑒(𝑠' )

Výsledkem je vektor [e(s0), e(s1), e(s2), e(R1), e(R2), e(A)] = [8/3, 1, 7/3, 0, 0 ,0]. Pro ukončení
hry bude třeba provést průměrně 8/3 úkonů.

Pokud v textu najdete chybu, nebudete něčemu rozumět nebo budete mít dojem, že by bylo vhodné něco
doplnit, kontaktujte na discordu uživatele kocotom.
