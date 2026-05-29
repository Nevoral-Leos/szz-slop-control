# Topic 22 Study Guide

- Otázka: Model PRAM, suma prefixů a její aplikace
- Primary agent: SZZ PRL Parallel Distributed
- Primary courses: PRL
- Support courses: AVS
- Generated from: studentské materiály + lokální mapy zdrojů v `context/`

## Zdrojové Odkazy

- Aktivní studentský soubor: [old-40--prl-model-pram-suma-prefixu-a-jeji-aplikace.md](/#/topic/22?file=context%2Fprl-parallel-distributed%2Fincoming%2Fstudent-materials%2Fold-40--prl-model-pram-suma-prefixu-a-jeji-aplikace.md)
- Původní studentský zdroj: [context/shared/incoming/student-sources/avs_sui_upa_flp_msp_prl_tin-1.pdf](/#/topic/22?file=context%2Fshared%2Fincoming%2Fstudent-sources%2Favs_sui_upa_flp_msp_prl_tin-1.pdf)
- Globální výběr studentských zdrojů: [student-source-selection.md](/#/topic/22?file=context%2Fshared%2Fincoming%2Fstudent-source-selection.md)
- Manifest studentských materiálů: [student-materials manifest](/#/topic/22?file=context%2Fshared%2Fincoming%2Fstudent-materials%2Fmanifest.md)

## Doplnění Z Lokálních Materiálů

- exact: Old PRAM/prefix sum question maps to current topic 22.

### Lokální README Mapy

- Source map: [context/prl-parallel-distributed/incoming/current-2425/README.md](/#/topic/22?file=context%2Fprl-parallel-distributed%2Fincoming%2Fcurrent-2425%2FREADME.md)

## Topic 22: PRAM, Prefix Sum, Matrix/Vector Algorithms

- [2425_Matice.pdf](/#/topic/22?file=context%2Fprl-parallel-distributed%2Fincoming%2Fcurrent-2425%2F2425_Matice.pdf): matrix and vector algorithms; use with PRAM/work-depth framing from [2425_Razeni.pdf](/#/topic/22?file=context%2Fprl-parallel-distributed%2Fincoming%2Fcurrent-2425%2F2425_Razeni.pdf).


## Studentská Kostra

### Studentská kostra: old-40

### 56. Model PRAM, suma prefixů a její aplikace.

Model je rozhraní, které odděluje aplikaci (high-level) od architektury (low-level). Model poskytuje
aplikaci operace prostřednictvím nějakého rozhraní a po architektuře požaduje implementaci těchto
operací. Model PRAM (Parallel Random Access Machine) se vyznačuje následujícím:
- synchronní model paralelního výpočtu, ve kterém několik procesorů komunikuje pomocí sdílené paměti
- sdílená paměť se skládá z neomezeného počtu registrů
- všechny procesory (model RAM) jsou řízeny jedním společným programem a vykonávají tedy stejný kód,
  každý RAM má nějakou svoji lokální paměť a přístup do sdílené paměti

Každý problém řešitelný PRAMem s p procesory v t krocích je také řešitelný s p’ <= p procesory v O(t
p/p’) krocích. Abychom takového chování dosáhli, rozdělíme původních p procesorů do p’ skupin
rovnoměrně a každý z p’ procesorů pak simuluje chování své skupiny procesorů.

Souběžný přístup ke sdílené paměti může být modelem omezen, rozlišujeme čtyři různé architektury
přístupu:
- EREW – exclusive read, exclusive write
- ERCW – exclusive read, concurrent write – nepoužívá se, nemá opodstatnění (souběžný zápis je
  náročnější zajistit než souběžné čtení)
- CREW – concurrent read, exclusive write
- CRCW – concurrent read, concurrent write – technicky obtížně realizovatelný

### U architektur CRCW rozlišujeme ještě architektury dle způsobu řešení zápisových konfliktů

- COMMON – všechny zapisované hodnoty musí být shodné
- ARBITRARY – zapisované hodnoty mohou být různé, zapíše se libovolná z nich
- PRIORITY – procesory mají pevné priority, zapíše se hodnota zapisovaná procesorem s nejvyšší
  prioritou

Zavádíme relaci ≥ s interpretací 𝐴 ≥ 𝐵 znamená, že algoritmus, který běží na architektuře B, běží
beze změn i na architektuře A. Platí hierarchie PRIORITY ≥ ARBITRARY ≥ COMMON ≥ CREW PRAM ≥ EREW
PRAM.

Příklad algoritmus BROADCAST – chceme rozšířit jednu hodnotu mezi všechny procesory. Na CRCW a CREW
triviální – každý procesor si načte hodnotu ze sdílené paměti v konstantním čase. Na EREW je třeba
simulovat současné čtení, např. tak, že procesor P1 pošle hodnotu P2, v druhém kroce P1 pošle
hodnotu P3, P2 pošle hodnotu P4, ve třetím kroce P1 pošle hodnotu P5, P2 pošle hodnotu P6, P3 pošle
hodnotu P7, P4 pošle hodnotu P8, …

### Suma prefixů

Suma prefixů je operace, jejímž vstupem je binární asociativní operátor ⊕ a uspořádáná posloupnost
[𝑎! , 𝑎" , . . . , 𝑎# ] a výstupem je posloupnost [𝑎! , (𝑎! ⊕ 𝑎" ), . . . , (𝑎! ⊕ 𝑎" ⊕. . .⊕ 𝑎# )].
Například pro operátor sčítání a posloupnost [1, 2, 3, 4] je výstupem sumy prefixů [1, 3, 6, 10].
Mnoho problémů jde řešit pomocí sumy prefixů (viz např. parallel splitting u algoritmu select). Suma
prefixů je v knihovně MPI implementována ve funkci MPI_scan. Operátorem může být libovolný
asociativní operátor (tzn. (𝑎 ⊕ 𝑏) ⊕ 𝑐 = 𝑎 ⊕ (𝑏 ⊕ 𝑐)), např. sčítání, násobení, minimum, maximum,
and, or, xor, konkatenace řetězce, násobení matic.

### Rozlišujeme 3 typy operací, všechny svým způsobem počítají sumu prefixů

- scan – suma prefixů přesně jak byla definována výše (tzv. inclusive scan)
- prescan – suma prefixů, ale na i-tou pozici není započítán i-tý prvek. Výstupem je tedy
  posloupnost [𝐼, 𝑎! , (𝑎! ⊕ 𝑎" ), . . . (𝑎! ⊕ 𝑎" ⊕. . .⊕ 𝑎#%" )], kde I je neutrální prvek operace.
- reduce – výstupem je poslední hodnota operace scan, tzn. výsledek operace ⊕ aplikované na celou
  posloupnost

### Operaci reduce můžeme efektivně paralelně spočítat pomocí stromu procesorů

Strom má výšku log n, časová složitost je tedy O(log n). Počet procesorů je ovšem lineární, tzn.
cena je O(n log n), což není optimální (triviální sekvenční algoritmus má lineární časovou
složitost). Lepší cenu dosáhneme tím, že procesorů bude méně než je počet prvků, tzn. každý procesor
bude zpracovávat několik čísel. Nejprve provede každý procesor operaci reduce pomocí sekvenčního
optimálního algoritmu na svoji podsekvenci, a pak probíhá reduce po stromě stejně jako výše. Pro N
procesorů dostáváme složitost O(n/N + log N). Pokud je log N < n/N, pak je časová složitost O(n/N) a
tedy cena O(n), což je optimální.

Operace reduce se také nazývá upsweep – posouváme hodnoty nahoru stromem. Pro výpočet pre-scan se
nejprve spočítá operace reduce a potom se provede operace downsweep, která funguje následovně:
- kořenu se přiřadí neutrální prvek operace
- provádí se log n kroků, počínaje kořenem, směrem k listům (po úrovním). Uzel dá svému pravému
  synovi (𝑠𝑣𝑜𝑗𝑖 ℎ𝑜𝑑𝑛𝑜𝑡𝑢 ⊕ ℎ𝑜𝑑𝑛𝑜𝑡𝑢 𝑙𝑒𝑣éℎ𝑜 𝑠𝑦𝑛𝑎) a levému synovi dá svoji hodnotu.

(Ukázka Down Sweep je demonstrována na obrázku. Vstupní konfigurací byl strom ukázaný vlevo.)

Pokud bychom chtěli inclusive scan, namísto exclusive scan, odstraníme první prvek (neutrální prvek)
a na konec přidáme hodnotu reduce. Časová složitost downsweep je stejná jako u upsweep, opět
provádíme operace na stromě po úrovních – O(n/N), cena je tedy O(n), což je optimální.

### Aplikace sumy prefixů

### Packing problem

Máme k dispozici k položek rozmístěných v poli o velikosti n, k < n, tzn. v poli jsou prázdná místa.
Chceme prvky smrsknout do prvních k pozic. Přiřadíme hodnotu 1 prvkům pole, které mají položku, 0
ostatním. Následně spočítáme +-scan, jehož výsledek pro prvek, na kterém je položka, udává, na který
index výsledného pole musíme položku přesunout:

### Viditelnost

Je dána matice terénu ve formě matice nadmořských výšek a pozorovací bod X (místo pozorovatele).
Chceme určit, které body jsou viditelné z místa X. Princip řešení je následující:
- určíme vektor výšek bodů podél pozorovacího paprsku z místa X
- převedeme vektor výšek na vektor úhlů
- spočítáme max-prescan. Pro zjištění viditelnosti srovnáme každý úhel s maximem – pokud je úhel
  větší než dosavadní maximum (spočtené v prescanu), pak je bod viditelný:

### Paralelní CLA (Carry-Look-Ahead) sčítačka

Principem je určit pole D, kde hodnoty jsou propagate (p – propagujeme přenos), stop (s – zastavíme
přenos), generate (g – vygenerujeme přenos). Výpočet je jednoduchý, pro každý bit:
- pokud jsou oba bity 1, pak nastavíme generate
- pokud jsou oba bity 0, pak nastavíme stop
- jinak nastavíme propagate Následně zadefinujeme nad p, s, g operaci a spočítáme její scan, abychom
  určili, jaké budou carry bity:

### Radix sort

Bitový radix sort (radix = 2) funguje následovně. V každém kroku se bere v úvahu 1 bit klíče a
pomocí operace split se prvky s nulovým bitem přemístí na začátek pole a prvky s jedničkovým bitem
na konec. Operaci split můžeme paralelizovat pomocí ⊕ −𝑝𝑟𝑒𝑠𝑐𝑎𝑛𝑢 a to tak, že pomocí operací
scan/prescan určíme správnou pozici prvku a v konstantním čase přemístíme.

### Quicksort

V rámci paralelizace funkce quicksort se využívá upravená suma prefixů, tzv. segmentovaný scan.
Kromě klasických vstupů ještě přidáváme uspořádanou posloupnost příznaků (jedničky a

nuly), která rozděluje vstupní posloupnost na segmenty. V každém segmentu je suma prefixů počítána
zvlášť:

Pokud v textu najdete chybu, nebudete něčemu rozumět nebo budete mít dojem, že by bylo vhodné něco
doplnit, kontaktujte na discordu uživatele Fifinas.
