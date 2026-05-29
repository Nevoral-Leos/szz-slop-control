# Topic 15 Study Guide

- Otázka: Prostorové databáze a indexace: mapování prostoru, kD-Tree, Grid File, R-Tree
- Primary agent: SZZ UPA Data Systems
- Primary courses: UPA
- Support courses: IAL
- Generated from: studentské materiály + lokální mapy zdrojů v `context/`

## Zdrojové Odkazy

- Aktivní studentský soubor: [old-10--upa-prostorove-db-problematika-mapovani-prostoru-ukladani-indexace-vyuziti.md](/#/topic/15?file=context%2Fupa-data-systems%2Fincoming%2Fstudent-materials%2Fold-10--upa-prostorove-db-problematika-mapovani-prostoru-ukladani-indexace-vyuziti.md)
- Původní studentský zdroj: [context/shared/incoming/student-sources/avs_sui_upa_flp_msp_prl_tin-1.pdf](/#/topic/15?file=context%2Fshared%2Fincoming%2Fstudent-sources%2Favs_sui_upa_flp_msp_prl_tin-1.pdf)
- Aktivní studentský soubor: [old-11--upa-indexace-nejen-v-prostorovych-db-kd-tree-a-grid-file-vc-jejich-variant-a-r-t.md](/#/topic/15?file=context%2Fupa-data-systems%2Fincoming%2Fstudent-materials%2Fold-11--upa-indexace-nejen-v-prostorovych-db-kd-tree-a-grid-file-vc-jejich-variant-a-r-t.md)
- Původní studentský zdroj: [context/shared/incoming/student-sources/avs_sui_upa_flp_msp_prl_tin-1.pdf](/#/topic/15?file=context%2Fshared%2Fincoming%2Fstudent-sources%2Favs_sui_upa_flp_msp_prl_tin-1.pdf)
- Globální výběr studentských zdrojů: [student-source-selection.md](/#/topic/15?file=context%2Fshared%2Fincoming%2Fstudent-source-selection.md)
- Manifest studentských materiálů: [student-materials manifest](/#/topic/15?file=context%2Fshared%2Fincoming%2Fstudent-materials%2Fmanifest.md)

## Doplnění Z Lokálních Materiálů

- partial: Old spatial DB question covers the spatial database half of current topic 15.
- partial: Old spatial indexing question covers the index half of current topic 15.

### Lokální README Mapy

- Source map: [context/upa-data-systems/incoming/slides/README.md](/#/topic/15?file=context%2Fupa-data-systems%2Fincoming%2Fslides%2FREADME.md)

## Topic 15: Spatial Databases and Indexing

- [10-spatial_DB.pdf](/#/topic/15?file=context%2Fupa-data-systems%2Fincoming%2Fslides%2F10-spatial_DB.pdf): spatial databases and indexing basics.
- [12-13-spatial_DB.pdf](/#/topic/15?file=context%2Fupa-data-systems%2Fincoming%2Fslides%2F12-13-spatial_DB.pdf): extended spatial DB material and examples.


## Studentská Kostra

### Studentská kostra: old-10

### 36. Prostorové DB (problematika mapování prostoru, ukládání, indexace; využití).

Prostorové databáze se využívají pro ukládání prostorových dat. Rozlišujeme klasická prostorová data
(typicky 2D nebo 3D) a virtuální prostorová data (výrazně vyšší počet dimenzí).

### Příklady klasických prostorových dat

- mapové informace, např. ulice, města, silnice, lesy
- struktura chemických sloučenin v prostoru
- struktura vesmíru, galaxií, … Naopak u virtuálních prostorových dat typicky pracujeme s nějakými
  vektory charakteristik (např. textu, obrazu, zvuku) nebo vektory nějakých numerických atributů
  (např. parametry nějakého produktu – notebook má cenu, RAM, velikost, váhu, úhlopříčku displeje,
  …). Kromě samotného ukládání (a případného indexování) dat chceme typicky také vykonávat určité
  dotazy nad daty a zkoumat závislosti. Rozdíl mezi prostorovou databází a např. klasickou relační
  (kde bychom si jistě mohli vytvořit sloupec X a Y a považovat tyto sloupce za souřadnice) je, že
  prostorová databáze má pro ukládání prostorových dat speciální datové typy a umožňuje nad nimi
  jednoduché dotazování (to probíhá na úrovní databázového systému, nikoliv na aplikační úrovni).

### Základní datové typy, které chceme v databázích ukládat

- body (reprezentují města, planety, slunce, atomy, …) – nejméně 2D
- (lomené) úsečky – popsány nejméně dvěma body, proměnlivá délka v případě lomené úsečky
- polygony = uzavřená lomená úsečka – nejméně 3 body
- plochy ve 2D nebo objemy ve 3D – proměnlivý počet bodů

### Problematika mapování

V reálném světě pro reprezentaci souřadnic využíváme reálná čísla. Při ukládání do počítače tedy
nastává problém s převodem spojitého prostoru na diskrétní – dochází k zaokrouhlování a
nepřesnostem. Výsledek některých operací tedy nemusí být možné přesně zapsat do naší diskrétní
reprezentace, což může změnit výsledek některých operací. Např na následujícím obrázku máme úsečky
A, B přesně zaznamenány v naší diskrétní reprezentaci (značena tečkami), ovšem průsečík těchto
úseček leží mimo diskrétní prostor – musí dojít k zaokrouhlení.

### Potom však průsečík neleží přesně ani na jedné z úseček

### Jsou dva způsoby, jak tento problém řešit

- povolit modelování prostoru pouze z určitých tvarů. Problémem tohoto řešení je, že složitější
  útvary by bylo nutné manuálně převést do jednodušší reprezentace
- definovat podmínky, které musí být splněny, aby prvek mohl být uložen do databáze přesně Pro
  efektivní řešení tohoto problému je základem mít diskrétní prostor navržený dostatečně jemně – pak
  můžeme předpokládat, že i když nastane nějaká chyba/nepřesnost takového charakteru, bude
  dostatečně zanedbatelná/pod naši rozlišovací schopnost.

Základem mapování reality do prostorové databáze je R-cyklus, který slouží k uložení hranice nějaké
oblasti. R-cyklus je polygon uložený v diskrétním prostoru. Polygon je sekvence úseček 𝑠! , 𝑠" , …,
𝑠# taková, že koncový bod úsečky (segmentu) 𝑠$ je roven počátečnímu bodu úsečky 𝑠($&!) )*+ # a
zároveň se žádné dva segmenty nekříží. Rozlišujeme několik možných vzájemných vztahů R-cyklů:

Dále pak definujeme R-plochu, která slouží k uchování ploch (umožňuje “vykousnout” kousek R-cyklu).
R-plocha f je dvojice (c, H), kde c je R-cyklus (vnější ohraničení) a H je množina R- cyklů a platí:
- každý R-cyklus z H je hranově vnořený do c
- každá dvojice R-cyklů z H je hranově disjunktní
- není možné vytvořit jiný cyklus ze segmentů popisující plochu f Opět můžeme definovat vzájemný
  vztah R-ploch, konkrétně vzájemné vnoření dvou R-ploch.

### Operace nad prostorovými daty

### Je mnoho operací, které můžeme chtít vykonávat nad prostorovými daty, např.

- výpočet charakteristik objektů, např. délka, plocha, objem, obvod, průměr – možné vypočítat už při
  ukládání
- výpočet těžiště/středu – možné vypočítat už při ukládání
- metriky, např. vzdálenost nebo průměr pro množinu prvků, sousedství – nelze spočítat předem
- vzájemné vztahy – rovnost, vnoření, hledání průsečíku
- tvorba nových objektů – průnik, rozdíl, konvexní obálka

### Ukládání dat

Narozdíl od relační databází, kdy řádek má typicky pevnou velikost (a je tedy možné řádky jednoduše
naskládat do paměti jeden za druhý) je ukládání dat v prostorových databázích složitější. Body je
jednoduché uložit (fixní velikost), stejně tak obdelníky nebo úsečky (uložíme podobně jako v relační
DB). Problém nastává u lomených úseček, polygonů, ploch, regionů, R- ploch a podobně – jsou velké a
mají proměnlivou velikost.

Data fixní velikosti tedy ukládáme klasicky, jak bylo popsáno výše. Pro data proměnlivé velikosti
(polygony, plochy, …) však uložíme pouze nějaké malé množství dat (která třeba mohou být

využita pro indexaci) a zbytek (např. jednotlivé vrcholy) jsou uloženy někde jinde a jsou dostupná
přes ukazatel umístěný v hlavní části. Typicky se ukládá nějaká aproximace, např. ohraničující
obdelník (minimal bounding box), společně s dalšími zajímavými informacemi – např. délka, plocha
apod. Při operacích nad prostorovými daty se nejprve využije rychlý, jednoduchý výpočet nad
aproximací, ve kterém mohou být užitečná i předpočítaná data. Až následně probíhá zpřesnění na
základě výpočetní geometrie nad původními přesnými daty.

### Základy indexování

Indexaci v databázi provádíme, abychom urychlili operace, které chceme provádět. V případě
prostorových databází se může jednat o hledání nejbližších sousedů, výpočet průniku, výpočet
vzájemné pozice apod.

1D data je jednoduché indexovat, protože je možné je přímo mapovat na celá čísla, se kterými se v
počítači dobře pracuje, tzn. je možné např. hashovat nebo využít B+ strom. Nad 1D daty je možné
jednoduše definovat vztah předek/následník a sousednost.

Už ve 2D toto však přestává fungovat – mohli bychom teoreticky indexovat jen podle jedné osy, ovšem
to nebude fungovat dobře, protože se tímto způsobem zobrazí jako sousedé i prvky, které mohou být v
reálu daleko od sebe (jejich pozice je rozdílná v druhé ose). Pro indexování v prostoru se využívají
stromy nebo hashovací algoritmy (algoritmy detailně v otázce 37).

Základním přístupem indexování v prostoru je prostor rozdělit na menší díly fixní kapacity. Na
základě takové reprezentace je možné i mnohem rychleji vypočítat sousedy – stačí se pro zadaný bod
podívat do současného regionu a do sousedních regionů:

Pokud v textu najdete chybu, nebudete něčemu rozumět nebo budete mít dojem, že by bylo vhodné něco
doplnit, kontaktujte na discordu uživatele Fifinas.

### Studentská kostra: old-11

### 37. Indexace (nejen) v prostorových DB (kD-Tree a Grid File vč. jejich variant a R-Tree).

Jak bylo naznačeno v otázce 36, indexace slouží k zefektivnění dotazování nad databázemi, v případě
prostorových databází nás typicky zajímají sousedé různých bodů, případně vzájemné vztahy více
prostorových objektů (překryv apod.).

### Indexace bodů

Základní myšlenkou indexace bodů v prostoru je dekompozice prostoru na menší úseky, dokud počet bodů
v každém podprostoru neklesne pod určitou mez, kterou již považujeme za přijatelnou k efektivnímu
průchodu při hledání např. sousedních bodů aj.

kD-Tree Algoritmus spočívá v dělení prostoru hyperplochami (v 2D jsou to úsečky rovnoběžné s osami),
přičemž každá hyperplocha musí obsahovat alespoň 1 bod.

### Algoritmus pracuje následovně

1. Nastav počáteční dimenzi (např. podle osy X)
2. Pokud je vstup prázdný, vrať prázdný strom
3. Seřaď body podle aktuální dimenze a vyber prostřední bod(y) a ulož je do stromového uzlu
4. Posuň se do další dimenze a a. Pro všechny body, které jsou menší než střední bod proveď znovu
   (2) a připoj výsledek jako levou větev b. Pro všechny body, které jsou větší než střední bod
   proveď znovu (2) a připoj výsledek jako pravou větev

5. Vrať vytvořený uzel

Můžeme vidět, že postupně se střídají dimenze, podle kterých probíhá půlení prostoru. Vzhledem k
tomu, že prostor vždy půlíme, dosáhneme vyváženého stromu, což zajistí efektivní vyhledávání O(log
n). Vyhledávání konkrétního bodu (kontrolu existence) můžeme provést následujícím algoritmem:
1. Nastav počáteční dimenzi
2. Když je strom prázdný, vrať False
3. Pokud body uložené v kořeni stromu mají stejnou současnou dimenzi jako vstupní bod, porovnej bod
   ve všech dimenzích s kořenem. Pokud se shoduje, vrať True, jinak False.
4. Pokud je v současné dimenzi hledaný bod menší než bod v kořeni, nastav další dimenzi a pokračuj
   bodem (2), ovšem zaměř se už jen na levý podstrom
5. Jinak (hledaný bod je větší než bod v kořeni) nastav další dimenzi a pokračuj bodem (2), ovšem
   zaměř se už jen na pravý podstrom Velmi podobně pak funguje i vkládání, kdy nejprve hledáme místo
   ve stromě, kam nový bod máme vložit:
1. Nastav počáteční dimenzi
2. Pokud je strom prázdný, vytvoř nový uzel a ulož v něm zadaný bod, vrať True a ten uzel
3. Pokud v současné dimenzi má vkládaný bod stejnou hodnotu jako bod v kořeni, porovnej vkládaný bod
   s kořenovými body ve všech dimenzích. Pokud se shoduje, vrať False a kořen (uzel už je vložený),
   jinak přidej vkládaný bod do kořene a vrať True kořen
4. Pokud má vkládaný uzel v současné dimenzi větší hodnotu než kořenový uzel, zvol pravý podstrom,
   jinak zvol levý podstrom. Posuň se na další dimenzi
5. Zavolej rekurzivně (2) na vybraný podstrom v nové dimenzi:
  - pokud vrátí True + strom, nahraď príslušný podstrom navráceným stromem a vrať True + kořen
  - pokud vrátí False, vrať False + kořen Odstranění uzlu ze stromu je poměrně problematická
    operace. Triviálním případem je, pokud odstraňovaný uzel je listovým, pak jej můžeme jednoduše
    odstranit. Pokud je vnitřním, musíme na zbylých bodech v daném podstromu vybudovat novou
    stromovou strukturu dle algoritmu pro tvorbu kD-stromu.

### Adaptivní kD-Tree

Tato varianta se snaží eliminovat problém nevyváženosti, který vzniká v závislosti na pořadí
vkládání dat. Problém odstraňuje tak, že data (body) jsou rozmístěna v listech napříč celým stromem,
namísto ve vnitřních uzlech stromů, jak bylo vidět u základní varianty kD-stromu. Hyperplochy
(vnitřní body) dělí prostor tak, aby počet bodů na každé straně byl stejný.

### Algoritmus pro vytvoření stromu

1. Nastav počáteční dimenzi
2. Pokud je vstup prázdný, vytvoř prázdný strom
3. Pokud vstup obsahuje jeden bod, vytvoř uzlový strom, ulož do něj bod a vrať jej jako výsledek
4. Najdi minimální a maximální hodnotu vstupních bodu v současné dimenzi
5. Pokud je minimum a maximum stejné, vytvoř uzel, ulož do něj všechny body a vrať výsledek
6. Spočítej střední hodnotu mezi minimem a maximem, ulož ji jako vnitřní uzel
7. Posuň se do další dimenze a a. GOTO (3) pro všechny uzly, jejichž hodnota v současné dimenzi je
   menší nebo rovna střední hodnotě. Připoj výsledek jako levý podstrom b. GOTO (3) pro všechny
   uzly, jejichž hodnota v současné dimenzi je větší než střední hodnota. Připoj výsledek jako pravý
   podstrom
8. Vrať vytvořený stromový uzel
