# Selected Student SZZ Source: Porozumění datům a jejich příprava pro data mining

- Current topic mapping: 13: Porozumění datům a jejich příprava pro data mining
- Primary agent: szz-upa-data-systems
- Selected source: `context/shared/incoming/student-sources/avs_sui_upa_flp_msp_prl_tin-1.pdf`, PDF section(s) 34
- Replaced source: old student HTML split file `old-08--upa-ziskavani-znalosti-z-dat-pojem-znalost-typicke-zdroje-dat-zakladni-ulohy-zis.md` from `SZZ – NISY.html`
- Selection result: PDF kept because it is more detailed for this mapped SZZ context (807 words vs 746 words in the previous split).
- Scope note: this PDF comes from a different specialization, so use it as general/student context and prefer local course materials for specialization-specific wording.

## Selected Text

### 34. Získávání znalostí z dat (pojem znalost; typické zdroje dat; základní úlohy získávání znalostí; analytické projekty a proces získávání znalostí z dat).

V 21. století došlo k ohromnému nárůstu dostupných dat. S větším množstvím dat také vzrostla jejich
role, přechází se k rozhodování řízenému daty. Zpracováním dat se typicky zabývají obory získávání
znalostí z dat/data mining/data science (přesné rozlišení mezi těmito termíny neexistuje) a business
intelligence (podpora rozhodování na základě minulých a přítomných dat). Zavádíme zde pojem znalost,
což je zajímavá informace, která je:
- netriviální (nejde ji získat dotazem přímo z dat)
- skrytá (není na první pohled přímo vidět)
- dříve neznámá
- potenciálně užitečná (např. pro rozhodování)

### Zdroje a typy dat

Data můžeme klasifikovat na základě několika kritérií. Prvním z nich je jejich strukturovanost:
- plně strukturovaná – relační databáze, CSV, …
- částečně strukturovaná – typicky textová data, ve kterých se vyskytují nějaké vzory, je možné
  provést syntaktickou analýzu (parsing) – XML, HTML, JSON, bibtex
- kvazi strukturovaná – typicky textová data s nepravidelnými formáty, mohou obsahovat nějaké
  nekonzistence. Například záznam průchodu webovými stránkami (clickstream)
- nestrukturovaná – nemají žádnou strukturu, např. čistě textová data, PDF dokumenty, binární data
  (obrázky, videa)

### Dále můžeme klasifikovat uložiště dat na

- tradiční – např. relační databáze, datové sklady (vícedimenzionální kostka), soubory
  strukturovaných dat (CSV)
- pokročilá – nerelační a NoSQL databáze, soubory nestrukturovaný dat

### Za typické zdroje dat můžeme považovat

- web a sociální sítě
- proudy dat – vyznačují se svou potenciální nekonečností, data tedy mohou být dostupná jen dočasně
  (např. data ze senzorů) V souvislosti s množstvím dat se také zavádí pojem velmi rozsáhlá data
  (big data), která se vyznačují následujícími charakteristikami:
- objem (Volume) – dat je hodně
- rychlost vzniku (Velocity) – data vznikají rychle

- rozličnost (Variety) – různé zdroje dat, data jsou v různých formátech atd.
- věrohodnost (Veracity) – nejistá konzistence

### Základní typy úloh z oblasti získávání znalostí

### Prediktivní analýza

### Aneb učení s učitelem (supervised learning). Rozlišujeme dva druhy

- klasifikace – predikce třídy daného objektu
- regrese – odhad hodnoty nějaké neznámé vlastnosti objektu Výsledkem je model, který umí predikovat
  třídy nebo neznámé hodnoty. Příkladem je klasifikace zákazníků banky z hlediska schopnosti splácet
  úvěr nebo predikce hodnoty akcie na základě předchozího vývoje.

Pro prediktivní analýzu se využívají metody jako: rozhodovací strom (ID3), Bayesovská klasifikace,
neuronové sítě, regresní funkce, k-nejbližších sousedů

### Porovnávání podle podobnosti

Cílem je pro zadaný objekt najít další objekty, které mu jsou v určitých aspektech podobné.
Například v rámci e-shopu hledáme uživatele, kteří nakoupili podobné zboží, za účelem doporučování
dalších produktů. Využívá se k tomu například k-nejbližších sousedů

### Shlukování

Aneb učení bez učitele (unsupervised learning). Hledáme skupiny podobných objektů, které náleží
předem neznámé třídě. Výsledkem je kolekce shluků, v rámci každého shluku je co největší podobnost
mezi objekty. Využívané metody: k-means, DBSCAN, hierarchické shlukování

### Analýza odlehlých objektů

Odlehlá hodnota (outlier) je datový objekt, který se vymyká z hlediska podobnosti nebo chování
ostatním. V rámci této úlohy chceme odlehlé objekty najít, výsledkem je tedy seznam takových
objektů, případně pro každý objekt signál, jak moc je daný objekt odlehlý. Využívá se například k
detekci podvodů, případně předzpracování dat (odlehlá hodnota by mohla vychýlit statistické
zpracování). Využívají se metody LOF, Isolation forest, DBSCAN.

### Seskupování podle současnosti výskytu

Hledáme objekty, které se často vyskytují někde společně. Výsledkem je seznam množin objektů, které
se dostatečně často vyskytují společně, tzv. frekventované množiny (např. nalezení položek nákupu,
které zákaznící často nakupují společně). Z frekventovaných vzorů lze odvodit asociační pravidla ve
tvaru A => B, interpretujeme jako> když se vyskytne A, pak se často vyskytne i B. Využívá se např.
algoritmus Apriori.

### Hledání sekvenčních vzorů

Podobné jako frekventované množiny, ale aplikované na posloupnosti – jaké podsekvence se často
vyskytují v nějaké množině sekvencí? Výsledkem je seznam podsekvencí, co se často vyskytují. Např.
hledáme posloupnosti nákupu – zákazník typicky koupí A, pak B a nakonec C.

### Využívají se metody GSP (vlastnost Apriori), SPADE/SPAM, LAPIN

### Profilování/charakterizace

Hledáme vlastnosti určité skupiny objektů, které je charakterizují. Výsledkem je profil objektů dané
třídy. Např. chceme zjistit, kteří zákaznící utrácejí v obchodě více než 10000 ročně – výsledkem
může být profil 30-40 let, zaměstnaný, příjem nad 40000 měsíčně. Variantou této úlohy je
diskriminace – hledání vlastností, ve kterých se objekty dvou tříd nejvíce liší

### Analytické projekty

Vstupem analytického projektu je business problém rozhodování se na základě dat (data-driven
decision making) nebo hypotéza k ověření + data. Výstupem potom je nějaká užitečná znalost, modely,
vzory v datech. Životní cyklus analytického projektu popisuje model CRISP-DM:

### Skládá se ze 6 fází

- pochopení kontextu – pochopení problematiky, určení cílů projektu, kritérií úspěšnosti, zhodnocení
  dostupných dat
- pochopení dat – rozpracování informace k dostupným datům, případně sběr dat. Získání
  charakteristik dat (explorační analýza)
- příprava dat – výběr, čištění, integrace více datových zdrojů, úpravy datové sady
- modelování – výběr modelovací techniky, příprava hodnocení kvality modelu, vytvoření modelu,
  ohodnocení modelu
- zhodnocení – interpretace a zhodnocení výsledků z hlediska cílů projektu
- použití – plán využití získáných znalostí v reálném světě

Pokud v textu najdete chybu, nebudete něčemu rozumět nebo budete mít dojem, že by bylo vhodné něco
doplnit, kontaktujte na discordu uživatele Fifinas.
