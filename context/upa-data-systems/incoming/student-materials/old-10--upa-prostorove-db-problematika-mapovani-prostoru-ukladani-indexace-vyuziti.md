# Selected Student SZZ Source: Prostorové databáze a indexace: mapování prostoru, kD-Tree, Grid File, R-Tree

- Current topic mapping: 15: Prostorové databáze a indexace: mapování prostoru, kD-Tree, Grid File, R-Tree
- Primary agent: szz-upa-data-systems
- Selected source: `context/shared/incoming/student-sources/avs_sui_upa_flp_msp_prl_tin-1.pdf`, PDF section(s) 36
- Replaced source: old student HTML split file `old-10--upa-prostorove-db-problematika-mapovani-prostoru-ukladani-indexace-vyuziti.md` from `SZZ – NISY.html`
- Selection result: PDF kept because it is more detailed for this mapped SZZ context (916 words vs 672 words in the previous split).
- Scope note: this PDF comes from a different specialization, so use it as general/student context and prefer local course materials for specialization-specific wording.

## Selected Text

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
