# Old SZZ 46: SNT - Modelování spojitých systémů (bloková schémata, rovnice, numerické metody a jejich vlastnosti).

## Import Metadata

- Source: `SZZ – NISY.html`
- Source type: old student-made Google Docs export, not official current topic wording
- Old section: 46
- Old course label: SNT
- Mapping status: partial
- Primary/current agent context: szz-snt-simulation
- Current topic IDs: 39
- Related topic IDs: none
- Mapping note: Old continuous-system modeling question supports current topic 39.

## Current Topic Mapping

- 39: Modelování systémů: procesy, události, rovnice, numerické metody, stavové podmínky

## Related Current Topics

- None.

## Imported Student Notes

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

![Image from original document](images/old-46-image-001.png)

Mějme rovnici y′′ − 2y′ + y = x . Metodou snižování řádů derivaci získáme následující rovnice:

y′′ = 2y′ − y + x, y′ = ∫ y′′, y = ∫ y′Blokové schéma pak je:

![Image from original document](images/old-46-image-002.png)

Funkční bloky (bezpaměťové - nemají vnitřní stav, výstup je funkcí vstupů):

- konstanty (0 vstupu), násobení konstantou, běžné aritmetické operace + - * / (dva+ vstupů) - standardní funkce: sin, cos,...

- uživatelem def. funkce

Stavové bloky (paměťové, s vnitřním stavem - nastavují se počáteční podmínky): - integrátory, stavové proměnné (stav relé), zpoždění (posouvá vstupní signál v čase) Numerické metody a jejich vlastnosti

Poskytují diskrétní řešení diferenciálních rovnic. Obvykle je implementovaný prvek označovaný jako integrátor, který řeší obyčejnou diferenciální rovnici prvního řádu, která má obvykle tvar: y’ = f(t, y) y(0) = y0. Hledáme přibližné řešení v diskrétních časových okamžicích: tj = t0 + j.h, kde h je integrační krok (rovnice: změna hodnoty proměnné je závislá na čase a aktuálním stavu). Typy metod

Jednokrokové vs. vícekrokové (při výpočtu uvažují několik předchozích stavů, př. Adams-Bashforth)

Implicitní vs. explicitní y(t + h) := g(h, t, y(t), ...) (implicitní vyžadují k výpočtu i aktuální stav) Prediktor-korektor (Predict, Evaluate, Correct, Evaluate) (adams-bashforth)

Eulerova metoda - jednokroková, velmi jednoduchá, moc ne v praxi - málo efektivní, metoda 1. řádu Založena na taylorově rozvoji, ponechána pouze první derivace vyjádřena funkcí f(t0, y0): y(t) ≈ y(t0) + (t − t0) f(t0, y0). Výpočet následující hodnoty j-tého kroku: yj+1 = yj + h*f(tj , yj) Metody Runge-Kutta - nejčastěji používané (2,3,4 a 5. řád)

Třída jednokrokových metod, které se liší „řádem“, tedy počtem mezikroků. Všechny se vyznačují tím, že počítají několik bodů uvnitř následujícího kroku a výsledek je vážený průměr těchto bodů. RK4:

![Image from original document](images/old-46-image-003.png)

![Image from original document](images/old-46-image-004.png)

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
