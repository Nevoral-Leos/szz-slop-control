# Topic 39 Study Guide

- Otázka: Modelování systémů: procesy, události, rovnice, numerické metody, stavové podmínky
- Primary agent: SZZ SNT Simulation
- Primary courses: SNT
- Support courses: SIN
- Generated from: studentské materiály + lokální mapy zdrojů v `context/`

## Zdrojové Odkazy

- Aktivní studentský soubor: [old-45--snt-modelovani-diskretnich-systemu-procesy-udalosti-celularni-automaty.md](/#/topic/39?file=context%2Fsnt-simulation%2Fincoming%2Fstudent-materials%2Fold-45--snt-modelovani-diskretnich-systemu-procesy-udalosti-celularni-automaty.md)
- Původní studentský zdroj: [SZZ – NISY.html](/#/topic/39?file=SZZ%20%E2%80%93%20NISY.html)
- Aktivní studentský soubor: [old-46--snt-modelovani-spojitych-systemu-blokova-schemata-rovnice-numericke-metody-a-jej.md](/#/topic/39?file=context%2Fsnt-simulation%2Fincoming%2Fstudent-materials%2Fold-46--snt-modelovani-spojitych-systemu-blokova-schemata-rovnice-numericke-metody-a-jej.md)
- Původní studentský zdroj: [SZZ – NISY.html](/#/topic/39?file=SZZ%20%E2%80%93%20NISY.html)
- Globální výběr studentských zdrojů: [student-source-selection.md](/#/topic/39?file=context%2Fshared%2Fincoming%2Fstudent-source-selection.md)
- Manifest studentských materiálů: [student-materials manifest](/#/topic/39?file=context%2Fshared%2Fincoming%2Fstudent-materials%2Fmanifest.md)
- Referenční soubor: [SNT.pdf](/#/topic/39?file=context%2Fsnt-simulation%2Fincoming%2Freference%2FSNT.pdf)

## Doplnění Z Lokálních Materiálů

- partial: Old discrete-system modeling/cellular automata question supports current topic 39.
- partial: Old continuous-system modeling question supports current topic 39.

Lokální README mapy neobsahují přímou sekci pro toto číslo otázky. Použij obecné zdrojové mapy a dotčeného agenta.


## Studentská Kostra

### Studentská kostra: old-45

Diskrétní systém - stav modelu se mění pouze v diskrétních okamžicích, modelový čas je spojitý (někdy i diskrétní), sledování stavu: časy událostí, doba trvání obsluhy, statistiky,... Základní formy popisu: události (popis změn stavu), procesy (posloupnosti na sebe navazujicich udalosti), aktivity

![Image from original document](/api/files?path=context%2Fsnt-simulation%2Fincoming%2Fstudent-materials%2Fimages%2Fold-45-image-001.png)

Formy popisu: devs, petriho sítě, program v program. jazyce

Důležité jsou algoritmy plánování budoucích událostí. Nejčastěji se používá přístup Next-event nebo Activity-scanning.

Next-event plánuje události pomocí kalendáře, což je datová struktura typu prioritní fronta, Každá naplánovaná budoucí událost ”next event”) má v kalendáři záznam ve tvaru
[(time ; priority ; eventi ); …]. Simulace pak probíhá tak, že v každém cyklu dojde k vyjmutí nejbližší události, nastavení modelového času na čas událost a provedením akce (důležité toto pořadí) až do dosažení předem stanoveného koncového času.

Kalendář je implementovatelný lineárním seznamem se složitostí vložení O(n), stromem O(log n) nebo speciální strukturou CalendarQueue s konstantní složitostí vložení i výběru O(1):

![Image from original document](/api/files?path=context%2Fsnt-simulation%2Fincoming%2Fstudent-materials%2Fimages%2Fold-45-image-002.png)

Pro dodržení konstantní složitosti musí být průměrná délka lin. seznamu událostí v každém bucketu 1.5. Jak ale počet událostí poroste, bude muset dojít k rozšíření bucket listu, což má složitost O(n) - k tomu ale dojde průměrně za n kroků, díky čemuž zůstává průměrná složitost O(1).

Activity-scanning události neplánuje. Celkové chování modelu je popsáno množinou podmínek a odpovídajících akcí, které se kontrolují v každém cyklu algoritmu.

![Image from original document](/api/files?path=context%2Fsnt-simulation%2Fincoming%2Fstudent-materials%2Fimages%2Fold-45-image-003.png)

![Image from original document](/api/files?path=context%2Fsnt-simulation%2Fincoming%2Fstudent-materials%2Fimages%2Fold-45-image-004.png)

Procesy - v tomto kontextu dost abstraktní pojem, jedná se o posloupnosti na sebe navazujících událostí spíš než o objekt putující simulací.

Výjimkou jsou paralelní procesy - více nezávislých procesů. Kvaziparalelní procesy - více procesů na 1 procesoru (jádře) -> musí se střídat. Proces může být například zákazník v obchodu a jeho posloupnost událostí je: vstup do obchodu, výběr položek k nákupu, zaplacení na pokladně, odchod z obchodu.

Události - jednorázové akce v určitém modelovém čase

Periodická událost - sama se znovu naplánuje. Pokud proces čeká na událost, pak je tato událost s časem provedení vložena do kalendáře v řízení simulace, proces je pozastaven a řízení je předáno simulátoru. V momentě, kdy simulátor dorazí do tohoto naplánovaného momentu, je proces odpauzován.

Celulární automaty - paralelní výpočetní model založený na lokální interakci Sestává se z topologicky uspořádaných buněk v n-rozměrném (n většinou 2 nebo 3) prostoru. V každém kroku simulace je vypočítán nový stav buněk a následně jsou všechny buňky synchronně překlopeny do nových stavů.

Varianty CA: diskrétní a deterministické, stochastické, spojité

Typicky jde o diskrétní systém:

Buňka - základní element, může nabývat jednoho z konečného počtu stavů Pole buněk - n-rozměrné, obvykle 1D, nebo 2D, konečné nebo nekonečné

Okolí - různé typy, liší se počtem a pozicí okolních buněk se kterými pracuje

![Image from original document](/api/files?path=context%2Fsnt-simulation%2Fincoming%2Fstudent-materials%2Fimages%2Fold-45-image-005.png)

Pravidla - funkce stavu buňky a jejího okolí definující nový stav buňky v čase: s(t+1) = f(s(t), Ns(t))

Různé typy pravidel:

legal - z nulového stavu nesmí vzniknout nenulový

totalistic - rozhoduje součet vstupních stavů

Okrajové podmínky - Protože celulární automat má v praxi konečný počet buněk (nekonečné množství se nedá moc reálně implementovat), je nutné zavést okrajové podmínky pro buňky ležící za hranicemi modelovaného prostoru. Tyto okrajové podmínky jsou pomyslné hraniční buňky a mohou být řešeny jako:

![Image from original document](/api/files?path=context%2Fsnt-simulation%2Fincoming%2Fstudent-materials%2Fimages%2Fold-45-image-006.png)

Třídy CA - podle chování, do jakého se systém dostane v budoucnosti, se dělí na: - Třída 1 - skončí v homogenní konfiguraci (všechny buňky mají stejný stav) - Třída 2 - stabilní nehomogení konfigurace, nebo cyklická konfigurace s konečnou periodou - Třída 3 - chaotické chování (výsledkem jsou fraktální útvary)

- Třída 4 - kombinace běžného a chaotického chování

Použití CA - Použití automatů je vhodné například při fyzikálních simulacích, kdy je možné nějaký fyzikální proces, popsaný obvykle diferenciálními rovnicemi, ve kterých figuruje prostor a čas. Tyto diferenciální rovnice jsou pomocí nějaké metody prostorově i časově diskretizovany a výsledné rovnice jsou přímo implementovány jako vnitřní přechodová funkce buňek. Příklady: jednoduché vedení tepla v materiálech, simulace dopravy, sypání písku, sněhové závěje, šíření epidemie nebo požáru.

### Studentská kostra: old-46

Spojité systémy mají chování specifikované pro každý okamžik v čase. Chování je tedy funkcí závislou na čase, může jít např. o diferenciální rovnice. Simulace na číslicových systémech je diskrétní, postupuje se v čase po nějakých malých časových krocích. Délka kroku může být proměnlivá v závislosti na velikosti (odhadu) chyby způsobené diskretizací. Řízení spojité simulace

1. Inicializace počátečních podmínek

2. Posun v čase o krok dopředu

3. Vypočítání nových stavů všech proměnných v systému (krok numerické integrace), goto 2 Většinou je simulace prováděna po určitý koncový čas. Aby simulace doběhla přesně do tohoto času, je nutné při posledním kroku dokročit. Poslední krok simulace je prodloužen (spíš zkrácen) tak, aby končil přesně v koncovém čase.

Bloková schémata

Soustava rovnic může být spojitým modelem, pokud některé z proměnných či koeficientů jsou závislé na čase. Soustavu rovnic lze reprezentovat pomocí blokového schématu, sestaveného následovně:

- vstupní a výstupní proměnné jsou vstupem a výstupem blokového schématu - pokud je nějaká proměnná potřebná na vstupu více bloků, je její spoj větvený a přivedený do těchto bloků. Bloky mohou být integrátory, sčítačky, násobičky různými koeficienty - koeficienty mohou být:

- nezávislé na čase (stacionární systémy)

- časově proměnné

- konstantní (lineární systémy)

- nelineární funkce (nelineární systémy)

- zpětná vazba: pokud nějaký prvek potřebuje jako vstup hodnotu, která je závislá na jeho výstupu (typicky u integrátorů)

![Image from original document](/api/files?path=context%2Fsnt-simulation%2Fincoming%2Fstudent-materials%2Fimages%2Fold-46-image-001.png)

Mějme rovnici y′′ − 2y′ + y = x . Metodou snižování řádů derivaci získáme následující rovnice:

y′′ = 2y′ − y + x, y′ = ∫ y′′, y = ∫ y′Blokové schéma pak je:

![Image from original document](/api/files?path=context%2Fsnt-simulation%2Fincoming%2Fstudent-materials%2Fimages%2Fold-46-image-002.png)

Funkční bloky (bezpaměťové - nemají vnitřní stav, výstup je funkcí vstupů):

- konstanty (0 vstupu), násobení konstantou, běžné aritmetické operace + - * / (dva+ vstupů) - standardní funkce: sin, cos,...

- uživatelem def. funkce

Stavové bloky (paměťové, s vnitřním stavem - nastavují se počáteční podmínky): - integrátory, stavové proměnné (stav relé), zpoždění (posouvá vstupní signál v čase) Numerické metody a jejich vlastnosti

Poskytují diskrétní řešení diferenciálních rovnic. Obvykle je implementovaný prvek označovaný jako integrátor, který řeší obyčejnou diferenciální rovnici prvního řádu, která má obvykle tvar: y’ = f(t, y) y(0) = y0. Hledáme přibližné řešení v diskrétních časových okamžicích: tj = t0 + j.h, kde h je integrační krok (rovnice: změna hodnoty proměnné je závislá na čase a aktuálním stavu). Typy metod

Jednokrokové vs. vícekrokové (při výpočtu uvažují několik předchozích stavů, př. Adams-Bashforth)

Implicitní vs. explicitní y(t + h) := g(h, t, y(t), ...) (implicitní vyžadují k výpočtu i aktuální stav) Prediktor-korektor (Predict, Evaluate, Correct, Evaluate) (adams-bashforth)

Eulerova metoda - jednokroková, velmi jednoduchá, moc ne v praxi - málo efektivní, metoda 1. řádu Založena na taylorově rozvoji, ponechána pouze první derivace vyjádřena funkcí f(t0, y0): y(t) ≈ y(t0) + (t − t0) f(t0, y0). Výpočet následující hodnoty j-tého kroku: yj+1 = yj + h*f(tj , yj) Metody Runge-Kutta - nejčastěji používané (2,3,4 a 5. řád)

Třída jednokrokových metod, které se liší „řádem“, tedy počtem mezikroků. Všechny se vyznačují tím, že počítají několik bodů uvnitř následujícího kroku a výsledek je vážený průměr těchto bodů. RK4:

![Image from original document](/api/files?path=context%2Fsnt-simulation%2Fincoming%2Fstudent-materials%2Fimages%2Fold-46-image-003.png)

![Image from original document](/api/files?path=context%2Fsnt-simulation%2Fincoming%2Fstudent-materials%2Fimages%2Fold-46-image-004.png)

Přesnost numerickych metod: lokální chyba v libovolném kroku je rozdíl mezi výsledkem metody a výsledkem přesného řešení. S velikostí kroku klesá chyba způsobená zaokrouhlením a stoupá chyba numerické aproximace, celková chyba jej jich součtem. Cílem je zvolit ideální velikost kroku. Stabilita - podstatná vlastnost numerické metody

Nestabilní metoda: při příliš velkém kroku se výsledky neustále vzdalují od přesného řešení. Každá metoda má jinak definovanou oblast stability, což je plocha v komplexní rovině, na které leží vlastní čísla matice A soustavy řešených dif. rovnic.).

Některé metody jsou kvůli nevhodné oblasti nepoužitelné pro tuhé systémy, protože by bylo potřeba použít příliš krátky integrační krok (⇒ neefektivní). Tuhost soustavy způsobuje nestabilitu i nekterých metod. Pro použití u tuhých systému jsou vhodné metody, které jsou stabilní pro celou komplexní polorovinu „nalevo“ od počátku. Metody, ktere jsou tzv. ”A-stabilní”, jsou pouzitelné pro řešení tuhych rovnic.

DAE (Differential-Algebraic Equations) - při výpočtu derivací je v některých modelech třeba řešit soustavy algebraických rovnic (např. při popisu el. obvodů). Nejjednodušší je pro každé vyhodnocení f řešit algebraické rovnice g.

Parciální diferenciální rovnice - obsahují derivace podle více proměnných. Řád určuje nejvyšší derivace. Vstupy do simulace jsou:

- Počáteční podmínky, tedy hodnoty proměnných v čase 0

- Okrajové podmínky, tedy omezující podmínky pro některé proměnné, které omezují řešení rovnic na určitou „oblast“ (interval hodnot pro tuto proměnnou). Příkladem je např. model kmitající struny, která má danou délku a na krajích je upevněna. Okrajové podmínky pro výchylku i derivaci výchylky jsou nastaveny pevně na 0

Např rovnice: ∂2y/∂t2 = a * ∂2y/∂x2

Metody řešení PDE

- metoda konečných diferencí

- metoda přímek - ponechám derivaci podle jedne promenne jinak stejne jako kon. diference - metoda konečných prvků - prvky nemusí být jen čtverce, jinak stejne jako kon. diference - metoda konečných objemů - řeší problém přesunu tekutin v prostoru

- metoda Monte-Carlo

Metoda konečných diferencí (metoda sítí)

Pokryji oblast řešení sítí konečného počtu uzlových bodů, derivace pak nahradim diferencemi v těchto bodech.

- diference = lineární kombinace funkčních hodnot v okolních bodech

- oblast vyhraněná okrajovými podmínkami je pokryta sítí uzlových bodů - v těchto bodech jsou derivace nahrazeny diferencemi

- řešení soustavy rovnic, analogie ke konečnému automatu

Metoda přímek

- stejné jako metoda konečných diferencí, ale je derivace jedné proměnné je ponechána (zbylé proměnné jsou nahrazeny diferencemi)

- soustava obyč. diferenciálních rovnic, řešení numerickými metodami viz výše - metody přímek se dělí podle toho která proměnná zůstává spojitá

- DSCT - discrete space continuous time - diference v prostoru (diskretizace prostoru), derivace zůstává u časové proměnné

- taky analogie ke konečnému automatu
