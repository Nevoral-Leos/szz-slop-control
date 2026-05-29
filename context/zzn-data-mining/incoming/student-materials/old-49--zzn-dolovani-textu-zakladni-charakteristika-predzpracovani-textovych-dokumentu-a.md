# Old SZZ 49: ZZN - Dolování textu (základní charakteristika, předzpracování textových dokumentů a jejich reprezentace; vyhledávání informací).

## Import Metadata

- Source: `SZZ – NISY.html`
- Source type: old student-made Google Docs export, not official current topic wording
- Old section: 49
- Old course label: ZZN
- Mapping status: exact
- Primary/current agent context: szz-zzn-data-mining
- Current topic IDs: 46
- Related topic IDs: none
- Mapping note: Old text-mining question maps to current topic 46.

## Current Topic Mapping

- 46: Dolování textu: charakteristika, předzpracování, reprezentace a vyhledávání informací

## Related Current Topics

- None.

## Imported Student Notes

Základní charakteristika textových dat

- Vysoká dimenzionalita - textová data jsou vysoce dimenzionální, z toho plyne, že je reprezentace textového dokumentu výrazně rozsáhlejší než u klasicky strukturovaných dat.

- Řídkost rysů - rysy se v dokumentu vyskytují v malém množství.

- Semistrukturovaná data - dokumenty nemají pevnou strukturu, ale u některých lze najít známky nějaké struktury (nadpisy článků, faktury, katalogy, weby).

- Rysy textových dat:

- Znaky - velké množství, nepoužitelné (nanejvýš při detekci jazyka dokumentu)

- Slova - také velké množství, je potřeba optimalizovat (klíčová slova, stop slova)

- Termy - tzn. slova nebo slovní spojení

- Koncepty - tzn. slova, která se nemusí přímo vyskytovat v dokumentu, téma dokumentu (ontologie)

Předzpracování textových dokumentů - přidání informací o struktuře

Cílem předzpracování je přidat k nestrukturovanému dokumentu strukturovanou informaci. - Kategorizace (tagging) - přiřazení klíčových slov, množinu keywords lze tvořit manuálně - Extrakce informace - výběr relevantních informací z dokumentu, převod informací do strukturované podoby nejčastěji formou tabulky

- Stemming (viz níže) - odstranění přípon (úprava slov do základního tvaru) - Přístupy používané při zpracování přirozeného jazyka:

- Hledání synonym v textu k zadaným klíčovým slovům, dívá se do slovníku synonym

- Přiřazení nejpravděpodobnějších slovních druhů slovům v dokumentu. Vychází se z předem naučených posloupností slovních druhů ve větách.

- Odstranění dvojznačnosti slov (př. anglické slovo root má několik významů)

- Syntaktická, sémantická analýza, pragmatická analýza (co to znamená?)

Reprezentace dokumentů

Dokument může být reprezentován množinou klíčových slov (tzv. index terms), každé klíčové slovo má různou důležitost vzhledem k popisu daného dokumentu. Důležitost je reprezentována váhou. Váhami mohou být např.:

- frekvence výskytu slova v množině dokumentů (počet daného termu v dokumentu) - TF-IDF - weight = TF * IDF

- Term Frequency (TF) - váhování, které říká, že čím více se daný term vyskytuje v dokumentu tím více je relevantní

- Inverse Document Frequency (IDF) - váhování říká, že čím méně je daný term zastoupen v rámci všech dokumentů tím je více diskriminativní

Textový dokument pak může být popsán různými reprezentacemi:

- Vector Space Model - každý term reprezentuje jednu dimenzi a celý dokument je pak reprezentován vektorem. Každé pole vektoru obsahuje TF-IDF váhu daného termu. Jde o uspokojivou reprezentaci. Tj. prvky vektoru jsou váhy.

- Invertovaný index - odpovědí na dotaz nad touto reprezentací je nalezení všech dokumentů obsahujících jeden nebo více zadaných termů. Implementace je jednoduchá, nebere však v úvahu synonyma a je značně neefektivní (nároky na paměť). Využívá indexovací tabulky:

- Tabulka dokumentů - množina záznamů o dokumentech, dvojice (doc_id, seznam)

- Tabulka termů - množina záznamů o termech (term, seznam) ..seznam dokumentů

- Signaturní soubor - každý soubor je reprezentován tzv. signaturou. Signatura je bitové pole termů, které je získáno frekvenční analýzou, stemmingem a s využitím stop listu (irelevantní termy, ktere se při popisu ignorují).

- Latent semantic indexing (LSI) - Idea je nalézt reprezentaci bez použití matice termů a dokumentů, jelikož je tato matice je nespolehlivá. Hledají se skryté vztahy mezi entitami. Používá se tzv. matice konceptů a operace nad ní. Koncepty jsou množiny termů, které mají tendenci se vyskytovat ve stejných dokumentech.

Webový dokument může být reprezentován indexem PageRank či HITS.

Vyhledávání informací

Metriky vyhledávání:

přesnost - procento nalezených dokumentů, které odpovídají dotazu

úplnost - procento relevantních dokumentů, které bylo nalezeno

Booleovský model - vyhledá zda se v dokumentu vyskytují zadané termy. Předpoklad, že váhy termů jsou u dokumentu v binární formě (true/false). Termy se zadávají v podobě logických spojek se zřejmým významem (př. car and repair, plane or airplane). Čím více výskyt termů vyhovuje zadanému logickému výrazu tím má dokument větší relevanci.

Vyhledávání založené na klíčových slovech - dokument je reprezentován jako řetězec, identifikovaný množinou klíčových slov. V úvahu jsou brána i synonyma klíčových slov. Problémem je mnohoznačnost (nebo synonyma) některých slov (např. článek je o těžbě uhlí (coal mining) a jako klíčové slovo je zadáno mining pro vyhledávání dokumentů s tématikou dolování dat).

Vyhledávání založené na podobnosti - vyhledávání podobných dokumentů na základě klíčových slov a jejich vah. Odpověď je založena stupni relevantnosti podle podobných klíčových slov a jejich relativní frekvenci (relativní frekvence - každý dokument má různou délku a tak je potřeba frekvenci klíčových slov normalizovat podle délky dokumentu).

Pro usnadnění vyhledávání se využívá tzv. stemming, kdy jsou odstraňovány přípony (-ing, -ed, množné číslo, atd.) a tím je možné nalézt větší počet klíčových slov v dokumentech. Souvisejí s tím však problémy jako over-stemming (ze slov je odstraněno příliš mnoho) a under-stemming (ze slov je odstraněno příliš málo). Problém nejednoznačnosti: users -> use x user. Porterův algoritmus: odstranění přípon -ing, -ed a množného čísla, odstranění dalších běžných přípon (happiness -> happy), poslední úpravy slov (controll -> control), celkem 52 pravidel, nepoužívá slovník.

Vylepšení vyhledávání

Je možné využít několik metod vylepšení výsledků vyhledávání:

- Metoda zpětné vazby - více průchodů, výsledek je uživatelem ohodnocen podle relevantnosti a na základě tohoto hodnocení dojde k redefinici dotazu (rozšíří se o termy z kvalitně ohodnoceného dokumentu). Tohoto přístupu lze využít pro libovolný model.

- Shlukování - dva přístupy:

- Shlukování před vyhledáváním - dokumenty jsou klasifikovány do shluků. Uživatel pak vybere shluk ve kterém chce vyhledávat.

- Shlukování výsledků - může být použit pro podporu metody zpětné vazby. Např. slovo DNA je vyhledáno v lékařských a soudních dokumentech. Uživatel vybere shluk, ve kterém chce vyhledávat.

- Vyhledávání v úryvcích - je předpokládáno, že ne celý dokument je relevantní, vyhledává se pouze v úryvcích.

- N-gramy - místo termů je využito n-gramů, což jsou řetězce o velikosti n slov.
