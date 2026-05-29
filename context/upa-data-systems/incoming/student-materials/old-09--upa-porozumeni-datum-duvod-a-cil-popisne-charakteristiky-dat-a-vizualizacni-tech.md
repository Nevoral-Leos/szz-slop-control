# Selected Student SZZ Source: Porozumění datům a jejich příprava pro data mining

- Current topic mapping: 13: Porozumění datům a jejich příprava pro data mining
- Primary agent: szz-upa-data-systems
- Selected source: `context/shared/incoming/student-sources/avs_sui_upa_flp_msp_prl_tin-1.pdf`, PDF section(s) 35
- Replaced source: old student HTML split file `old-09--upa-porozumeni-datum-duvod-a-cil-popisne-charakteristiky-dat-a-vizualizacni-tech.md` from `SZZ – NISY.html`
- Selection result: PDF kept because it is more detailed for this mapped SZZ context (1306 words vs 553 words in the previous split).
- Scope note: this PDF comes from a different specialization, so use it as general/student context and prefer local course materials for specialization-specific wording.

## Selected Text

### 35. Porozumění datům (důvod a cíl; popisné charakteristiky dat a vizualizační techniky; korelační analýza).

Porozumění datům je typicky druhou fází analytického projektu dle modelu CRISP-DM, nastává po
porozumění kontextu. Hlavním cílem je dozvědět se co nejvíce o dostupných datech. Předpokladem pro
začátek této fáze je, že chápeme zkoumanou problematiku, máme stanovený cíl, resp. konkrétní
datamining úlohu. Vstupem této fáze jsou datové zdroje a dokumentace k nim, výstupem pak informace o
vlastnostech dat (popisné charakteristiky, grafy) a podklady pro vytvoření datové sady, která
následně bude využita pro analýzu dat. Fáze porozumění zahrnuje:
1. Rozpracování informace k dostupným datům – jaká data máme, jejich věrohodnost
2. Popis dat – struktura, formát (pokud už není součástí dodané dokumentace)
3. Prozkoumání dat (explorační analýza) – popisné charakteristiky, grafy, korelace
4. Zhodnocení kvality dat – chybí nějaké hodnoty? jsou data zašuměná?

### Datové sady

Datová sada je kolekce dat vybraných k dolování. Datová sada se typicky skládá z datových objektů a
jednotlivé objekty jsou popsány atributy (každý atribut popisuje nějakou vlastnost/rys objektu).
Dataset tradičních dat (např. CSV, viz otázka 34 – zdroje a typy dat) má obvykle podobu tabulky
(flat file), ve které řádky obsahují jednotlivé datové objekty a sloupce pak reprezentují atributy.
Obvykle jsou datovými objekty entity reálného světa, atributy mají tedy pochopitelnou sémantiku
(např. věk osoby), nemusí to tak ale být nutně vždy (např. vektor reprezentující obrázek).

### Rozlišujeme několik typů atributů

- Kategorický – řetězec nebo celočíselná hodnota (kvalitativní)
  - Binární – nominální se dvěma stavy
    - Symetrický binární – oba stavy stejně důležité, např. pohlaví Male/Female
    - Asymetrický binární – stavy nemají stejnou důležitost, např. test

### Pozitivní/Negativní

  - Nominální – kategorie, stavy, jména věcí. Např. barva z {černá, modrá, bílá}
  - Ordinální – je definováno uspořádání nad možnými hodnotami atributu, ale rozdíl dvou sousedních
    hodnot není definován, např. vzdělání z {základní, střední všeobecné, střední odborné,
    vysokoškolské}
- Numerický/kvantitativní – celočíselný nebo reálný
  - Intervalový

    - hodnoty jsou uspořádatelné, jsme schopni určit rozdíl, ale ne podíl
    - chybí nulový bod
    - např. teplota ve stupních Celsia, datum
  - Poměrový
    - má implicitní nulový bod, jen kladné hodnoty
    - jsme schopni určit i podíl dvou hodnot
    - teplota v Kelvinech, počet dětí, počet peněz Práce s datovou sadou se řídí následujícím
      schématem – tradiční data vedou na tradiční zpracování, speciální data vyžadují speciální
      techniky:

### Charakteristiky dat

U datové sady chceme zjistit typicky rozložení hodnot atributů. K tomu slouží popisné
charakteristiky dat. Rozlišujeme několik druhů charakteristik:
- míry polohy – určují střed dat
- míry variability – určuji rozptýlenost hodnot kolem středu
- další, např. šikmost, špičatost

### Dále rozlišujeme charakteristiky podle možnosti distribuce výpočtu

- distributivní – výpočet lze zcela distribuovat, např. počet prvků
- algebraická – výsledek je algebraickou operací nad jednou nebo více distributivními mírami (např.
  průměr – počet a součet lze určit distributivně)
- holistická – nelze distributovat, je třeba udělat výpočet nad celým souborem, např. medián

### Míry polohy

Kvantil k-tý q-kvantil je hodnota 𝑞! náhodné veličiny X, pro kterou platí 𝑃(𝑋 ≤ 𝑞! ) ≥ 𝑘/𝑞 ∧ 𝑃(𝑋 ≥
𝑞! ) ≥ 1 − 𝑘/𝑞. (q-1) q-kvantilů rozděluje uspořádaný soubor na q přibližně stejně početných
intervalů. Například pro q=4 hovoříme o tzv. kvartilech, máme první, druhý a třetí kvartil. První
kvartil (𝑞" ) je hodnota, která je větší než čtvrtina hodnot a menší než tři čtvrtiny hodnot. Druhý
kvartil je ekvivalentní mediánu. Kromě kvartilů se využívají i percentily (q = 100), decily (q=10)
nebo kvintily (q=5).

### Míry variability

### Vizualizační techniky

### Grafy pro jeden atribut

Cílem těchto grafů je ukázat rozložení hodnot daného atributu. Pro kvantitativní atributy využíváme
krabicové grafy, histogramy s rozdělením do košů, graf hustoty, houslový graf nebo kvantilový graf.
Pro kategorické atributy se většina těchto grafů nehodí a vhodný je např. histogram.

### Krabicový graf (boxplot)

### Histogram a graf hustoty

### Houslový graf (violin plot)

### Kvantilový graf

### Grafy pro více atributů

Cílem vizualizace několika atributů typicky bývá porovnat rozložení hodnot nebo odhalit potenciální
vztahy mezi atributy (korelace). Některé typy grafů pro jeden atribut lze rozšířit pro vizualizaci
více atributů, typicky např. krabicový nebo houslový graf umožňuje vizualizovat zaráz jeden
kvantitativní a jeden kategorický atribut:

### Podobně je možné zobrazovat více kvalitativních hodnot v histogramu

### Q-Q graf

### Bodový graf

### Křivka lokální regrese

### Kombinovaný graf

### Využití vizualizačních rysů

Pro vizualizaci více atributů můžeme např. využít 3D graf, nebo využít barvu, různou velikost nebo
různé tvary zobrazovaného bodu pro odlišení na základě kategorického atributu, např:

### Využití soustav grafů

Graf můžeme rozčlenit na podgrafy (tzv. oddíly – facets), např. na základě hodnot kategorického
atributu:

### Matice grafů

### Systém paralelních souřadnic

### Korelační analýza

Korelační analýza slouží k vyjádření statistické závislosti dvou atributů. Tuto závislost můžeme
vyjádřit:
- Číselně
  - pro kvantitativní atributy např. Pearsonovým nebo Spearmanovým korelačním koeficientem
  - pro kategorické atributy testem dobré shody nebo Spearmanovým korelačním koeficientem pořadí
- Vizuálně – např. pomocí bodového grafu nebo matice grafů

### Test dobré shody

### Předzpracování dat

[Toto je nejspíše nad rámec otázky, ale bralo se v UPA] Dalším krokem v modelu CRISP-DM po pochopení
dat je příprava dat, jejímž cílem je připravit data pro dolovací algoritmus v co nejvyšší kvalitě.
Data by měla být:
- přesná
- konzistentní
- úplná (nechybí záznamy, nechybí jednotlivé atributy) Oproti tomu reálná data bývají mnohdy
  neúplná, zašuměná a nekonzistentní, případně jich bývá málo. V rámci přípravy dat typicky chceme
  pro vstupní data provést následující:
1. výběr dat – jaká data použijeme (chceme využít kvalitní data relevantní k dolování)
2. čištění dat – zajištění kvality dat (vyřešení chybějících hodnot, zašumění, nekonzistence)
3. integrace dat – kombinace dat z několika zdrojů
4. úprava datové sady – redukce dimenzionality, počtu záznamů, řešení nevyváženosti
5. transformace – úprava dat do podoby vhodné pro dolování, např. normalizace, diskretizace

### Čištění dat

### Chybějící hodnoty

Mohou být způsobeny různými příčinami, např. chybou zařízení, chybou zadávání, … Můžeme v zásadě
ošetřit dvěma způsoby:
- ignorováním celého datového objektu
- doplnění hodnot
  - ručně
  - automaticky – nahrazení např. střední hodnotou nebo nejpravděpodobnější hodnotou

### Zašuměná data

### Metody odstranění šumu

- plnění (binning)
  - data rozdělíme do košů stejné délky (stejně dlouhé intervaly, v jednotlivých koších může být
    různý počet položek) nebo hloubky (v každém koši přibližně stejný počet položek) a jednotlivé
    koše vyhladíme nahrazením nějakou střední hodnotou (průměrem, mediánem, …) nebo bližší hraniční
    hodnotou

- regrese
  - hodnota několika atributů je použita k predikci hodnot jiného atributu
- analýza odlehlých objektů – např. pomocí shlukování

### Úprava datové sady

### Redukce dimenzionality

S rostoucím počtem atributů (dimenzí) často roste složitost algoritmů, proto pro některé algoritmy
chceme dimenzionalitu snížit. Jsou v zásadě tři přístupy, jak snížit dimenzionalitu:
- konstrukce rysů – vytvoření nového atributu z existujících (např. celková útrata namísto útrata za
  ubytování, útrata za stravu)
- extrakce rysů – hledáme deskriptory, které nejlépe popisují zdrojová data. Typicky se jedná o
  transformaci nového prostoru atributů (kterých je méně než původních), např. metoda Principal
  Component Analysis (PCA)
- výběr rysů – hledání nejmenší podmnožiny atributů, která je užitečná s ohledem na zpracování
  (nepotřebnou informaci odstraníme)

### Řešení nevyváženosti dat

Klasifikační algoritmy často předpokládají, že třídy budou v trénovacích datech vyváženy, ovšem
reálná data takový charakter často nemají (např. negativních covid testů bude více než pozitivních).
Máme několik přístupů jak tento problém řešit:
- podvzorkovat majoritní třídu
- nadvzorkovat minoritní třídu (zduplikovat data)
- komplikovanější přístupy, např. metoda SMOTE vychází z principu, že data blízko minoritní třídy
  budou nejspíše také patřit do minoritní třídy. Snažíme se tedy syntetizovat nová data minoritní
  třídy následujícím algoritmem:

### Transformace dat

### Normalizace

Cílem normalizace je převést data do určitého rozsahu, např. min-max normalizace nejprve převede
hodnotu do rozsahu <0, 1> a poté případně přeškáluje hodnoty na nové minimum a maximum:

### Případně pokud data vychází z normálního rozložení, můžeme využít Z-score normalizaci

### Diskretizace

Některé algoritmy nepracují s numerickými atributy a fungují správně pouze s kategorickými –
potřebujeme tedy převést spojité hodnoty na diskrétní. K diskretizaci se může využívat např. binning
a přiřazení návěští jednotlivým intervalům, viz výše.

### Kódování

Některé algoritmy naopak pracují pouze s numerickými atributy a je potřeba tedy převést kategoricé
atributy. K tomu se využívá kódování, které je možno provést např. následujícimi způsoby:
- ručně – typicky pro ordinální atributy, kde je známé pořadí
- automaticky převod řetězce na číslo
- binární – převedeme řetězec na celé číslo, z něj uděláme binární kódování a pro každý bit zavedeme
  sloupec

Pokud v textu najdete chybu, nebudete něčemu rozumět nebo budete mít dojem, že by bylo vhodné něco
doplnit, kontaktujte na discordu uživatele Fifinas.
