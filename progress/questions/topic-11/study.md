# Topic 11 Study Guide

- Otázka: Postrelační a rozšířené relační databáze
- Primary agent: SZZ UPA Data Systems
- Primary courses: UPA
- Support courses: žádné
- Generated from: studentské materiály + lokální mapy zdrojů v `context/`

## Zdrojové Odkazy

- Aktivní studentský soubor: [old-06--upa-postrelacni-a-rozsirene-relacni-databaze-objektovy-a-objektove-relacni-datab.md](/#/topic/11?file=context%2Fupa-data-systems%2Fincoming%2Fstudent-materials%2Fold-06--upa-postrelacni-a-rozsirene-relacni-databaze-objektovy-a-objektove-relacni-datab.md)
- Původní studentský zdroj: [context/shared/incoming/student-sources/avs_sui_upa_flp_msp_prl_tin-1.pdf](/#/topic/11?file=context%2Fshared%2Fincoming%2Fstudent-sources%2Favs_sui_upa_flp_msp_prl_tin-1.pdf)
- Globální výběr studentských zdrojů: [student-source-selection.md](/#/topic/11?file=context%2Fshared%2Fincoming%2Fstudent-source-selection.md)
- Manifest studentských materiálů: [student-materials manifest](/#/topic/11?file=context%2Fshared%2Fincoming%2Fstudent-materials%2Fmanifest.md)

## Doplnění Z Lokálních Materiálů

- exact: Old post-relational/ORDB/XML/JSON question maps to current topic 11.

### Lokální README Mapy

- Source map: [context/upa-data-systems/incoming/slides/README.md](/#/topic/11?file=context%2Fupa-data-systems%2Fincoming%2Fslides%2FREADME.md)

## Topic 11: Post-Relational and Extended Relational Databases

- [01_UPA-objects-in-databases_print.pdf](/#/topic/11?file=context%2Fupa-data-systems%2Fincoming%2Fslides%2F01_UPA-objects-in-databases_print.pdf): objects in databases, object/object-relational concepts.
- [09_UPA-xml-json-in-databases_print.pdf](/#/topic/11?file=context%2Fupa-data-systems%2Fincoming%2Fslides%2F09_UPA-xml-json-in-databases_print.pdf): XML and JSON support in databases; useful as extended relational/document support.
- [11_SAP_HANA.pdf](/#/topic/11?file=context%2Fupa-data-systems%2Fincoming%2Fslides%2F11_SAP_HANA.pdf): in-memory column-based databases; use as implementation/example context.


## Studentská Kostra

### Studentská kostra: old-6

### 32. Postrelační a rozšířené relační databáze (objektový a objektově relační databázový model - struktura a operace; podpora práce s XML a JSON dokumenty v databázích).

Na počátku vývoje databází se nejúspěšnějším modelem stal relační model. Jeho výhodou jsou
matematické formální základy, jednoduché modelování, vysoká míra standardizace a datový model, který
jde dobře uplatnit na mnoho běžných problémů. Postupně však vznikala další paradigmata, např.
objektově orientované programování, která si vyžádala rozšíření/úpravu základního relačního modelu o
další funkcionalitu.

Zopakujme krátce základní rysy relačního modelu. Datovým modelem jsou tabulky (relace) s atomickými
datovými typy. Tabulky mají primární klíče, které slouží k jednoznačné identifikaci jednotlivých
řádků. Jednotlivé záznamy v tabulkách mohou být propojeny prostřednictvím cizích klíčů. Vztahy M:N
jsou modelovány prostřednictvím vazebních tabulek. Výpočetní model je založen na hodnotách ve
sloupcích tabulky, v případě vyhledávání více záznamů je využíván tzv. kurzor na řádky, pomocí
kterého je možné tabulkami procházet. Relační datový model je standardizován jazykem SQL.

### Objekty v databázích

Stejně jako data mohou být ukládána v relačních databázích, mohou být také ukládána v objektech.
Datový model se poměrně zásadně liší – máme třídy popisující atributy a operace a každý objekt má
své unikátní OID (objektové ID). Atributy nemusí být pouze atomické, skalární, ale může se jednat o
složitější datové struktury. Vztahy objektů se reprezentují s pomocí OID (podobný princip jako cizí
klíče), ovšem vztahy M:N je možné modelovat přímo (objekt má v sobě seznam/pole dalších objektů).
Při výpočtech pak je možné na základě OID navigovat přes propojené objekty. Byly pokusy tento model
standardizovat v jazycích ODL (object data language) a OQL (object query language), ovšem to se
neuchytilo, protože tento přístup nedává příliš smysl – objekty/třídy jsou definovány přímo v
programu/programovacím jazyce a je s nimi také přímo manipulováno.

Jsou v zásadě 3 možnosti, jak s objekty nakládat, co se týče perzistence dat:
- nativní objektové databáze
- využití mapování do jiného typu databáze, např. relační (object-relational mapping apod.)
- přímá podpora pro objekty v relačních databázích (tzv. objektově-relační model)

### Objektově-relační model

Podpora pro objekty v relačních databázích byla zavedena v SQL-1999 (implementováno ve většině
dnešních databází – Oracle, Postgres, …). Tato verze umožnila zadefinovat uživatelsky definované
datové typy (abstraktní datový typ), které fungují podobně jako třídy v klasickém OOP, tzn. mají
atributy, metody, a je možné dědit. ADT může být použit jako typ sloupce tabulky, nebo jako typ celé
tabulky. V prvním případě vznikne vnořená struktura, která nemá unikátní OID. Ve druhém případě jsou
řádky tabulky objekty, které mají unikátní OID. Navigace a výpočet v modelu pak může kombinovat jak
cizí/primární klíče, tak navigaci přes OID.

K vytvoření typu se využívá příkaz CREATE TYPE, pro dědičnost se využívá klauzule UNDER.

### Vztahy přes OID jsou pak realizovány pomocí klíčového slova REF

### Ukládání aplikačních objektů do databází

V OOP paradigmatu se aplikace skládá z objektů. Každý objekt má nějaký stav (hodnotu atributů) a
chování (metody). Objekty jsou typicky instancí nějaké třídy. Pokud dva objekty mají stejný vnitřní
stav, říkáme, že jsou si rovny, ale nejsou si identické (aby byly identické, musely by mít shodné
OID). Rozlišujeme objekty:
1. tranzientní (uložené v paměti (paměti aplikace), typicky spravované garbage collectorem)
2. permanentní – i pokud už nejsou na ně odkazy, jsou ponechány a garbage collector je nesmaže. Tyto
   objekty chceme zachovat v nějakém trvalém uložišti pro zajištění perzistence.

### Na perzistentní uložiště objektů máme tzv. CCSP požadavky

- Continuity – dvě instance stejného objektu načteného z úložiště musí být identické
- Cohesion – skupina propojených objektů (přes atributy) musí být společně uložena
- Spatio-temporal priority – dva objekty reprezentující stejnou reálnou entitu (na stejném místě a
  ve stejném čase) musí být identické

### Máme dva přístupy k perzistenci objektů

1. Nativní objektová databáze (např. ObjectBox)
  - nutnost ji integrovat do aplikačního kódu
  - jednoduchá na použití, ovšem není to znovupoužitelný přístup (DB nejde použít na nic jiného než
    objekty)
2. Mapování objektů na neobjekty
  - Object-relational mapping (ORM) – mapování objektů na relační tabulky, velmi populární
  - Object-document mapping (ODM) – mapování objektů do NoSQL dokumentů v dokumentových databázích
    (např. MongoDB). Tyto databáze jsou založeny na vzoru klíč-hodnota, OID se tedy stává klíčem a
    atributy hodnotou.

XML Kromě požadavků na integraci OO do relačních databází vznikl v průběhu let také požadavek na
ukládání a efektivní manipulaci dokumentů v běžně využívaných formátech. Základním příkladem
takového formátu je XML. XML dokument se skládá z:
1. deklarace – verze, kódování apod,.
2. elementů – obsah mezi tagy
3. tagů – markup konstrukty začínající < a končící > udávající strukturu dokumentu
4. atributů – jméno-hodnota dvojice v rámci tagů Níže můžeme vidět příklad XML dokumentu. Na začátku
   je deklarace, tag qanda má atribut seq=”1”, obsahem je pak například “William Jefferson Clinton”.

Korektní XML dokument musí být tzv. well-formed (syntakticky správný) a zároveň validní (sémanticky
správný obsah). Pro ověřování sémantické správnosti se zavádí tzv. XML schema, které umožňuje
limitovat obsah a tvar XML dokumentu, tj. určit, které dokumenty jsou validní. XML schéma se typicky
popisuje externím XML dokumentem. Máme několik typů XML schema, např. Document Type Definition (DTD)
nebo W3C XML Schema (schéma je definováno v tzv. XSD dokumentech). Níže můžeme vidět příklad XSD
dokumentu, který říká, že na nejvyšší úrovni je tag breakfastMenu, ve kterém je vnořena sekvence
food tagů, kdy každý se skládá z jména, ceny, popisu a kalorií, přičemž tento obsah musí být
korektního typu, aby byl XML dokument validní.

Rozlišujeme datově zaměřené a dokumentově zaměřené XML dokumenty. První zmíněné mají pravidelnou
strukturu a jsou vhodné pro ukládání. Ty druhé jsou vhodné spíše pro čtení lidmi, vizualizaci
výstupu (např. HTML).

Pro získávání informací z XML je možné využít dva standardy – XPath a XML Query.

### XPath umožňuje procházet obsahem podle zadané cesty od kořenového uzlu

XML Query je funkcionální programovací jazyk pro dotazování a transformaci XML dokumentů:

### XML v databázích

Moderní databáze typicky umožňují přímo ukládat XML a dotazovat se nad ním. Existují však také
nativní XML databáze, které poskytují velmi rychlé operace nad dokumenty. Jsou různé způsoby, jak je
podpora pro XML implementována, např:

1. Wrapper na straně databáze, který při SQL příkazu zpracuje fyzicky uložený XML dokument
2. Middleware
3. Navázání XML dokumentů na objekty

### V relačních databázích se využívají 3 přístupy

1. XML data uložena jako CLOB/BLOB (čistá binární/textová data)
  - neposkytuje jednoduchý způsob úprav nebo dotazování
2. XML data jsou naparsována a uložena do relační tabulky
  - jednoduché dotazování a úpravy
  - ztrácíme ovšem původní XML dokument
3. XML data jsou uložena ve specializovaném SQL XML datovém typu
  - opět praktické dotazování a úpravy Specializovaný XML datový typ byl zaveden v SQL 2003.
    Umožňuje dotazování nad XML dokumenty s pomocí jazyka XMLQuery i XPath:

JSON JSON je jazykově nezávislý datový formát pro přenos dat vycházející z Javascriptu (každý JSON
soubor je zároveň i validní Javascript soubor). Pro vyjádření stejného obsahu je typicky stručnější
než XML, je více lidsky přívětivý. Na druhou stranu nemá např. příliš rozšířenou standardizovanou
validaci podle schématu. SQL přidalo podporu pro JSON v roce 2016. Nejedná se o specializovaný typ
jako v případě XML, ale pouze o funkce pracující nad textovými datovými typy:
- json_exists, json_value a json_query pro dotazování
- json_table pro transformaci na SQL tabulku
- json_object a json_array pro tvorbu JSON data

V NoSQL databázích je podpora pro JSON značně rozšířenější, protože převod JSONu do key- value
formátu je velmi přímočará (viz např. MongoDB).

Pokud v textu najdete chybu, nebudete něčemu rozumět nebo budete mít dojem, že by bylo vhodné něco
doplnit, kontaktujte na discordu uživatele Fifinas.
