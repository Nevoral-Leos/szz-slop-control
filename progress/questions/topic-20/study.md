# Topic 20 Study Guide

- Otázka: Prolog: změna DB/programu za běhu, prohledávání stavového prostoru a seznamy
- Primary agent: SZZ FLP Functional Logic
- Primary courses: FLP
- Support courses: SUI
- Generated from: studentské materiály + lokální mapy zdrojů v `context/`

## Zdrojové Odkazy

- Aktivní studentský soubor: [old-16--flp-prolog-zmena-db-programu-za-behu-demonstrace-na-prohledavani-stavoveho-prost.md](/#/topic/20?file=context%2Fflp-functional-logic%2Fincoming%2Fstudent-materials%2Fold-16--flp-prolog-zmena-db-programu-za-behu-demonstrace-na-prohledavani-stavoveho-prost.md)
- Původní studentský zdroj: [context/shared/incoming/student-sources/avs_sui_upa_flp_msp_prl_tin-1.pdf](/#/topic/20?file=context%2Fshared%2Fincoming%2Fstudent-sources%2Favs_sui_upa_flp_msp_prl_tin-1.pdf)
- Globální výběr studentských zdrojů: [student-source-selection.md](/#/topic/20?file=context%2Fshared%2Fincoming%2Fstudent-source-selection.md)
- Manifest studentských materiálů: [student-materials manifest](/#/topic/20?file=context%2Fshared%2Fincoming%2Fstudent-materials%2Fmanifest.md)
- Referenční soubor: [flp_all_2025.pdf](/#/topic/20?file=context%2Fflp-functional-logic%2Fincoming%2Freference%2Fflp_all_2025.pdf)

## Doplnění Z Lokálních Materiálů

- exact: Old Prolog dynamic DB/state-space/list question matches current topic 20.

### Lokální README Mapy

- Source map: [context/flp-functional-logic/incoming/slides/README.md](/#/topic/20?file=context%2Fflp-functional-logic%2Fincoming%2Fslides%2FREADME.md)

## Topic 20: Dynamic DB, State-Space Search, Lists

- [FPR-LP-ESF-1_0.pdf](/#/topic/20?file=context%2Fflp-functional-logic%2Fincoming%2Fslides%2FFPR-LP-ESF-1_0.pdf): dynamic database predicates, state-space search patterns, and list processing.
- [FPR-Logicke.pdf](/#/topic/20?file=context%2Fflp-functional-logic%2Fincoming%2Fslides%2FFPR-Logicke.pdf): logic foundations to use when explaining why Prolog execution differs from pure logical meaning.


## Studentská Kostra

### Studentská kostra: old-16

### 46. Prolog - změna DB/programu za běhu (demonstrace na prohledávání stavového prostoru, práce se seznamy).

### Práce se seznamy

### V Prologu lze použít

- prázdný seznam [ ]
- neprázdný seznam [H | T]
  - proměnná H je unifikovaná s prvním prvkem seznamu
  - proměnná T je unifikovaná se zbytkem seznamu bez prvního prvku
- v neprázdném seznamu lze vynutit minimální konkrétní počet elementů pomocí zápisu [H1, H2, H3, …,
  Hn | T]
  - seznam obsahující minimálně n elementů H1, H2, H3, …, Hn

### Definujme několik predikátů pro práci se seznamy

- nalezení prvního prvku
  - implementace
    - ℎ𝑒𝑎𝑑([𝐻| _ ], 𝐻).
  - vysvětlení
    - proměnná 𝐻 se unifikuje s prvním elementem seznamu pomocí zápisu [𝐻| _ ]
    - unifikuje se i s výstupem 𝐻
    - pokud je vstupní seznam prázdný, predikát není splněn
  - prakticky je zbytečné definovat podobný predikát, neboť pokud máme k dispozici seznam
    unifikovaný s proměnnou 𝐿𝑖𝑠𝑡, stačí pouze provést unifikaci 𝐿𝑖𝑠𝑡 = [𝐻| _ ] a první prvek si
    takto vyčíst
- nalezení posledního prvku
  - implementace 𝑙𝑎𝑠𝑡([𝑅𝑒𝑠], 𝑅𝑒𝑠) ∶ − ! . 𝑙𝑎𝑠𝑡([ _ |𝑇], 𝑅𝑒𝑠) ∶ − 𝑙𝑎𝑠𝑡(𝑇, 𝑅𝑒𝑠).
  - vysvětlení
    - pokud je v seznamu jediný prvek, je poslední
    - pokud je v seznamu více prvků, spouštíme predikát rekurzivně pro vstupní seznam bez prvního
      prvku, jehož podoba nás nezajímá
    - pokud je vstupní seznam prázdný, predikát není splněn
    - pokud bychom neuvedli operátor řezu v rámci klauzule 𝑙𝑎𝑠𝑡([𝑅𝑒𝑠], 𝑅𝑒𝑠) ∶ − !., pak po nalezení
      posledního prvku by bylo možné pokračovat

alternativní cestou pro jednoprvkový seznam skrze hlavičku 𝑙𝑎𝑠𝑡([ _ |𝑇], 𝑅𝑒𝑠), kdy unifikujeme 𝑇 =[]
a voláme predikát 𝑙𝑎𝑠𝑡([ ], 𝑅𝑒𝑠), který vždy selže
- test, zda se element nachází v seznamu
  - implementace 𝑚𝑒𝑚𝑏𝑒𝑟(𝑋, [𝑋| _ ]) ∶ − ! . 𝑚𝑒𝑚𝑏𝑒𝑟(𝑋, [ _ | 𝑇]) ∶ − 𝑚𝑒𝑚𝑏𝑒𝑟(𝑋, 𝑇).
  - vysvětlení
    - pokud je hledaný prvek první v seznamu, pak je nalezen
- pokud je hledaný prvek nalezen, pomocí operátoru řezu zrušíme všechny ostatní neprozkoumané
  výpočetní větve, protože nemá smysl pátrat po alternativách
    - jinak je predikát spuštěn rekurzivně pro seznam bez prvního prvku
- test, zda je seznam množinou
  - testujeme, zda je každý prvek seznamu unikátní
  - implementace 𝑖𝑠𝑆𝑒𝑡([ ]). 𝑖𝑠𝑆𝑒𝑡([𝐻|𝑇]) ∶ − 𝑛𝑜𝑡(𝑚𝑒𝑚𝑏𝑒𝑟(𝐻, 𝑇)), 𝑖𝑠𝑆𝑒𝑡(𝑇).
  - vysvětlení
    - 𝑖𝑠𝑆𝑒𝑡([ ]). říká, že prázdná množina je množina
    - v rámci volání 𝑖𝑠𝑆𝑒𝑡([𝐻|𝑇]) ověříme, zda se prvek 𝐻 nachází ve zbytku seznamu 𝑇
    - pokud ano, selžeme, jinak pokračujeme rekurzivním voláním predikátu pro zbytek seznamu 𝑇
    - zde není nutné použít operátor řezu, neboť hlavičky predikátů jsou vzájemně výlučné (žádný
      predikát není možné současně unifikovat s oběma z nich)
- hledání podmnožin
  - mějme predikát mySubset(Set, Res), který pro vstupní množinu Set do proměnné

### Res postupně naunifikuje veškeré její podmnožiny

  - předpokládejme, že proměnná Set nikdy neobsahuje duplicity
  - nyní nás nezajímá, že seznam je uspořádaný a množina ne
  - implementace 𝑚𝑦𝑆𝑢𝑏𝑠𝑒𝑡([ ], [ ]). 𝑚𝑦𝑆𝑢𝑏𝑠𝑒𝑡([𝐻|𝑇], [𝐻|𝑋]) ∶ − 𝑚𝑦𝑆𝑢𝑏𝑠𝑒𝑡(𝑇, 𝑋). 𝑚𝑦𝑆𝑢𝑏𝑠𝑒𝑡([𝐻|𝑇], 𝑋) ∶
    − 𝑚𝑦𝑆𝑢𝑏𝑠𝑒𝑡(𝑇, 𝑋).
  - vysvětlení
    - 𝑚𝑦𝑆𝑢𝑏𝑠𝑒𝑡([ ], [ ]). je fakt, který říká, že prázdná množina je podmnožinou prázdné množiny

    - predikát 𝑚𝑦𝑆𝑢𝑏𝑠𝑒𝑡([𝐻|𝑇], [𝐻|𝑋]) do výsledné podmnožiny dává první prvek vstupního seznamu a
      spouští se rekurzivně bez prvního prvku
    - predikát 𝑚𝑦𝑆𝑢𝑏𝑠𝑒𝑡([𝐻|𝑇], 𝑋) do výsledné podmnožiny nedává první prvek vstupního seznamu a
      spouští se rekurzivně bez prvního prvku
    - při prohledávání skrze všechny možné cesty jsou nalezené veškeré možné podmnožiny

### Změna databáze za běhu

Prolog je jeden z mála dosud živých jazyků, jež umožňují za běhu měnit vlastní program. Program v
prologu se skládá z databáze klauzulí, které se dále dělí na:
- pravidla
  - 𝐻 ∶ −𝐵! , 𝐵" , ⋯ , 𝐵# .
    - podmíněný predikát
    - skládá se z hlavičky 𝐻 a těla 𝐵! , 𝐵" , ⋯ , 𝐵#
    - hlavička je splněna, pokud je splněno tělo
- fakty
  - 𝐻.
    - platný fakt
    - skládá se pouze z hlavičky s prázdným tělem
    - prázdné tělo je triviálně splněno, tedy hlavička platí

Jednotlivé predikáty, jež jsou v rámci programu popsány pomocí klauzulí, se dle možné
modifikovatelnosti dělí na:
- statické
  - předem pevně stanoveny
  - za běhu programu se neočekávají změny jejich definic
  - za běhu programu se neočekává vytváření nových alternativ pro tyto predikáty
- dynamické
  - modifikovatelné za běhu pomocí predikátů assert, asserta, assertz, retract, retractall
  - lze vytvořit novou klauzuli, která bude pro odpovídající dynamický predikát další alternativou
    při vyhodnocování
  - lze odstranit existující klauzuli, která pro odpovídající dynamický predikát již nově
    alternativou při vyhodnocování nebude
  - lze ovlivnit, zda se nově vytvořená klauzule bude nacházet před dosud existujícími klauzulemi,
    nebo za nimi
  - predikát je dynamický, pokud tuto skutečnost deklarujeme pomocí klíčového slova dynamic
  - syntaxe
    - : − 𝑑𝑦𝑛𝑎𝑚𝑖𝑐 𝑛á𝑧𝑒𝑣/𝑎𝑟𝑖𝑡𝑎
    - je třeba uvést
- název predikátu

- aritu predikátu (očekávaný počet argumentů)
    - uvádíme na začátku programu
  - příklad
    - : −𝑑𝑦𝑛𝑎𝑚𝑖𝑐 𝑚𝑎𝑧𝑙𝑖𝑐𝑒𝑘/1
- predikát 𝑚𝑎𝑧𝑙𝑖𝑐𝑒𝑘 očekávající jeden argument je nyní dynamický
    - : −𝑑𝑦𝑛𝑎𝑚𝑖𝑐 𝑒𝑑𝑔𝑒/2
- predikát 𝑒𝑑𝑔𝑒 očekávající dva argumenty je nyní dynamický

Mějme predikát 𝑃 s aritou 𝑛, jenž je v programu deklarován jako dynamický. Potom lze použít
následující predikáty:
- asserta
  - syntaxe
    - 𝑎𝑠𝑠𝑒𝑟𝑡𝑎P𝑃(𝑎! , 𝑎" , ⋯ , 𝑎# )Q.
    - 𝑎𝑠𝑠𝑒𝑟𝑡𝑎P𝑃(𝑎! , 𝑎" , ⋯ , 𝑎# ) ∶ −(𝑏! , 𝑏" , ⋯ , 𝑏$ )Q.
  - zavolání tohoto predikátu způsobí, že se na začátek prologovského programu (databáze) vloží fakt
    𝑃(𝑎! , 𝑎" , ⋯ , 𝑎# )., případně pravidlo 𝑃(𝑎! , 𝑎" , ⋯ , 𝑎# ) ∶ − 𝑏! , 𝑏" , ⋯ , 𝑏$ .
  - od tohoto okamžiku je součástí databáze a může ovlivnit další vyhodnocování
  - pokud některá z hodnot v hlavičce byla vyjádřena pomocí volné proměnné, pak za ni lze v dotazech
    úspěšně dosadit libovolný term
  - úspěšné provedení 𝑎𝑠𝑠𝑒𝑟𝑡𝑎 je vyhodnoceno jako true
  - do programu je možné přidat klauzuli identickou s již existující klauzulí, v takovém případě
    bude při vyhodnocování prolog potenciálně postupovat dvakrát touž cestou
  - příklad
    - mějme dynamický predikát definovaný jako : −𝑑𝑦𝑛𝑎𝑚𝑖𝑐 𝑐ℎ𝑜𝑣𝑎/2.
    - mějme následující program:
- 𝑐ℎ𝑜𝑣𝑎(𝑡𝑒𝑡𝑎, 𝑘𝑜𝑡𝑒).
- 𝑐ℎ𝑜𝑣𝑎(𝑡𝑒𝑡𝑎, 𝑡𝑒𝑙𝑒).
    - proveďme nyní tuto sekvenci dotazů
- ? −𝑐ℎ𝑜𝑣𝑎(𝑡𝑒𝑡𝑎, 𝑋).
  - 𝑋 = 𝑘𝑜𝑡𝑒;
  - 𝑋 = 𝑡𝑒𝑙𝑒.
- ? −𝑎𝑠𝑠𝑒𝑟𝑡𝑎(𝑐ℎ𝑜𝑣𝑎(𝑡𝑒𝑡𝑎, 𝑠𝑒𝑙𝑒)).
  - 𝑡𝑟𝑢𝑒.
- ? −𝑐ℎ𝑜𝑣𝑎(𝑡𝑒𝑡𝑎, 𝑋).
  - 𝑋 = 𝑠𝑒𝑙𝑒;
  - 𝑋 = 𝑘𝑜𝑡𝑒;
  - 𝑋 = 𝑡𝑒𝑙𝑒.
- ? −𝑎𝑠𝑠𝑒𝑟𝑡𝑎(𝑐ℎ𝑜𝑣𝑎(𝑑𝑒𝑑𝑎, 𝑋)).
  - 𝑡𝑟𝑢𝑒.
- ? −𝑐ℎ𝑜𝑣𝑎(𝑑𝑒𝑑𝑎, 𝑑𝑖𝑡𝑒).
  - 𝑡𝑟𝑢𝑒.

- ? −𝑐ℎ𝑜𝑣𝑎(𝑑𝑒𝑑𝑎, 801).
  - 𝑡𝑟𝑢𝑒.
- ? −𝑐ℎ𝑜𝑣𝑎(𝑋, 𝑌).
  - 𝑋 = 𝑑𝑒𝑑𝑎;
  - 𝑋 = 𝑡𝑒𝑡𝑎, 𝑌 = 𝑠𝑒𝑙𝑒;
  - 𝑋 = 𝑡𝑒𝑡𝑎, 𝑌 = 𝑘𝑜𝑡𝑒;
  - 𝑋 = 𝑡𝑒𝑡𝑎, 𝑌 = 𝑡𝑒𝑙𝑒.
- assertz
  - syntaxe
    - 𝑎𝑠𝑠𝑒𝑟𝑡𝑧P𝑃(𝑎! , 𝑎" , ⋯ , 𝑎# )Q.
    - 𝑎𝑠𝑠𝑒𝑟𝑡𝑧P𝑃(𝑎! , 𝑎" , ⋯ , 𝑎# ) ∶ −(𝑏! , 𝑏" , ⋯ , 𝑏$ )Q.
  - zavolání tohoto predikátu způsobí, že se na konec prologovského programu (databáze) vloží fakt
    𝑃(𝑎! , 𝑎" , ⋯ , 𝑎# )., případně pravidlo 𝑃(𝑎! , 𝑎" , ⋯ , 𝑎# ) ∶ − 𝑏! , 𝑏" , ⋯ , 𝑏$ .
  - od tohoto okamžiku je součástí databáze a může ovlivnit další vyhodnocování
  - pokud některá z hodnot v hlavičce byla vyjádřena pomocí volné proměnné, pak za ni lze v dotazech
    úspěšně dosadit libovolný term
  - úspěšné provedení 𝑎𝑠𝑠𝑒𝑟𝑡𝑧 je vyhodnoceno jako true
  - do programu je možné přidat klauzuli identickou s již existující klauzulí, v takovém případě
    bude při vyhodnocování prolog potenciálně postupovat dvakrát touž cestou
  - příklad
    - mějme dynamický predikát definovaný jako : −𝑑𝑦𝑛𝑎𝑚𝑖𝑐 𝑐ℎ𝑜𝑣𝑎/2.
    - mějme následující program:
- 𝑐ℎ𝑜𝑣𝑎(𝑡𝑒𝑡𝑎, 𝑘𝑜𝑡𝑒).
- 𝑐ℎ𝑜𝑣𝑎(𝑡𝑒𝑡𝑎, 𝑡𝑒𝑙𝑒).
    - proveďme nyní tuto sekvenci dotazů
- ? −𝑐ℎ𝑜𝑣𝑎(𝑡𝑒𝑡𝑎, 𝑋).
  - 𝑋 = 𝑘𝑜𝑡𝑒;
  - 𝑋 = 𝑡𝑒𝑙𝑒.
- ? −𝑎𝑠𝑠𝑒𝑟𝑡𝑧(𝑐ℎ𝑜𝑣𝑎(𝑡𝑒𝑡𝑎, 𝑠𝑒𝑙𝑒)).
  - 𝑡𝑟𝑢𝑒.
- ? −𝑐ℎ𝑜𝑣𝑎(𝑡𝑒𝑡𝑎, 𝑋).
  - 𝑋 = 𝑘𝑜𝑡𝑒;
  - 𝑋 = 𝑡𝑒𝑙𝑒;
  - 𝑋 = 𝑠𝑒𝑙𝑒.
- assert
  - syntaxe
    - 𝑎𝑠𝑠𝑒𝑟𝑡P𝑃(𝑎! , 𝑎" , ⋯ , 𝑎# )Q.
    - 𝑎𝑠𝑠𝑒𝑟𝑡(𝑃(𝑎! , 𝑎" , ⋯ , 𝑎# ) ∶ − 𝑏! , 𝑏" , ⋯ , 𝑏$ ).

  - zavolání tohoto predikátu způsobí, že se do prologovského programu (databáze) vloží fakt 𝑃(𝑎! ,
    𝑎" , ⋯ , 𝑎# )., případně pravidlo 𝑃(𝑎! , 𝑎" , ⋯ , 𝑎# ) ∶ − 𝑏! , 𝑏" , ⋯ , 𝑏$ .
  - od tohoto okamžiku je součástí databáze a může ovlivnit další vyhodnocování
  - assert obecně negarantuje konkrétní místo vložení daného predikátu do databáze
    - v rámci SWI-Prolog funguje 𝑎𝑠𝑠𝑒𝑟𝑡 stejně jako 𝑎𝑠𝑠𝑒𝑟𝑡𝑧
    - ISO standard Prologu toto všem negarantuje
- retract
  - syntaxe
    - 𝑟𝑒𝑡𝑟𝑎𝑐𝑡P𝑃(𝑎! , 𝑎" , ⋯ , 𝑎# )Q.
    - 𝑟𝑒𝑡𝑟𝑎𝑐𝑡(𝑃(𝑎! , 𝑎" , ⋯ , 𝑎# ) ∶ − 𝑏! , 𝑏" , ⋯ , 𝑏$ ).
  - zavolání tohoto predikátu způsobí, že se z prologovského programu (databáze) odstraní první
    výskyt faktu 𝑃(𝑎! , 𝑎" , ⋯ , 𝑎# ), případně pravidla 𝑃(𝑎! , 𝑎" , ⋯ , 𝑎# ) ∶ − 𝑏! , 𝑏" , ⋯ , 𝑏$ ,
    pokud se v programu vyskytuje
  - pokud se daná klauzule v programu nenachází, vrací predikát false.
  - pokud se daná klauzule v programu nachází a při unifikaci cíle s odstraňovanou položkou v
    programu nedochází k substituci za žádnou proměnnou, vrací predikát true.
  - jinak vrací informaci o unifikovaných proměnných
  - pokud se cíl uvedený v predikátu 𝑟𝑒𝑡𝑟𝑎𝑐𝑡 unifikuje s vyšším množstvím klauzulí v programu,
    postupně v rámci zpětného prohledávání může shora dolů odstranit všechny tyto výskyty
  - příklad
    - mějme dynamický predikát definovaný jako : −𝑑𝑦𝑛𝑎𝑚𝑖𝑐 𝑐ℎ𝑜𝑣𝑎/2.
    - mějme následující program:
- 𝑐ℎ𝑜𝑣𝑎(𝑡𝑒𝑡𝑎, 𝑘𝑜𝑡𝑒).
- 𝑐ℎ𝑜𝑣𝑎(𝑡𝑒𝑡𝑎, 𝑡𝑒𝑙𝑒).
- 𝑐ℎ𝑜𝑣𝑎(𝑑𝑒𝑑𝑎, 𝑘𝑜𝑡𝑒).
- 𝑐ℎ𝑜𝑣𝑎(𝑑𝑒𝑑𝑎, 𝑠𝑒𝑙𝑒).
- 𝑐ℎ𝑜𝑣𝑎(𝑡𝑒𝑡𝑎, 𝑗𝑒ℎ𝑛𝑒).
- 𝑐ℎ𝑜𝑣𝑎(𝑡𝑒𝑡𝑎, 𝑗𝑒ℎ𝑛𝑒).
    - proveďme nyní tuto sekvenci dotazů
- ? −𝑐ℎ𝑜𝑣𝑎(𝑑𝑒𝑑𝑎, 𝑋).
  - 𝑋 = 𝑘𝑜𝑡𝑒;
  - 𝑋 = 𝑠𝑒𝑙𝑒.
- ? −𝑟𝑒𝑡𝑟𝑎𝑐𝑡(𝑐ℎ𝑜𝑣𝑎(𝑑𝑒𝑑𝑎, 𝑡𝑒𝑙𝑒)).
  - 𝑓𝑎𝑙𝑠𝑒.
- ? −𝑐ℎ𝑜𝑣𝑎(𝑑𝑒𝑑𝑎, 𝑋).
  - 𝑋 = 𝑘𝑜𝑡𝑒;
  - 𝑋 = 𝑠𝑒𝑙𝑒.
- ? −𝑟𝑒𝑡𝑟𝑎𝑐𝑡(𝑐ℎ𝑜𝑣𝑎(𝑑𝑒𝑑𝑎, 𝑠𝑒𝑙𝑒)).
  - 𝑡𝑟𝑢𝑒.
- ? −𝑐ℎ𝑜𝑣𝑎(𝑑𝑒𝑑𝑎, 𝑋).
  - 𝑋 = 𝑘𝑜𝑡𝑒.
- ? −𝑟𝑒𝑡𝑟𝑎𝑐𝑡(𝑐ℎ𝑜𝑣𝑎(𝑋, 𝑘𝑜𝑡𝑒)).

  - 𝑋 = 𝑡𝑒𝑡𝑎;
  - 𝑋 = 𝑑𝑒𝑑𝑎.
- ? −𝑐ℎ𝑜𝑣𝑎(𝑋, 𝑘𝑜𝑡𝑒).
  - 𝑓𝑎𝑙𝑠𝑒.
- ? −𝑐ℎ𝑜𝑣𝑎(𝑡𝑒𝑡𝑎, 𝑗𝑒ℎ𝑛𝑒).
  - 𝑡𝑟𝑢𝑒;
  - 𝑡𝑟𝑢𝑒.
- ? −𝑟𝑒𝑡𝑟𝑎𝑐𝑡(𝑐ℎ𝑜𝑣𝑎(𝑡𝑒𝑡𝑎, 𝑗𝑒ℎ𝑛𝑒)).
  - 𝑡𝑟𝑢𝑒;
  - 𝑡𝑟𝑢𝑒.
- ? −𝑐ℎ𝑜𝑣𝑎(𝑡𝑒𝑡𝑎, 𝑗𝑒ℎ𝑛𝑒).
  - 𝑓𝑎𝑙𝑠𝑒.
- retractall
  - syntaxe
    - 𝑟𝑒𝑡𝑟𝑎𝑐𝑡𝑎𝑙𝑙P𝑃(𝑎! , 𝑎" , ⋯ , 𝑎# )Q.
  - zavolání tohoto predikátu způsobí, že se z prologovského programu (databáze) odstraní veškeré
    výskyty klauzulí, jejichž hlavičku lze unifikovat s 𝑃(𝑎! , 𝑎" , ⋯ , 𝑎# )
  - příklad
    - mějme dynamický predikát definovaný jako : −𝑑𝑦𝑛𝑎𝑚𝑖𝑐 𝑐ℎ𝑜𝑣𝑎/2.
    - mějme následující program:
- 𝑐ℎ𝑜𝑣𝑎(𝑡𝑒𝑡𝑎, 𝑘𝑜𝑡𝑒).
- 𝑐ℎ𝑜𝑣𝑎(𝑡𝑒𝑡𝑎, 𝑡𝑒𝑙𝑒).
- 𝑐ℎ𝑜𝑣𝑎(𝑑𝑒𝑑𝑎, 𝑘𝑜𝑡𝑒).
- 𝑐ℎ𝑜𝑣𝑎(𝑑𝑒𝑑𝑎, 𝑠𝑒𝑙𝑒).
- 𝑐ℎ𝑜𝑣𝑎(𝑡𝑒𝑡𝑎, 𝑗𝑒ℎ𝑛𝑒).
- 𝑐ℎ𝑜𝑣𝑎(𝑡𝑒𝑡𝑎, 𝑗𝑒ℎ𝑛𝑒).
    - proveďme nyní tuto sekvenci dotazů
- ? −𝑟𝑒𝑡𝑟𝑎𝑐𝑡𝑎𝑙𝑙(𝑐ℎ𝑜𝑣𝑎(𝑡𝑒𝑡𝑎, 𝑋)).
  - 𝑡𝑟𝑢𝑒.
- ? −𝑐ℎ𝑜𝑣𝑎(𝑋, 𝑌).
  - 𝑋 = 𝑑𝑒𝑑𝑎, 𝑌 = 𝑘𝑜𝑡𝑒;
  - 𝑋 = 𝑑𝑒𝑑𝑎, 𝑌 = 𝑠𝑒𝑙𝑒.
- ? −𝑟𝑒𝑡𝑟𝑎𝑐𝑡𝑎𝑙𝑙(𝑐ℎ𝑜𝑣𝑎(𝑋, 𝑌)).
  - 𝑡𝑟𝑢𝑒.
- ? −𝑐ℎ𝑜𝑣𝑎(𝑋, 𝑌).
  - 𝑓𝑎𝑙𝑠𝑒.

Pozn.: Použijeme-li některý z predikátů asserta, assertz, assert, retract, retractall na statický
predikát (predikát, který nebyl explicitně deklarován jako dynamický pomocí klíčového slova
dynamic), jenž byl definován ve zdrojovém kódu, dojde k běhové chybě. Pokud v konzoli

pracujeme s novými predikáty, jež se ve zdrojovém kódu neobjevily, chovají se jako dynamické i bez
předchozí deklarace.

Pozn.: Účinky predikátů asserta, assertz, assert, retract, retractall se při zpětném navracení
neanulují! Pokud se přes ně budeme vracet zpět v rámci zpětného prohledávání při hledání jiné
výpočetní větve, jejich efekt přidání prvku do databáze/odstranění prvku z databáze není zvrácen.

### Způsoby aktualizace databáze

Při změnách databáze v Prologu existují dvě základní strategie, jež popisují, v jakém okamžiku jsou
přidané/odstraněné klauzule viditelné zbytku programu. Konkrétně jde o:
- okamžitou aktualizaci pohledu
  - pokud dochází po změně databáze ke zpětnému navracení, změna je okamžitě viditelná i předchozím
    predikátům volaným před změnou databáze
  - dnes téměř nepoužívané
  - příklad
    - mějme dynamický predikát vytvořený jako : −𝑑𝑦𝑛𝑎𝑚𝑖𝑐 𝑚𝑜𝑐𝑛𝑖𝑛𝑦/1
    - proveďme nyní tuto sekvenci dotazů
- ? −𝑎𝑠𝑠𝑒𝑟𝑡𝑧(𝑚𝑜𝑐𝑛𝑖𝑛𝑦(1)).
  - 𝑡𝑟𝑢𝑒.
- ? −𝑚𝑜𝑐𝑛𝑖𝑛𝑦(𝐴).
  - 𝐴 = 1.
- ? −𝑚𝑜𝑐𝑛𝑖𝑛𝑦(𝐴), 𝐵 𝑖𝑠 𝐴 ∗ 2, 𝑎𝑠𝑠𝑒𝑟𝑡𝑧(𝑚𝑜𝑐𝑛𝑖𝑛𝑦(𝐵)).
  - 𝐴 = 1, 𝐵 = 2;
  - 𝐴 = 2, 𝐵 = 4;
  - 𝐴 = 4, 𝐵 = 8;
  - 𝐴 = 8, 𝐵 = 16;
  - program nabízí alternativy donekonečna
    - v rámci dotazů jsme do databáze vložili fakt 𝑚𝑜𝑐𝑛𝑖𝑛𝑦(1)
    - při volání cíle ? −𝑚𝑜𝑐𝑛𝑖𝑛𝑦(𝐴), 𝐵 𝑖𝑠 𝐴 ∗ 2, 𝑎𝑠𝑠𝑒𝑟𝑡𝑧(𝑚𝑜𝑐𝑛𝑖𝑛𝑦(𝐵)) tedy dojde k následujícímu
      chování
- vzhledem k existenci faktu 𝑚𝑜𝑐𝑛𝑖𝑛𝑦(1) dochází k unifikaci 𝐴 = 1
- vestavěný predikát 𝑖𝑠 vyhodnotí výraz 𝐴 ∗ 2 jako 2 a provede unifikaci 𝐵 = 2
- 𝑎𝑠𝑠𝑒𝑟𝑡𝑧(𝑚𝑜𝑐𝑛𝑖𝑛𝑦(𝐵)) do databáze vloží fakt 𝑚𝑜𝑐𝑛𝑖𝑛𝑦(2)
- při stiskutí středníku dochází ke zpětnému prohledávání
  - 𝑎𝑠𝑠𝑒𝑟𝑡𝑧(𝑚𝑜𝑐𝑛𝑖𝑛𝑦(𝐵)) je ignorováno
  - 𝐵 𝑖𝑠 𝐴 ∗ 2 je ignorováno
  - 𝑚𝑜𝑐𝑛𝑖𝑛𝑦(𝐴) nachází další alternativu a provede unifikaci

### 𝐴=2

  - vložení nové hodnoty do databáze se projevilo ihned a je možné danou hodnotu okamžitě využít při
    zpětném prohledávání
- podobným způsobem se pokračuje donekonečna, databáze je stále plněna mocninami čísla 2
- logickou aktualizaci pohledu
  - pokud dochází po změně databáze ke zpětnému navracení, změna databáze nemusí být okamžitě
    viditelná předchozím predikátům
  - při každé změně databáze dochází k inkrementaci hodnoty generace dabatáze
  - každý podcíl je označen identifikátorem generace databáze, v níž byl zahájen
  - každá klauzule v databázi je označena identifikátorem generace databáze, v níž byla vytvořena
  - pokud je klauzule odstraněna, je navíc označena identifikátorem generace databáze, v níž byla
    odstraněna
  - klauzule v databázi je z podcíle viditelná pouze tehdy, pokud je podcíl identifikován generací
    databáze, jež se nachází v intervalu < 𝑐𝑟𝑒𝑎𝑡𝑒𝑑, 𝑒𝑟𝑎𝑠𝑒𝑑 > dané klauzule
  - logická aktualizace pohledu je součástí ISO standardu Prologu, v současnosti je používaná ve
    většině implementací
  - příklad
    - mějme dynamický predikát vytvořený jako : −𝑑𝑦𝑛𝑎𝑚𝑖𝑐 𝑚𝑜𝑐𝑛𝑖𝑛𝑦/1
    - proveďme nyní tuto sekvenci dotazů
- ? −𝑎𝑠𝑠𝑒𝑟𝑡𝑧(𝑚𝑜𝑐𝑛𝑖𝑛𝑦(1)).
  - 𝑡𝑟𝑢𝑒.
- ? −𝑚𝑜𝑐𝑛𝑖𝑛𝑦(𝐴).
  - 𝐴 = 1.
- ? −𝑚𝑜𝑐𝑛𝑖𝑛𝑦(𝐴), 𝐵 𝑖𝑠 𝐴 ∗ 2, 𝑎𝑠𝑠𝑒𝑟𝑡𝑧(𝑚𝑜𝑐𝑛𝑖𝑛𝑦(𝐵)).
  - 𝐴 = 1, 𝐵 = 2;
- ? −𝑚𝑜𝑐𝑛𝑖𝑛𝑦(𝐴).
  - 𝐴 = 1;
  - 𝐴 = 2;
- ? −𝑚𝑜𝑐𝑛𝑖𝑛𝑦(𝐴), 𝐵 𝑖𝑠 𝐴 ∗ 2, 𝑎𝑠𝑠𝑒𝑟𝑡𝑧(𝑚𝑜𝑐𝑛𝑖𝑛𝑦(𝐵)).
  - 𝐴 = 1, 𝐵 = 2;
  - 𝐴 = 2, 𝐵 = 4;
- ? −𝑚𝑜𝑐𝑛𝑖𝑛𝑦(𝐴).
  - 𝐴 = 1;
  - 𝐴 = 2;
  - 𝐴 = 2;
  - 𝐴 = 4;
- v rámci dotazů jsme do databáze vložili fakt 𝑚𝑜𝑐𝑛𝑖𝑛𝑦(1)

- při volání cíle ? −𝑚𝑜𝑐𝑛𝑖𝑛𝑦(𝐴), 𝐵 𝑖𝑠 𝐴 ∗ 2, 𝑎𝑠𝑠𝑒𝑟𝑡𝑧(𝑚𝑜𝑐𝑛𝑖𝑛𝑦(𝐵)) tedy dojde k následujícímu chování
  - vzhledem k existenci faktu 𝑚𝑜𝑐𝑛𝑖𝑛𝑦(1) dochází k unifikaci

### 𝐴=1

  - vestavěný predikát 𝑖𝑠 vyhodnotí výraz 𝐴 ∗ 2 jako 2 a provede unifikaci 𝐵 = 2
  - 𝑎𝑠𝑠𝑒𝑟𝑡𝑧(𝑚𝑜𝑐𝑛𝑖𝑛𝑦(𝐵)) do databáze vloží fakt 𝑚𝑜𝑐𝑛𝑖𝑛𝑦(2)
  - při stiskutí středníku dochází ke zpětnému prohledávání
    - 𝑎𝑠𝑠𝑒𝑟𝑡𝑧(𝑚𝑜𝑐𝑛𝑖𝑛𝑦(𝐵)) je ignorováno
    - 𝐵 𝑖𝑠 𝐴 ∗ 2 je ignorováno
    - 𝑚𝑜𝑐𝑛𝑖𝑛𝑦(𝐴) nevede na žádnou unifikaci, neboť v tomto bodu výběru již neexistuje žádná
      alternativa
    - fakt 𝑚𝑜𝑐𝑛𝑖𝑛𝑦(2) byl do databáze vložen v pozdější generaci, než v níž byl volán cíl 𝑚𝑜𝑐𝑛𝑖𝑛𝑦(𝐴)
  - při dalším volání ? −𝑚𝑜𝑐𝑛𝑖𝑛𝑦(𝐴), 𝐵 𝑖𝑠 𝐴 ∗ 2, 𝑎𝑠𝑠𝑒𝑟𝑡𝑧(𝑚𝑜𝑐𝑛𝑖𝑛𝑦(𝐵)). je již fakt 𝑚𝑜𝑐𝑛𝑖𝑛𝑦(2)
    viditelný
  - do databáze je podruhé vloženo 𝑚𝑜𝑐𝑛𝑖𝑛𝑦(2) a nově i 𝑚𝑜𝑐𝑛𝑖𝑛𝑦(4)

### Demonstrace změny databáze na prohledávání stavového prostoru

### Mějme následující program v prologu

- : −𝑑𝑦𝑛𝑎𝑚𝑖𝑐 𝑒𝑑𝑔𝑒/2.
- : −𝑑𝑦𝑛𝑎𝑚𝑖𝑐 𝑢𝑠𝑒𝑑/1.
- 𝑠𝑡𝑎𝑡𝑒𝑠(1,9).
- 𝑒𝑑𝑔𝑒(1,2).
- 𝑒𝑑𝑔𝑒(1,4).
- 𝑒𝑑𝑔𝑒(2,5).
- 𝑒𝑑𝑔𝑒(3,5).
- 𝑒𝑑𝑔𝑒(4,5).
- 𝑒𝑑𝑔𝑒(4,7).
- 𝑒𝑑𝑔𝑒(4,8).
- 𝑒𝑑𝑔𝑒(5,1).
- 𝑒𝑑𝑔𝑒(6,8).
- 𝑒𝑑𝑔𝑒(6,9).
- 𝑒𝑑𝑔𝑒(7,1).
- 𝑒𝑑𝑔𝑒(8,7).
- 𝑒𝑑𝑔𝑒(9,6).

### Tento soubor faktů definuje graf, přičemž

- 𝑠𝑡𝑎𝑡𝑒𝑠(1,9) značí, že používáme stavy očíslované hodnotami od 1 do 9
- 𝑒𝑑𝑔𝑒(𝐴, 𝐵) značí, že ze stavu 𝐴 vede hrana do stavu 𝐵
- : −𝑑𝑦𝑛𝑎𝑚𝑖𝑐 𝑒𝑑𝑔𝑒/2, : −𝑑𝑦𝑛𝑎𝑚𝑖𝑐 𝑢𝑠𝑒𝑑/1 značí, že predikáty 𝑒𝑑𝑔𝑒, 𝑢𝑠𝑒𝑑 s uvedenými aritami jsou
  dynamické

Definujme nyní predikát path(Start, End, Path), který pro zadané uzly Start, End do proměnné Path
unifikuje cestu z uzlu Start do uzlu End, pokud existuje.
- 𝑝𝑎𝑡ℎ(𝑆𝑡𝑎𝑟𝑡, 𝑆𝑡𝑎𝑟𝑡, [𝑆𝑡𝑎𝑟𝑡]) ∶ − ! .
- 𝑝𝑎𝑡ℎ(𝑆𝑡𝑎𝑟𝑡, 𝐸𝑛𝑑, [𝑆𝑡𝑎𝑟𝑡|𝑅𝑒𝑠𝑡]) ∶ −
  - 𝑎𝑠𝑠𝑒𝑟𝑡𝑧(𝑢𝑠𝑒𝑑(𝑆𝑡𝑎𝑟𝑡)),
  - 𝑒𝑑𝑔𝑒(𝑆𝑡𝑎𝑟𝑡, 𝑁𝑒𝑥𝑡),
  - 𝑛𝑜𝑡(𝑢𝑠𝑒𝑑(𝑁𝑒𝑥𝑡)),
  - 𝑝𝑎𝑡ℎ(𝑁𝑒𝑥𝑡, 𝐸𝑛𝑑, 𝑅𝑒𝑠𝑡).
- 𝑝𝑎𝑡ℎ(𝑆𝑡𝑎𝑟𝑡, _, _) ∶ −
  - 𝑢𝑠𝑒𝑑(𝑆𝑡𝑎𝑟𝑡),
  - 𝑟𝑒𝑡𝑟𝑎𝑐𝑡(𝑢𝑠𝑒𝑑(𝑆𝑡𝑎𝑟𝑡)),
  - 𝑓𝑎𝑖𝑙.

### Vysvětlení

- pokud se počáteční uzel 𝑆𝑡𝑎𝑟𝑡 shoduje s cílovým uzlem, končíme a vracíme cestu [𝑆𝑡𝑎𝑟𝑡]
- jinak hledáme delší cestu
- do databáze si pomocí 𝑎𝑠𝑠𝑒𝑟𝑡𝑧(𝑢𝑠𝑒𝑑(𝑆𝑡𝑎𝑟𝑡)) poznamenáme, že uzel 𝑆𝑡𝑎𝑟𝑡 byl již navštíven, tedy
  nechceme přes něj vést zbytek cesty, neboť cesta nemůže obsahovat cyklus
- pomocí volání 𝑒𝑑𝑔𝑒(𝑆𝑡𝑎𝑟𝑡, 𝑁𝑒𝑥𝑡) do proměnné 𝑁𝑒𝑥𝑡 naunifikujeme takový uzel, do nějž lze
  jednokrokově přejít z uzlu 𝑆𝑡𝑎𝑟𝑡
- ověříme, že uzel 𝑁𝑒𝑥𝑡 není již zablokován, neboť jsme přes něj v minulosti již procházeli
  - pokud ano, zahájíme zpětné navracení a vybereme jiný uzel 𝑁𝑒𝑥𝑡, do nějž lze jednokrokově přejít
    z uzlu 𝑆𝑡𝑎𝑟𝑡
  - pokud žádný vhodný náhradní uzel 𝑁𝑒𝑥𝑡 neexistuje, použijeme třetí alternativu predikátu s
    hlavičkou 𝑝𝑎𝑡ℎ(𝑆𝑡𝑎𝑟𝑡, _, _), která z databáze smaže 𝑢𝑠𝑒𝑑(𝑆𝑡𝑎𝑟𝑡), čímž vyjadřuje, že jsme se
    vydali špatnou cestou
  - pomocí predikátu 𝑓𝑎𝑖𝑙 zaručíme, že bude vykonáno zpětné navracení zabezpečující jiné pokračování
    vyhodnocení
- pokud je uzel 𝑁𝑒𝑥𝑡 dosud nepoužitý, pokračujeme v prohledávání z něj
- tento predikát postupně najde veškeré cesty z uzlu 𝑆𝑡𝑎𝑟𝑡 do uzlu 𝐸𝑛𝑑
- pokud vyhledáme veškeré cesty, máme garanci, že databáze použitých uzlů bude na konci zcela
  smazaná
- pokud nevyhledáme všechny cesty a ukončíme vyhodnocování dříve, zůstanou v databázi některé
  klauzule 𝑢𝑠𝑒𝑑(𝐴), kde 𝐴 je uzel nalezené cesty
- pokud před dalším separátním spuštěním predikátu 𝑝𝑎𝑡ℎ tuto databázi nesmažeme pomocí
  𝑟𝑒𝑡𝑟𝑎𝑐𝑡𝑎𝑙𝑙(𝑢𝑠𝑒𝑑(𝑋)), bude hledání cest fungovat obecně nesprávně

Příklad.

- Uvažujme o grafu uvedeném výše a o výše popsané implementaci predikátu 𝑝𝑎𝑡ℎ
- Zavoláme-li predikát 𝑝𝑎𝑡ℎ(1, 7, 𝑃𝑎𝑡ℎ), pak vyhodnocování proběhne následovně:
  - vydáme se cestou 1 → 2 → 5, která bude odhalena jako nesprávná
  - vracíme se zpět do uzlu 1 a pokračujeme cestou 1 → 4 → 5, která bude odhalena jako nesprávná
  - vracíme se zpět do uzlu 4 a pokračujeme cestou 4 → 7, jež vede do hledaného cíle
  - unifikujeme 𝑃𝑎𝑡ℎ = [1,4,7]
  - při hledání alternativní cesty se vracíme do uzlu 4 a pokračujeme cestou 4 → 8 → 7, která vede
    do hledaného cíle
  - unifikujeme 𝑃𝑎𝑡ℎ = [1,4,8,7]
  - při hledání alternativní cesty už není žádná další cesta nalezena
    - při neúspěšném hledání dalších cest vymažeme veškeré hodnoty 𝑢𝑠𝑒𝑑(𝑋) z databáze

Graf je vyobrazený na schématu níže.

Uveďme nyní ještě několik predikátů pracujících s uvedenou grafovou reprezentací, jež zahrnují
manipulaci s dynamickými predikáty.
- odstranění smyček z grafu
  - implementace
    - 𝑟𝑒𝑚𝑜𝑣𝑒𝐿𝑜𝑜𝑝𝑠 ∶ −
- 𝑒𝑑𝑔𝑒(𝑋, 𝑋),
- 𝑟𝑒𝑡𝑟𝑎𝑐𝑡(𝑒𝑑𝑔𝑒(𝑋, 𝑋)),
- 𝑓𝑎𝑖𝑙.
    - 𝑟𝑒𝑚𝑜𝑣𝑒𝐿𝑜𝑜𝑝𝑠.
  - vysvětlení
    - pomocí predikátu 𝑒𝑑𝑔𝑒(𝑋, 𝑋) naunifikujeme do proměnné 𝑋 takový uzel, jenž má v grafu smyčku
    - pomocí 𝑟𝑒𝑡𝑟𝑎𝑐𝑡(𝑒𝑑𝑔𝑒(𝑋, 𝑋)) tuto smyčku odstraníme z databáze
    - pomocí 𝑓𝑎𝑖𝑙 zahájíme zpětné prohledávání, tedy naunifikujeme do proměnné 𝑋 další uzel se
      smyčkou a pokračujeme odstraněním smyčky

- při zpětném prohledávání přes predikát 𝑟𝑒𝑡𝑟𝑎𝑐𝑡(𝑒𝑑𝑔𝑒(𝑋, 𝑋)) není předchozí účinek tohoto predikátu
  anulován
    - jakmile v grafu neexistuje další smyčka, nepovede se unifikace 𝑒𝑑𝑔𝑒(𝑋, 𝑋) a v rámci zpětného
      prohledávání se přesuneme k faktu 𝑟𝑒𝑚𝑜𝑣𝑒𝐿𝑜𝑜𝑝𝑠., čímž odstraňování smyček úspěšně skončí

- symetrický uzávěr grafu
  - pokud v grafu existuje hrana 𝑒𝑑𝑔𝑒(𝐴, 𝐵), bude v symetrickém uzávěru přítomna i hrana 𝑒𝑑𝑔𝑒(𝐵, 𝐴)
  - implementace
    - 𝑠𝑦𝑚𝑚𝑒𝑡𝑟𝑖𝑐𝐶𝑙𝑜𝑠𝑢𝑟𝑒 ∶ −
- 𝑒𝑑𝑔𝑒(𝐴, 𝐵),
- 𝑛𝑜𝑡(𝑒𝑑𝑔𝑒(𝐵, 𝐴)),
- 𝑎𝑠𝑠𝑒𝑟𝑡𝑧(𝑒𝑑𝑔𝑒(𝐵, 𝐴)),
- 𝑓𝑎𝑖𝑙.
    - 𝑠𝑦𝑚𝑚𝑒𝑡𝑟𝑖𝑐𝐶𝑙𝑜𝑠𝑢𝑟𝑒.
  - vysvětlení
    - pomocí predikátu 𝑒𝑑𝑔𝑒(𝐴, 𝐵) naunifikujeme do proměnných 𝐴, 𝐵 uzly tak, že existuje hrana z
      uzlu 𝐴 do uzlu 𝐵
    - pomocí predikátu 𝑛𝑜𝑡(𝑒𝑑𝑔𝑒(𝐵, 𝐴)) zkontrolujeme, zda se opačná hrana již v grafu nenachází
- pokud ano, nebudeme ji do grafu přidávat a vracíme se k unifikaci další hrany
    - pomocí 𝑎𝑠𝑠𝑒𝑟𝑡𝑧(𝑒𝑑𝑔𝑒(𝐵, 𝐴)) přidáme zpětnou hranu do databáze
    - pomocí 𝑓𝑎𝑖𝑙 zahájíme zpětné prohledávání, tedy naunifikujeme do proměnných 𝐴, 𝐵 další
      incidentní uzly
- při zpětném prohledávání přes predikát 𝑎𝑠𝑠𝑒𝑟𝑡𝑧(𝑒𝑑𝑔𝑒(𝐵, 𝐴)) není předchozí účinek tohoto predikátu
  anulován
    - jakmile v grafu neexistuje další neprozkoumaná hrana, nepovede se unifikace 𝑒𝑑𝑔𝑒(𝐴, 𝐵) a v
      rámci zpětného prohledávání se přesuneme k faktu𝑠𝑦𝑚𝑚𝑒𝑡𝑟𝑖𝑐𝐶𝑙𝑜𝑠𝑢𝑟𝑒., čímž přidávání hran do
      grafu skončí
    - jelikož pracujeme s logickou aktualizací pohledu, pomocí 𝑒𝑑𝑔𝑒(𝐴, 𝐵) při zpětném prohledávání
      nenaunifikujeme žádnou hranu, kterou jsme v rámci výpočtu symterického uzávěru do grafu
      přidali
    - první volání 𝑒𝑑𝑔𝑒(𝐴, 𝐵) proběhlo v rámci první generace databáze a další volání REDO pro tento
      predikát stále probíhá v rámci téže generace databáze
    - přidávání nových hran do grafu ovšem generace databáze zvyšuje, tyto hrany tedy nejsou v první
      generaci viditelné

- tranzitivní uzávěr grafu
  - pokud v grafu existuje cesta z uzlu 𝐴 do uzlu 𝐵 o alespoň jedné hraně, pak v tranzitivním
    uzávěru grafu bude přítomna i hrana 𝑒𝑑𝑔𝑒(𝐴, 𝐵)
  - implementace

    - 𝑡𝑟𝑎𝑛𝑠𝑖𝑡𝑖𝑣𝑒𝐶𝑙𝑜𝑠𝑢𝑟𝑒 ∶ −
- 𝑠𝑡𝑎𝑡𝑒𝑠(𝑀𝑖𝑛, 𝑀𝑎𝑥),
- 𝑏𝑒𝑡𝑤𝑒𝑒𝑛(𝑀𝑖𝑛, 𝑀𝑎𝑥, _),
- 𝑒𝑑𝑔𝑒(𝐴, 𝐵),
- 𝑒𝑑𝑔𝑒(𝐵, 𝐶),
- 𝑛𝑜𝑡(𝑒𝑑𝑔𝑒(𝐴, 𝐶)),
- 𝑎𝑠𝑠𝑒𝑟𝑡𝑧(𝑒𝑑𝑔𝑒(𝐴, 𝐶)),
- 𝑓𝑎𝑖𝑙.
    - 𝑡𝑟𝑎𝑛𝑠𝑖𝑡𝑖𝑣𝑒𝐶𝑙𝑜𝑠𝑢𝑟𝑒.
  - vysvětlení
    - pomocí predikátu 𝑠𝑡𝑎𝑡𝑒𝑠(𝑀𝑖𝑛, 𝑀𝑎𝑥) najdeme identifikátory stavů s nejnižším a nejvyšším
      identifikátorem
- zde předpokládáme, že jde o konečnou, nepřerušovanou posloupnost přirozených čísel
    - pomocí predikátu 𝑏𝑒𝑡𝑤𝑒𝑒𝑛(𝑀𝑖𝑛, 𝑀𝑎𝑥, _) zajístíme, že v rámci zpětného prohledávání se
      následující úsek těla predikátu 𝑡𝑟𝑎𝑛𝑠𝑖𝑡𝑖𝑣𝑒𝐶𝑙𝑜𝑠𝑢𝑟𝑒 provede tolikrát, kolik je v grafu uzlů
- 𝑏𝑒𝑡𝑤𝑒𝑒𝑛(𝐴, 𝐵, 𝐶) postupně unifikuje s proměnnou 𝐶 veškerá přirozená čísla z intervalu < 𝐴, 𝐵 >
- my zde konkrétní hodnotu 𝐶 zahodíme, máme ale jistotu, že 𝑏𝑒𝑡𝑤𝑒𝑒𝑛(𝑀𝑖𝑛, 𝑀𝑎𝑥, _) bude splněno právě
  tolikrát, kolik stavů existuje
    - pomocí predikátů 𝑒𝑑𝑔𝑒(𝐴, 𝐵), 𝑒𝑑𝑔𝑒(𝐵, 𝐶) naunifikujeme do proměnných 𝐴, 𝐵, 𝐶 takové uzly, aby
      platilo, že existuje hrana z 𝐴 do 𝐵 a hrana z 𝐵 do 𝐶
    - pomocí predikátu 𝑛𝑜𝑡(𝑒𝑑𝑔𝑒(𝐴, 𝐶)) ověříme, zda se hrana z uzlu 𝐴 do uzlu

### 𝐶 v grafu již nenachází

- pokud ano, vracíme se pomocí zpětného prohledávání zpět a hledáme další vhodné hrany
    - jinak pomocí predikátu 𝑎𝑠𝑠𝑒𝑟𝑡𝑧(𝑒𝑑𝑔𝑒(𝐴, 𝐶)) přidáme hranu z uzlu 𝐴 do uzlu

### 𝐶 do databáze

    - pomocí 𝑓𝑎𝑖𝑙 zahájíme zpětné prohledávání, tedy naunifikujeme do proměnných 𝐴, 𝐵, 𝐶 další
      vhodné uzly
    - po provedení celého procesu bude predikát úspěšně vyhodnocen díky alternativě
      𝑡𝑟𝑎𝑛𝑠𝑖𝑡𝑖𝑣𝑒𝐶𝑙𝑜𝑠𝑢𝑟𝑒., jež je faktem
    - pokud bychom na začátek těla 𝑡𝑟𝑎𝑛𝑠𝑖𝑡𝑖𝑣𝑒𝐶𝑙𝑜𝑠𝑢𝑟𝑒 neuvedli predikáty𝑠𝑡𝑎𝑡𝑒𝑠(𝑀𝑖𝑛, 𝑀𝑎𝑥),
      𝑏𝑒𝑡𝑤𝑒𝑒𝑛(𝑀𝑖𝑛, 𝑀𝑎𝑥, _), nebyl by výsledkem skutečný tranzitivní uzávěr grafu
    - používáme logickou aktualizaci pohledu, tedy opakované znovusplňování predikátu 𝑒𝑑𝑔𝑒(𝐴, 𝐵) by
      probíhalo stále ve stejné generaci databáze jako při prvním volání tohoto predikátu, nebralo
      by tudíž zřetel na nově přidané hrany do grafu
    - jakmile 𝑒𝑑𝑔𝑒(𝐴, 𝐵) poprvé neuspěje, vracíme se skrze zpětné prohledávání k predikátu
      𝑏𝑒𝑡𝑤𝑒𝑒𝑛(𝑀𝑖𝑛, 𝑀𝑎𝑥, _), který najde další přirozené číslo na intervalu < 𝑀𝑖𝑛, 𝑀𝑎𝑥 >

    - pokud uspěje, je predikát 𝑒𝑑𝑔𝑒(𝐴, 𝐵) volán znovu od začátku, tentokrát již v aktuální generaci
      databáze, v níž jsou viditelné dříve přidané hrany do grafu
    - výsledek je správný tranzitivní uzávěr grafu, neboť celý proces stačí spustit právě tolikrát,
      kolik v grafu existuje uzlů (viz Floyd-Warshallův algoritmus)

Pokud v textu najdete chybu, nebudete něčemu rozumět nebo budete mít dojem, že by bylo vhodné něco
doplnit, kontaktujte na discordu uživatele kocotom.
