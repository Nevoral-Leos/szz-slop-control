# Topic 04 Study Guide

- Otázka: Architektury se sdílenou pamětí UMA a NUMA, zajištění lokality dat, protokoly koherence pamětí cache
- Primary agent: SZZ AVS Architecture
- Primary courses: AVS
- Support courses: PRL
- Generated from: studentské materiály + lokální mapy zdrojů v `context/`

## Zdrojové Odkazy

- Aktivní studentský soubor: [old-35--avs-architektury-se-sdilenou-pameti-uma-a-numa-zajisteni-lokality-dat.md](/#/topic/4?file=context%2Favs-hpc-architecture%2Fincoming%2Fstudent-materials%2Fold-35--avs-architektury-se-sdilenou-pameti-uma-a-numa-zajisteni-lokality-dat.md)
- Původní studentský zdroj: [context/shared/incoming/student-sources/avs_sui_upa_flp_msp_prl_tin-1.pdf](/#/topic/4?file=context%2Fshared%2Fincoming%2Fstudent-sources%2Favs_sui_upa_flp_msp_prl_tin-1.pdf)
- Aktivní studentský soubor: [old-36--avs-koherence-pameti-cache-na-systemech-se-sdilenou-pameti-protokol-msi.md](/#/topic/4?file=context%2Favs-hpc-architecture%2Fincoming%2Fstudent-materials%2Fold-36--avs-koherence-pameti-cache-na-systemech-se-sdilenou-pameti-protokol-msi.md)
- Původní studentský zdroj: [context/shared/incoming/student-sources/avs_sui_upa_flp_msp_prl_tin-1.pdf](/#/topic/4?file=context%2Fshared%2Fincoming%2Fstudent-sources%2Favs_sui_upa_flp_msp_prl_tin-1.pdf)
- Globální výběr studentských zdrojů: [student-source-selection.md](/#/topic/4?file=context%2Fshared%2Fincoming%2Fstudent-source-selection.md)
- Manifest studentských materiálů: [student-materials manifest](/#/topic/4?file=context%2Fshared%2Fincoming%2Fstudent-materials%2Fmanifest.md)

## Doplnění Z Lokálních Materiálů

- partial: Old UMA/NUMA/locality question covers part of current topic 4.
- partial: Old cache-coherence/MSI question covers part of current topic 4.

### Lokální README Mapy

- Source map: [context/avs-hpc-architecture/incoming/slides/README.md](/#/topic/4?file=context%2Favs-hpc-architecture%2Fincoming%2Fslides%2FREADME.md)

## Topic 4: UMA, NUMA, Locality, Cache Coherence

- [AVS_10.pdf](/#/topic/4?file=context%2Favs-hpc-architecture%2Fincoming%2Fslides%2FAVS_10.pdf): shared-memory multiprocessors and cache coherence protocols.
- [AVS_11.pdf](/#/topic/4?file=context%2Favs-hpc-architecture%2Fincoming%2Fslides%2FAVS_11.pdf): NUMA systems, memory locality, and placement.


## Studentská Kostra

### Studentská kostra: old-35

### 4. Architektury se sdílenou pamětí UMA a NUMA, zajištění lokality dat.

V průběhu vývoje se rychlost procesorů zvyšovala, ale rychlost přístupu do pamětí nerostla
dostatečně rychle. Pokud tedy pracujeme s více procesory paralelně, práce s pamětí bude hlavním
důvodem zpoždění. Existují architektury s distribuovanou pamětí. Jedná se o clustery na serverech,
kde jsou paměti spojeny přes síťové propojení (paměť je distribuovaná mezi více fyzických hostů v
síti), typicky se zde neřeší koherence pamětí cache. V rámci jednoho stroje však vznikly dvě
základní architektury se sdílenou pamětí: UMA a NUMA.

### UMA (Uniform Memory Access)

(dollar v obrázku reprezentuje cache paměti… jakože peníze)

- Existuje jedna hlavní paměť, sdílená mezi všemi procesory, které k ní přistupují přes sdílenou
  datovou sběrnici.
- Architektura tedy poskytuje uniformní dobu přístupu do hlavní paměti do všech částí paměti (paměť
  není distribuovaná).

- Sběrnice je zde úzké hrdlo, neboť při souběžném pokusu o čtení více procesory nebo zápisu více
  procesorů dojde k přetížení sběrnice a procesory mohou operace provádět pouze pomalu, postupně.
- Implementováno pomocí výkonné sběrnice, zajišťující případně i malé množství souběžných přenosů.
- Jakmile přeroste počet procesorů určité množství, přístup UMA přestává škálovat.
- UMA architektura je jednoduchá na implementaci a levná na realizaci (je potřeba jediná sdílená
  sběrnice a jediný řadič paměti). UMA je vhodná například pro zařízení pro koncové uživatele
  (desktop, notebook, tablet, mobil aj.), ale nevhodná pro velké serverové clustery s mnoha
  procesory.

### NUMA (NonUniform Memory Access)

- Cache paměti u každého procesoru nejsou dostatečně velké, aby ukládaly takové množství dat, s
  jakým pracují dnešní procesory lokálně. Jako řešení problémů škálovatelnosti byla zavedena
  architektura NUMA.
- Neexistuje jedna centrální paměť. Místo toho, hlavní paměť je fyzicky distribuovaná mezi více
  menších pamětí.
- Každý procesor má přidělenou blízko sobě vlastní část paměti (lokální paměť), ke které přistupuje
  výrazně rychleji než k ostatním.
- K ostatním pamětím přiděleným dalším procesorům (vzdálené paměti) musí procesor přistupovat draho
  přes sběrnici.
- Vytvořením topologií nad dvojicemi (procesor, paměť) jsou určeny vlastnosti konkrétního NUMA
  systému (hustě propojená síť procesorů a pamětí má lepší rychlost přenosu než lineární propojení,
  ale je zase výrazně dražší; naopak třeba topologie hvězda nebo strom strojí někde mezi: ne příliš
  drahé, ale ani příliš rychlé ve všech případech).
- Architektura tedy poskytuje neuniformní dobu přístupu do hlavní paměti (např. lokální a vzdálený
  výpadek v cache).
- Typickou aplikací architektury NUMA jsou servery, kde jednotlivé uzly v clusteru vykonávají
  specifické operace nad vlastními daty. Zde se výhody NUMA architektury projevují nejvíce.

- NUMA architekrura je komplexní architektura drahá na implementaci.

### Lokalita dat

Problémem v NUMA systémech je udržení dat blízko k procesorům, které s nimi pracují (v lokálních
pamětích ideálně). Návrh architektury a topologie tedy potřebuje zajistit, aby nejvíce využívaná
data byla vždy co nejblíže procesorům, které je využívají.

Například data po vytvoření budou zapsána do lokální paměti, ale když dojde k přepnutí kontextu
procesorů a k pozastavenému procesu se dostane jiný procesor, najednou jsou pro něj tato data na
vzdálené paměti a dochází ke zpomalení. Když scheduler NUMA architektury dojde k situaci, že více
dat než nějaká mezní hranice se nachází na vzdálené paměti, je možné přesunout data do lokální
paměti pro zajištění lepší lokality dat.

### First Touch

Do které lokální paměti se umístí stránka se rozhoduje pomocí pravidla First Touch – stránka se
načte do lokální paměti procesoru, který na daná data přistoupí jako první. Problémem tohoto
přístupu je, že přístup k datům v rámci programu pak musí odpovídat tomuto vzoru, aby program byl
efektivní.

### Bindování procesů na NUMA domény

Moderní NUMA architektury rozdělují CPU do tzv. NUMA domény, tedy tříd ekvivalence určujících, do
které části RAM mají daná CPU jak daleko. Pokud vlákno běží na procesory v NUMA doméně 1, je
důležité, aby OS scheduler nenaplánoval vlákno po přepnutí kontextu do jiné NUMA domény, která má do
této části RAM daleko.

Pomocí explicitního bindovaní procesů do určité NUMA domény můžeme definovat, do kterých domén se
mohou vlákna naplánovat, například v OpenMP pomocí OMP_PLACES (zamkne vlákno pro pouze dané domény,
OMP_PROC_BIND umožní nastavit distribuci vláken na daném OMP místě).

### Studentská kostra: old-36

### 5. bod je volitelný a jedná se o optimalizaci, která se snaží řešit extrémní případy, kdy se nám sejde mnoho uzlů, které mají v jedné dimenzi stejnou hodnotu, např.:

Algoritmus hledání v adaptivním kD-stromě je velmi podobný hledání v základní variantě stromu, ovšem
body jsou až v listových uzlech, tzn. porovnání ve všech dimenzích provedeme

až v listových uzlech (jinak opět jdeme doleva, když v současné dimenzi je hodnota menší nebo rovna,
jinak doprava). Vkládání je také podobné, ovšem trochu složitější:
1. Nastav počáteční dimenzi
2. Pokud je strom prázdný, vrať nový listový uzel s vloženým bodem, vrať True + uzel
3. Pokud je kořen list, porovnej uložené body s vkládáným bodem na všech dimenzích, pokud se ve
   všech shodují, vrať False + kořen.
4. Jinak porovnej vkládáný bod v současné dimenzi, pokud se shoduje, vlož bod do kořene a vrať False
   + kořen.
5. Jinak najdi střední hodnotu v současné dimenzi z uložených bodů a vkládaného bodu. Vytvoř nový
   uzel, nastav střední hodnotu jako jeho hodnotu. Současný kořen nastav jako patřičný podstrom
   vytvořeného uzlu. Vytvoř nový listový uzel s vkládaným bodem a připoj jej také jako patřičný
   podstrom. Vrať True + nově vytvořený uzel.

6. Rekurzivně postupuj stejně jako v neadaptivní variantě (rekurzivně se zanoř do levého nebo
   pravého podstromu)

Existují další varianty kD-stromu, např. BSP-strom (hyperplochy nemusí být vodorovné s osami) nebo
QuadTree (rozdělujeme prostor v každé úrovni na kvadranty).

### Grid file

Struktura Grid file vychází z adaptivního hashování. Principem je, že prostor je pokryt
hashovatelnou mřížkou. Vyhledávání je pak index-sekvenční – z nějakého bodu dokážeme velmi rychle
najít buňku mřížky a uložiště pro danou buňku pak procházíme sekvenčně. Problém této metodě dělají
shluky bodů.

Prostor dělíme obecně n-dimenzionální mřížkou, která nemusí být pravidelná. Adresář každé buňce
mřížky přiřazuje datové uložiště (bucket), kde jsou uloženy body. Na obrázku můžeme vidět, že dvě
zelené buňky ukazují na stejný bucket bodů. Adresář i mřížka jsou uloženy na disku – vyhledání bodu
vyžaduje tedy nejvýše dva přístupy na disk

Algoritmus tvorby 2D Grid File – jeho vstupem je velikost mřížky M, N, rozsah prostoru <Xmin, Xmax>
a <Ymin, Ymax> a seznam bodů:
1. Vytvoříme mřížku z M, N a rozsahu prostoru (pole/seznam)
2. Nechť B je nový bucket/datová jednotka
3. Procházej mřížku nějakým vhodným způsobem a. Přidávej body do B, dokud B nezaplníš b. Nahraď B
   novým bucketem c. Pokračuj prohledávání, dokud nejsou projity všechny buňky mřížky
4. Vrať mřížku a buckety

### Hledání v mřížce pak probíhá velmi jednoduše

1. Na základě souřadnice hledaného bodu urči buňku mřížky
2. Načti odpovídající bucket z mřížky
3. Projdi sekvenčně body v bucketu, pokud je tam shodný bod, vrať True, jinak False.

### Vkládání

1. Na základě souřadnice vkládáného bodu určit buňku mřížky
2. Načti odpovídající bucket z mřížky
3. Projdi seznam bodů v bucketu, pokud se tam bod už nachází, vrať False
4. Pokud má bucket volné místo, vlož do něj bod a vrať True
5. Jinak pokud se dají buňky ještě rozdělit (každá buňka jde rozdělit maximálně jednou – je nutné
   rozdělit “celý řádek”):

a. Vytvoř nový bucket b. Rozděl buňky c. Vlož bod do příslušného bucketu a vrať True
6. Fail (nedostatek místa)

### Two-level grid file

Zavádí dvě úrovně mřížek, buňky v kořenové mřížce odkazují na podaresář (jiná mřížka). Buňky v
mřížce druhé úrovně už odkazují na bucket.

### Twin grid file

Zdvojení mřížky, nevzniká však hierarchie. Na počátku jsou body dle nějakého kritéria rozděleny mezi
mřížky. Jedna mřížka je brána jako primární, druhá jako mřížka pro případ přetečení (když dojde
místo). Dosahuje lepšího využití prostoru než začne selhávat na nedostatek místa. Umožňuje navíc
rozdělit shluky mezi mřížky, což pomůže algoritmu vyhledávání.

### Indexace ploch

Indexace ploch je principielně složitější než indexace bodů. Namísto obecný ploch se však budeme
zaměřovat pouze na indexaci obdelníků – pro složitější útvary spočítáme tzv. Minimal Bounding Box,
což je obdelník, který plochu zcela obaluje a je kolmý/rovnoběžný na osy.

### Základními principy používanými k indexaci ploch jsou

- transformace – mapování objektů z jednoho prostoru do jiného. Např. obdelník ve 2D můžeme
  reprezentovat 2 body, což můžeme brát jako bod ve 4D prostoru (nefunguje příliš dobře)
- překryv – indexovací struktury se mohou překrývat (na tomto principu staví R-Tree)
- ořezání – objekt může být duplikován ve více indexovacích strukturách

### R-Tree

Struktura inspirovaná B-stromem, tzn. je to vyvážený strom a každý uzel má pevný počet následníků.
Jak bylo naznačeno výše, staví na tom, že se indexační struktury mohou překrývat, což efektivně
znamená, že existuje více vyhledávacích cest, které může být nutné prozkoumat. Jednotlivé uzly ve
stromě odpovídají obalujícím obdelníkům, které obalují své potomky (jedná se o tzv. minimum bounding
rectangle):

Cílem vyhledávání je najít všechny objekty, které se překrývají se zadaným obdelníkem:
1. Pokud kořen není listový, zkontroluj všechny záznamy v kořeni, jestli se překrývají s hledaným
   obdelníkem. Pro všechny překrývající se obdelníky rekurzivně zavolej vyhledávání
2. Pokud kořen je list, zkontroluj všechny záznamy, jestli se překrývají s hledaným obdelníkem.
   Pokud ano, překrývající se záznam vrať

Vkládání je složitější – po vložení je nutné zvětšit rodičovský obdelník tak, aby obaloval i nově
vložený obdelník:
1. Zavolej ChooseLeaf (viz dále) pro výběr uzel, kam se má obdelník vložit
2. Pokud zvolený uzel má místo, vlož do něj vkládaný obdelník, jinak zavolej SplitNode pro obdržení
   částí L a LL
3. Zavolej AdjustTree na L
4. Pokud se rozdělil kořen, vytvoř nový kořen, jehož děti jsou dva vytvořené uzly.

ChooseLeaf – hledáme takový listový uzel, který způsobí nejmenší zvětšení, abychom zahrnuli vkládaný
obdelník AdjustTree – upraví bounding rectangle tak, aby co nejtěsněji obklopoval všechny obdelníky,
co jsou následníci ve stromě SplitNode – snaží se minimalizovat prázdný prostor:

- naivně bychom museli vyzkoušet všechny možné kombinace rozdělení, kterých je extrémně mnoho
  (exponenciálně), proto se využívá “heuristika”, tzv. algoritmus Quadratic split nebo Linear split:
  a. Vybereme dva počáteční obdelníky, tzv. semínka (algoritmus PickSeeds), každé je přiřazeno do
  vlastní skupiny. b. Pokud všechny prvky byly přiřazeny, stop. Pokud jedna skupina má tak málo
  prvků, že všechny zbývající obdelníky musí být přiřazeny do ní, aby bylo dosaženo minimální
  zaplnění B stromu, přiřaď je a konči. c. Vyber další obdelník (algoritmus PickNext) a přiřaď jej
  do skupiny, která bude muset být nejméně zvětšena pro přidání tohoto obdelníku. Remízu řeš
  přidáním obdelníku do skupiny s menší plochou. Pak pokračuj na bod (b). Algoritmy PickSeeds a
  PickNext závisí na “heuristice”, kterou využíváme, zda Quadratic nebo Linear split, např.
  Quadratic split vybírá tak, aby se maximalizovala plocha mezi počátečními obdelníky (naopak Linear
  vybere obdelníky, které jsou nejdále od sebe):

Odmazání staví na podobném principu, ovšem po odstranění zkusíme smrsknout strom operací
CondenseTree. Pokud na konci má kořen pouze jednoho následníka, kořen odmažeme a onoho následníka
uděláme kořenem.

Pokud v textu najdete chybu, nebudete něčemu rozumět nebo budete mít dojem, že by bylo vhodné něco
doplnit, kontaktujte na discordu uživatele Fifinas.
