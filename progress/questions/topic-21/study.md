# Topic 21 Study Guide

- Otázka: Distribuované a paralelní algoritmy: řazení, select, vyhledávání
- Primary agent: SZZ PRL Parallel Distributed
- Primary courses: PRL
- Support courses: AVS
- Generated from: studentské materiály + lokální mapy zdrojů v `context/`

## Zdrojové Odkazy

- Aktivní studentský soubor: [old-39--prl-distribuovane-a-paralelni-algoritmy-algoritmy-razeni-select-algoritmy-vyhled.md](/#/topic/21?file=context%2Fprl-parallel-distributed%2Fincoming%2Fstudent-materials%2Fold-39--prl-distribuovane-a-paralelni-algoritmy-algoritmy-razeni-select-algoritmy-vyhled.md)
- Původní studentský zdroj: [context/shared/incoming/student-sources/avs_sui_upa_flp_msp_prl_tin-1.pdf](/#/topic/21?file=context%2Fshared%2Fincoming%2Fstudent-sources%2Favs_sui_upa_flp_msp_prl_tin-1.pdf)
- Globální výběr studentských zdrojů: [student-source-selection.md](/#/topic/21?file=context%2Fshared%2Fincoming%2Fstudent-source-selection.md)
- Manifest studentských materiálů: [student-materials manifest](/#/topic/21?file=context%2Fshared%2Fincoming%2Fstudent-materials%2Fmanifest.md)

## Doplnění Z Lokálních Materiálů

- exact: Old PRL sorting/select/search algorithms question maps to current topic 21.

### Lokální README Mapy

- Source map: [context/prl-parallel-distributed/incoming/current-2425/README.md](/#/topic/21?file=context%2Fprl-parallel-distributed%2Fincoming%2Fcurrent-2425%2FREADME.md)

## Topic 21: Sorting, Select, Search

- [2425_Razeni.pdf](/#/topic/21?file=context%2Fprl-parallel-distributed%2Fincoming%2Fcurrent-2425%2F2425_Razeni.pdf): algorithm analysis, processor/time/work framing, parallel sorting, selection, and search-style patterns.


## Související Studentské Materiály

- [old-38--prl-klasifikace-a-vlastnosti-paralelnich-a-distribuovanych-architektur-zakladni.md](/#/topic/21?file=context%2Fprl-parallel-distributed%2Fincoming%2Fstudent-materials%2Fold-38--prl-klasifikace-a-vlastnosti-paralelnich-a-distribuovanych-architektur-zakladni.md): Old PRL architecture/topology topic is not standalone now; keep as PRL background.

## Studentská Kostra

### Studentská kostra: old-39

### 55. Distribuované a paralelní algoritmy - algoritmy řazení, select, algoritmy vyhledávání.

V distribuovaných algoritmech kromě klasických metrik pro vyhodnocení kvality algoritmu (časová
složitost, paměťová složitost) sledujeme i další metriky, konkrétně:
- počet procesorů potřebných k řešení úlohy v závislosti na velikosti instance
- cena paralelního řešení c(n) = p(n) * t(n) (počet procesorů krát čas)
- zrychlení: čas sekvenčního algoritmus / čas paralelního algoritmu
- efektivnost: čas sekvenčního algoritmu / cena paralelního algoritmu:
  - < 1 – neoptimální (způsobeno režií související s paralelizací)
  - = 1 – optimální

### Algoritmy řazení

V algoritmech paralelního řazení typicky uvažujeme, že žádné dva prvky si nejsou rovny. Pokud bychom
přesto měli takový soubor čísel, mohli bychom ke každému číslu přidat jeho pořadí a následně řadit
podle dvojic (hodnota, pořadí), které už jsou jistě unikátní. Pro srovnání budeme využívat optimální
sekvenční algoritmus (např. merge sort), jehož časová složitost je t(n) = O(n log n).

### Enumeration sort

Pozice prvku v seřazené posloupnosti je dána počtem prvků, které jsou menší než tento prvek.
Základním provedením je implementace na mřížce n x n, kde procesory v řádcích a sloupcích jsou
propojeny do binárního stromu. Každý procesor se stará o porovnání dvojice prvků – tyto dva prvky má
uloženy v registrech A a B. K tomu má ještě registr RANK, do kterého může přičítat. Princip
algoritmu je následující:
1. Každý prvek je porovnán se všemi ostatními pomocí jedné řady procesorů (pokud je prvek
   odpovídající danému řádku větší, nastavíme RANK na 1, jinak na 0)
2. RANK je pomocí stromové struktury sečten a v prvním sloupci v každém řádku je spočten celkový
   RANK, tzn. počet prvků, které jsou menší než prvek odpovídající danému řádku.
3. Prvky jsou přemístěny podle hodnoty RANK

Složitost prvního kroku je O(log n) – šíření v řádích a sloupcích probíhá po binárním stromě. V
kroku 2 probíhá sčítání na stromové struktuře, taktéž O(log n). Nakonec přesun hodnot podle RANK
probíhá přes diagonálu, aby bylo zamezeno konfliktů. Vzhledem k posílání po stromové struktuře opět
složitost O(log n). Celkem tedy složitost je O(log n) a cena O(n^2 log n), což není optimální.
Znázornění kroku 3:

### Odd-even transposition sort

Paralelní analogie bubble sort. Máme lineární pole n procesorů, každý obsahuje jednu z řazených
hodnot. V prvním kroku se každý lichý procesor spojí se svým sousedem vpravo a porovnají své
hodnoty. Je-li hodnota vlevo větší než hodnota vpravo, vymění si své hodnoty. V druhém kroku se
stane to stejné, ale tentokrát se spojují sudé procesory. Po maximálně n krocích jsou hodnoty
seřazeny. Časová složitost je tedy O(n), cena O(n^2), což není optimální.

### Odd-even merge sort

Řadí se sítí speciálních procesorů, každý má 2 vstupy a dva výstupy (Low, High). Procesor hodnoty na
vstupu porovná a menší dá na výstup Low, větší na výstup High. Řazení pak probíhá kaskádou sítí,
výstupem každé úrovně jsou pak seřazené pod-posloupnosti. Časová složitost je O(log^2 n), cena
O(nlog^4 n), což není optimální.

### Merge-splitting sort

Opět lineární pole procesorů, funguje na podobném principu jako odd-even transposition sort, ovšem
každý procesor uchovává několik čísel. Namísto jednoduchého porovnání a přehození pak provádíme
operaci merge a následný split na seřazené podposloupnosti.

### Pipeline merge sort

Opět lineární pole procesorů, data tentokrát však nejsou uložena v procesorech, ale postupně do nich
vstupují jako na zřetězené lince. Každý procesor spojuje dvě seřazené posloupnosti do delší seřazené
posloupnosti (z počátku seřazené posloupnosti velikosti 1, pak velikosti 2, 4, …). Časová složitost
je O(n), přičemž využíváme log(n) procesorů, cena je tedy O(n log n), tedy algoritmus je optimální.
(Algoritmus je navržen právě tak, aby používal právě počet procesorů nutný k dosažení optimální
ceny.)

### Enumeration sort na lineárním poli procesorů

Máme n procesorů, které jsou propojeny společnou sběrnicí, která v každém kroku umožňuje přenést
jednu hodnotu. Každý procesor má v sobě uloženo:
- X – jeden prvek z posloupnosti, fixní po celou dobu běhu
- Y – postupně všechny prvky z posloupnosti, probíhá posun doprava napříč procesory
- C – kolikrát bylo X větší než procházející Y
- Z – seřazený prvek posloupnosti

### Algoritmus funguje následovně

1. Registr C se nastaví na 1
2. 2n-krát paralelně proběhne následující krok (iteraci označme k): a. Pokud vstup není vyčerpán,
   vloží se prvek i do registru X procesoru i (sběrnicí) a zároveň se vloží do prvního procesoru do
   registru Y a zároveň se obsah všech registrů Y ve všech registrech posune doprava b. Každý
   procesor s neprázdnými X a Y je porovná a inkrementuje C, pokud X > Y c. Je-li k > n (byl
   vyčerpán vstup), pak procesor (k-n) pošle sběrnicí obsah svého registru X procesoru (C - n),
   který jej uloží do svého registru Z. Tím umístíme jeden prvek na jeho finální místo.

3. Nakonec posouvají procesory své registry Z doprava a tím je produkována výsledná posloupnosti
   Časová složitost je O(n), cena je tedy O(n^2), což není optimální.

### Minimum Extraction sort

Stromová hierarchie procesorů, každý listový procesor obsahuje jeden prvek. Každý nelistový procesor
porovná hodnoty svých dvou synů a menší z nich pošle svému otci. Tímto způsobem minimální prvek bude
v kořenovém procesoru po log n krocích a v každém dalším kroku se získá další nejmenší prvek. Časová
složitost je tedy O(n), počet procesorů je lineární, tedy cena O(n^2).

### Bucket sort

Řazení stromem procesorů s m listovými procesory, přičemž n = 2^m. Každý listový procesor obsahuje
n/m řazených prvků a umí je seřadit optimálním sekvenčním algoritmem (heap sort, merge sort). Každý
nelistový procesor umí spojit dvě seřazené posloupnosti sekvenčním algoritmem. Časová složitost
O(n), je využit logaritmický počet procesorů, celkém tedy cena O(n log n), tj. optimální.

### Median Finding and Splitting

Stejná architektura jako bucket sort, tentokrát však nelistové procesory umí nalézt medián v
optimálním čase (algoritmus select s lineární složitostí) – následně každý nelistový procesor najde
medián a rozdělí prvky na prvky větší a menší než medián – menší dá levému procesoru a větší pravému
procesoru. Jedná se tedy o paralelní verzi quicksortu. Časová složitost je O(n), cena je tedy O(n
log n), je tedy také optimální.

### Algoritmus Select

Algoritmus Select obecně hledá k-tý nejmenší prvek v posloupnpsti S. Speciálním případem je pak k =
|S| / 2, tzn. medián. Algoritmus select funguje na principu rozděl a panuj (divide and conquer) –
celý seznam je rozdělen na podseznamy malé délky Q (např. 5), ve kterých je rekurzivně nalezen
medián (medián je v malém seznamu nalezen pomocí seřazení). Následně spočítáme medián mediánů, na
základě kterého rozdělíme prvky na větší/rovno/menší a podle velikosti těchto seznamů rekurzivně
hledáme medián už pouze v podmnožině prvků. Pro rozumné Q má algoritmus lineární časovou složitost.

Paralelizace algoritmu select provedeme tak, že hledání mediánu v podposloupnostech provádíme
paralelně:

Časová složitost pro N procesorů, je rovna O(n/N), cena je tedy O(n), jedná se tedy o optimální
paralelní algoritmus. Této časové složitosti dosáhneme díky implementaci kroku 4 pomocí algoritmu
parallel splitting, který rozděluje posloupnost prvků na hodnoty větší/rovno/menší než zadaná
hodnota (sekvenční algoritmus má tedy lineární časovou složitost). Algoritmus funguje následovně:

V principu každý procesor spočítá dílčí množiny L, E, G a následně pomocí sumy prefixů (viz další
otázka) určíme, na který index celkové posloupnosti má procesor začít nahrávat svoji dílčí
posloupnost. Tímto se předchází kolizím při paralelním zápisu do paměti. Rozdělení se provádí
sekvenčním algoritmem, pro N procesorů je tedy složitost O(n/N). Druhý krok (na obrázku jako iii) je
suma prefixů, který má složitost O(log N), spojení subsekvencí má opět složitost O(n/N). Celkem tedy
O(log N + n/N) = O(n/N) pro dostatečně malé N. Cena je tedy optimální.

### Algoritmy vyhledávání

Při vyhledávání máme sekvenci prvků X = {x1, x2, …, xn} a hledaný prvek x. Máme za úkol zjistit, zda
existuje k takové, že x = xk, a případně zjistit k. Rozlišujeme dva případy
- posloupnost není seřazená. Optimální sekvenční algoritmus má lineární časovou složitost
- poslouponost je seřazená. Optimální sekvenční algoritmus má logaritmickou časovou složitost
  (binary search)

### N-ary search

Paralelní rozšíření binárního vyhledávání (pracuje nad seřazenou sekvencí dat). U binárního
vyhledávání zjistíme v každém kroku, ve které polovině se prvek nachází s pomocí jednoho procesoru.
Pokud máme N procesorů, můžeme zjistit, ve které z N+1 částí se prvek nachází. Každý procesor
dostane přidělenou podsekvenci a podívá se podle svého posledního prvku,

jestli je hledaný prvek vpravo nebo vlevo. Rekurzivně pak hledáme v podsekvenci, kde levý procesor
říká, že je prvek vpravo, zatímco pravý procesor říká, že je prvek vlevo:

### Unsorted search

Vyhledávání v neseřazené posloupnosti s využitím N procesorů. Každý procesor hledá sekvenčním
algoritmem v neseřazené podsekvenci:

Problémem je hlavně první krok (načtení dat) a třetí krok (spojení dílčích výsledků jednotlivých
procesorů) – jejich složitost záleží na architektuře, na které algoritmus implementujeme. Druhý krok
má nezávisle na architektuře složitost O(n/N). První a třetí krok:
- EREW – 1. krok načtení s využitím stromu O(log N), třetí krok taktéž, cena je tedy

### O(NlogN + n), což není optimální

- CREW – 1. krok konstantní díky sdílenému čtení, 3. krok zůstává logaritmický
- CRCW – umožňuje i sdílený zápis, tedy sjednocení výsledků v kroce 3 proběhne v konstantním čase,
  celková složitost je tedy O(n/N), cena je tedy O(n) -> optimální.

### Tree search

Každý listový uzel má jeden prvek seznamu. Kořen načte hledanou hodnotu x a předá ji synům, až se
takto dostane hledaná hodnota k listům. Každý list pak nastaví výsledek na 1, pokud jeho prvek je
roven x, jinak na 0. Následně se po úrovních ve stromě provádí v nelistových uzlech operace OR nad
syny, až se do kořene dostane výsledná hodnota – 1 v případě nalezení a 0 v případě nenalezení.
Složitost je vzhledem ke stromovým operacím O(log n), což vzhledem k lineárnímu počtu procesorů dává
neoptimální cenu O(n log n). Příklad hledání čísla 17 v posloupnosti {15, 17, 19, 17}:

Pokud v textu najdete chybu, nebudete něčemu rozumět nebo budete mít dojem, že by bylo vhodné něco
doplnit, kontaktujte na discordu uživatele Fifinas.
