# Topic 37 Study Guide

- Otázka: Randomizované algoritmy: Monte Carlo a Las Vegas, základní techniky analýzy
- Primary agent: SZZ MSP Statistics Stochastic
- Primary courses: MSP
- Support courses: PRL, EVO
- Generated from: studentské materiály + lokální mapy zdrojů v `context/`

## Zdrojové Odkazy

- Aktivní studentský soubor: [old-31--msp-randomizovane-algoritmy-monte-carlo-a-las-vegas-algoritmy.md](/#/topic/37?file=context%2Fmsp-statistics-stochastic%2Fincoming%2Fstudent-materials%2Fold-31--msp-randomizovane-algoritmy-monte-carlo-a-las-vegas-algoritmy.md)
- Původní studentský zdroj: [context/shared/incoming/student-sources/avs_sui_upa_flp_msp_prl_tin-1.pdf](/#/topic/37?file=context%2Fshared%2Fincoming%2Fstudent-sources%2Favs_sui_upa_flp_msp_prl_tin-1.pdf)
- Globální výběr studentských zdrojů: [student-source-selection.md](/#/topic/37?file=context%2Fshared%2Fincoming%2Fstudent-source-selection.md)
- Manifest studentských materiálů: [student-materials manifest](/#/topic/37?file=context%2Fshared%2Fincoming%2Fstudent-materials%2Fmanifest.md)

## Doplnění Z Lokálních Materiálů

- exact: Old randomized algorithms question maps to current topic 37.

### Lokální README Mapy

- Source map: [context/msp-statistics-stochastic/incoming/slides/README.md](/#/topic/37?file=context%2Fmsp-statistics-stochastic%2Fincoming%2Fslides%2FREADME.md)
- Source map: [context/evo-evolutionary-computation/incoming/slides/README.md](/#/topic/37?file=context%2Fevo-evolutionary-computation%2Fincoming%2Fslides%2FREADME.md)

## Topic 37: Randomized Algorithms

- [Randomised Algorithms.pdf](/#/topic/37?file=context%2Fmsp-statistics-stochastic%2Fincoming%2Fslides%2FRandomised%20Algorithms.pdf): randomized-algorithm framing, Monte Carlo / Las Vegas style reasoning, and probability-based analysis.

## Support for MSP Topic 37 / Randomness and Evaluation

- [02-MonteCarlo.pdf](/#/topic/37?file=context%2Fevo-evolutionary-computation%2Fincoming%2Fslides%2F02-MonteCarlo.pdf): Monte Carlo methods.
- [08-Statistika.pdf](/#/topic/37?file=context%2Fevo-evolutionary-computation%2Fincoming%2Fslides%2F08-Statistika.pdf): statistical evaluation of evolutionary experiments.


## Studentská Kostra

### Studentská kostra: old-31

### 53. Randomizované algoritmy (Monte Carlo a Las Vegas algoritmy) Indikátorová náhodná proměnná Ať (Ω, 𝕊, P) je pravděpodobnostní prostor, dále ať A ∈ 𝕊 je jev (tudíž A ⊆ Ω, A je tedy nějaká množina výsledků pokusu) a ať XA: Ω → ℝ je náhodná veličina. Řekněme, že XA je indikátorová

náhodná proměnná jevu A, pokud pro ∀ω ∈ Ω:
- ω ∈ A ⇒ XA(ω) = 1
  - indikátorová náhodná veličina XA nabývá hodnoty 1 pro výsledky pokusu (elementární jevy) ležící
    v jevu A
  - z toho plyne, že jev [XA = 1] = A, a tudíž P(XA = 1) = P(A)
- ω ∈ Ω \ A ⇒ XA(ω) = 0
  - indikátorová náhodná veličina XA nabývá hodnoty 0 pro výsledky pokusu (elementární jevy) ležící
    mimo jev A
  - z toho plyne, že jev [XA = 0] = Ω \ A, a tedy P(XA = 0) = P(Ω \ A) = 1 - P(A)

Příklad. Házíme jedenkrát poctivou šestistěnnou kostkou. Základní prostor Ω = {1, 2, 3, 4, 5, 6}.
Máme jev A = {1, 2}, tedy jev A nastane tehdy, pokud na kostce padne hodnota 1, nebo 2. Pro
odpovídající indikátorovou náhodnou proměnnou XA platí:
- [XA = 0] = {3, 4, 5, 6}
  - XA nabývá hodnoty 0 tehdy, pokud na kostce padne jedno z čísel 3, 4, 5, 6
- [XA = 1] = {1, 2}
  - XA nabývá hodnoty 1 tehdy, pokud na kostce padne jedno z čísel 1, 2

Ať (Ω, 𝕊, P) je pravděpodobnostní prostor. U indikátorových náhodných proměnných pozorujeme několik
vlastností:
- střední hodnota indikátorové náhodné proměnné
  - ať XA je indikátorová náhodná proměnná jevu A ∈ 𝕊
  - střední hodnotu této náhodné veličiny spočítáme pomocí vzorce

𝐸𝑋! = ) 𝑎 ⋅ 𝑃(𝑋 = 𝑎) = 0 ⋅ 𝑃(𝑋 = 0) + 1 ⋅ 𝑃(𝑋 = 1) = 𝑃(𝑋 " ∈ %&((! ) = 1) = 𝑃(𝐴)
    - Im(XA) je obor hodnot náhodné veličiny XA, zde množina {0, 1}
  - střední hodnota indikátorové náhodné proměnné jevu A tedy přesně odpovídá pravděpodobnosti jevu
    A
  - pro výše uvedený příklad házení kostkou platí EXA = P(A) = 1/3, tedy očekávaná hodnota náhodné
    veličiny XA je 1/3
- linearita střední hodnoty
  - mějme n indikátorových náhodných proměnných XA1, XA2, …, XAn po řadě pro jevy

### A1, A2, …, An ∈ 𝕊

  - definujme náhodnou proměnnou 𝑋 = ∑*+, - 𝑋!" jako sumu výše uvedených náhodných proměnných XA1,
    XA2, …, XAn
  - tato náhodná veličina nabývá hodnot odpovídajících přirozeným číslům v rozsahu 0-n
  - pro výpočet její střední hodnoty lze využít linearity střední hodnoty * *

𝐸𝑋 = 𝐸 4 ) 𝑋!" 5 = ) 𝐸𝑋!" +,- +,-
  - tedy střední hodnotu je možné vložit dovnitř sumy a jednoduše sečíst střední hodnoty
    jednotlivých indikátorových proměnných
  - v rámci příkladu uvažujme o n hodech šestistěnnou kostkou, jak bylo naznačeno výše
    - definujeme jevy A1, A2, A3, …, An, kde jev Ai popisuje, že v i. hodu kostkou padla hodnota 1,
      nebo 2
    - zavedeme odpovídající indikátorové náhodné proměnné XA1, XA2, …, XAn, kde náhodná proměnná XAi
- nabývá hodnoty 1, pokud v i. hodu padla na kostce hodnota z množiny {1, 2}
- nabývá hodnoty 0, pokud v i. hodu padla na kostce hodnota z množiny {3, 4, 5, 6}
    - náhodná veličina 𝑋 = ∑*+, - 𝑋!" nabývá hodnoty od 0 do n dle toho, kolikrát na provedených n
      pokusech na kostce padla hodnota 1, nebo 2
    - v nejhorším případě nepadne žádná z těchto hodnot ani jednou, tedy X nabývá hodnoty 0
    - v nejlepším případě padne některá z těchto hodnot pokaždé, tedy X nabývá hodnoty n
    - zajímá nás průměrný případ, tedy hledáme střední hodnotu náhodné veličiny X: * * * * 1 𝑛 𝐸𝑋 =
      𝐸 4 ) 𝑋!" 5 = ) 𝐸𝑋!" = ) 𝑃6𝑋!" 7 = ) = 3 3 +,- +,- +,- +,-
    - hodnota 1, nebo 2 se na kostce průměrně objeví v n/3 případech z n hodů

Indikátorové proměnné budeme používat pro pravděpodobnostní analýzu chování randomizovaných
algoritmů v průměrném případě.

### Problém náboru

Mějme n kandidátů na jednu pracovní pozici. Nad těmito kandidáty je možné sestrojit relaci totálního
ostrého uspořádání dle toho, o jak kvalitní kandidáty jde. Jinak řečeno, pokud zvolíme dva libovolné
kandidáty, po krátkém přijímacím pohovoru s každým z nich lze snadno a jednoznačně určit, který z
nich je lepším kandidátem (žádní dva nejsou stejně dobří).

Zaměstnavatel postupně provádí přijímací pohovory se všemi kandidáty. Pokud je pracovní pozice dosud
neobsazena, je zaměstnán jakýkoliv kandidát, který přijde na řadu (je lepší někoho zaměstnat než mít
místo neobsazeno). Pokud je pracovní pozice obsazená a zaměstnavatel provede pracovní pohovor s
kandidátem, který je lepší než právě zaměstnaná osoba, je tato osoba propuštěna a zaměstnán je nově
objevený lepší kandidát.

Tímto postupem bude nakonec zaměstnán nejlepší ze všech kandidátů. Cena pracovního pohovoru je
zanedbatelná, ovšem náklady na zaměstnání nového kandidáta jsou značné, označme je pomocí konstanty
c. Pokaždé, když je zaměstnán nový kandidát, je třeba tyto náklady uhradit.

### Algoritmus: Problém náboru

### Vstup: n kandidátů

### Výstup: index hired nejlepšího kandidáta

1. hired = 0
2. for k ∈ [1 .. n]: a. interview(k) b. if k is better than hired: i. hire(k) ii. hired = k

- nejlepší případ
  - nejschopnější kandidát nalezen jako první
  - náklady za zaměstnání se uhradí pouze jednou
  - složitost činí Ω(c)
  - při náhodném pořadí příchozích kandidátů je pravděpodobnost nejlepšího případu 1/n
    - všech možných permutací množiny kandidátů je n!
    - příznivých permutací, kdy první kandidát je napevno zvolen, je (n-1)! (*.-)! -
    - *! =*
- nejhorší případ
  - kandidáti přicházejí přesně v pořadí daném uspořádáním kvality kandidátů

  - postupně zaměstnáme všech n kandidátů
  - to odpovídá složitosti O(c·n)
  - při náhodném pořadí příchozích kandidátů je pravděpodobnost nejhoršího případu 1/n!
    - všech možných permutací množiny kandidátů je n!
    - příznivá permutace, kdy jsou kandidáti seřazeni dle kvality, je pouze jedna
- průměrný případ
  - uvažujme o náhodném pořadí příchozích kandidátů
  - zavedeme n indikátorových náhodných proměnných X1, X2, X3, …, Xn, kde náhodná proměnná Xi
    - nabývá hodnoty 1, pokud i. kandidát byl zaměstnán
- byl lepší než všichni předchozí kandidáti
    - nabývá hodnoty 0, pokud i. kandidát nebyl zaměstnán
- některý z předchozích kandidátů byl lepší
  - najdeme střední hodnotu indikátorové proměnné Xi
    - EXi = P(Xi)
    - hledáme tedy pravděpodobnost, že i. kandidát je zaměstnán
    - k tomu dojde pouze tehdy, pokud je nejlepší z prvních i příchozích kandidátů
    - tato pravděpodobnost tedy činí 1/i, což přesně odpovídá i střední hodnotě proměnné Xi
    - EXi = 1/i
  - dále definujeme náhodnou proměnnou 𝑋 = ∑*+, - 𝑋+ , která popisuje počet postupně zaměstnaných
    kandidátů, tedy v nejlepším případě nabývá hodnoty 1, v nejhorším případě nabývá hodnoty n
  - zkoumejme průměrný případ
      -
    - 𝐸𝑋 = 𝐸(∑*+, - 𝑋+ ) = ∑*+, - 𝐸𝑋+ = ∑*+, - + = 𝑙𝑛 𝑛 + 𝑂(1)
  - tedy v průměrném případě provedeme O(ln n) zaměstnání kandidáta, a tedy náklady na zaměstnávání
    budou O(c ln n), což je výrazně příznivější než nejhorší případ
  - toto ovšem platí pouze v případě, že se můžeme spolehnout na náhodné pořadí kandidátů na vstupu

### Randomizované algoritmy

V předchozí části jsme viděli, že problém náboru se v průměrném případě chová výrazně lépe než v
nejhorším případě, ovšem to jen za předpokladu, že pořadí kandidátů je skutečně náhodné (můžeme se
spolehnout, že není podvržené, neřídí se podle nějakého pravidla, s nímž jsme při analýze
nepočítali).

Budeme tedy používat randomizaci pro zajištění odvozené složitosti v průměrném případě.

### Běžné metody randomizace jsou

- randomizace vstupu

  - náhodně zpřeházíme vektor vstupních hodnot
    - problému náboru
- náhodné volby v těle algoritmu
  - za běhu algoritmu náhodně volíme hodnoty, které nemusí mít souvislost se vstupem
    - quick sort

### Rozlišujeme dvě základní třídy randomizovaných algoritmů

- Las Vegas algoritmy
  - Las Vegas algoritmy vždy vrátí správný výsledek
  - typicky je u nich garantovaná lepší průměrná časová složitost než je složitost odpovídajícího
    deterministického algoritmu
  - ovšem pro některé instance (nikoliv však v očekávaném případě) může být jeho složitost horší než
    složitost odpovídajícího deterministického algoritmu
  - pravděpodobnost, že algoritmus typu Las Vegas poběží výrazně déle než jeho deterministická
    varianta, je typicky poměrně malá
- Monte Carlo algoritmy
  - Monte Carlo algoritmy mohou vrátit nesprávný výsledek
  - je zde garantovaná lepší časová složitost v nejhorším případě než časová složitost
    odpovídajícího deterministického algoritmu
  - pravděpodobnost, že algoritmus typu Monte Carlo vrátí nesprávný výsledek, je typicky poměrně
    malá

Předpokládejme, že máme pole sudé délky o velikosti n obsahující prvních n kladných přirozených
čísel ve zcela náhodném pořadí. Chceme sestrojit algoritmus, který najde libovolný index i do tohoto
pole, na němž se nachází číslo vyšší než n/2.

### Deterministický algoritmus

### Algoritmus: Deterministické nalezení čísla z horní poloviny rozsahu

Vstup: Pole V s náhodnou permutací n přirozených čísel z rozsahu 1 až n Výstup: Index i, kde V[i] >
n/2
1. for i ∈ [1 .. n]: a. if(V[i] > n/2): i. return i

  - v nejlepším případě je vhodný index nalezen hned jako první, tedy se potýkáme se složitostí Ω(1)
  - v nejhorším případě musíme prohledat n/2 prvků pole, než najdeme vhodný index, tedy složitost
    odpovídá O(n)

### Las Vegas algoritmus

Algoritmus: Randomizované nalezení čísla z horní poloviny rozsahu, styl Las Vegas Vstup: Pole V s
náhodnou permutací n přirozených čísel z rozsahu 1 až n Výstup: Index i, kde V[i] > n/2
1. while True: a. i = randInt(0, n-1) b. if(V[i] > n/2): i. return i

  - v nejlepším případě je vhodný index nalezen hned jako první, tedy se potýkáme se složitostí Ω(1)
  - v nejhorším případě cyklíme, což je horší než čas O(n), ovšem pravděpodobnost něčeho takového se
    blíží nule
  - analyzujme průměrný případ
    - zavedeme náhodné jevy A1, A2, A3, … (je jich tentokrát nekonečně mnoho), přičemž jev Ai
      popisuje situaci, že bylo nezbytné pustit i. iteraci while cyklu (hlavní smyčky), neboť
      algoritmus dosud neskončil
    - zavedeme indikátorové náhodné proměnné XA1, XA2, XA3, …, přičemž náhodná proměnná XAi popisuje
      jev, že bylo spuštěno i. provedení hlavní smyčky
- XAi nabývá hodnoty 1 tehdy, pokud bylo nutné spustit i. iteraci (algoritmus neskončil dříve)
- XAi nabývá hodnoty 0, pokud nebylo nutné spustit i. iteraci (algoritmus skončil již dříve)
    - zřejmě EX1 = P(A1) = 1, neboť první iterace je spuštěna vždy, tedy pravděpodobnost jevu A1 je
      1
    - pravděpodobnost, že jsme v první iteraci našli hodnotu vyšší než n/2, je 1/2, tedy
      pravděpodobnost, že potřebujeme spustit druhou iteraci, je rovněž 1/2
    - tedy EX2 = P(A2) = 1/2
    - obecně pravděpodobnost, že je nutné spustit i. iteraci, odpovídá 1/2i-1, neboť se současně
      muselo stát, že všechny předchozí (a nezávislé) náhodné volby indexu byly nevhodné
    - zavedeme náhodnou proměnnou 𝑋 = ∑0 +,- 𝑋+ , která popisuje počet spuštění hlavní smyčky
      algoritmu
    - zřejmě 𝐸𝑋 = 𝐸(∑0 +,- 𝑋+ ) = ∑0 +,- 𝐸𝑋+ = ∑0+,- 2.(+.-)
    - jde o geometrickou řadu s kvocientem q = 1/2 a s prvním prvkem a1 = 2-(1- " - 1) = 1, tedy lze
      psát 𝐸𝑋 = - .#1 = # =2
      - . $
    - očekávaný počet provedení hlavní smyčky je 2, tedy algoritmus pracuje s průměrnou časovou
      složitostí O(1)

  - algoritmus tedy vždy vrátí správný výsledek, může mít v nejhorším případě značně horší časovou
    složitost než deterministická varianta, ale v průměrném případě se chová výrazně lépe než
    deterministická varianta v nejhorším případě

### Monte Carlo algoritmus

Algoritmus: Randomizované nalezení čísla z horní poloviny rozsahu, styl Monte Carlo Vstup: Pole V s
náhodnou permutací n přirozených čísel z rozsahu 1 až n, konstanta c značící pevný počet opakování
hlavní smyčky Výstup: Index i, kde V[i] > n/2
1. for i ∈ [1 .. c]: a. i = randInt(0, n-1) b. if(V[i] >= n/2): i. return i
2. return randInt(0, n)

  - v nejlepším případě je vhodný index nalezen hned jako první, tedy se potýkáme se složitostí Ω(1)
  - v nejhorším případě je smyčka provedena ckrát a ani poté není nalezen korektní výsledek,
    algoritmus vrací náhodný index, potýkáme se však opět se složitostí

### O(1)

  - tento nejhorší případ nastane s pravděpodobností 1/2c, což může být velice nízká
    pravděpodobnost, pokud zvolíme dostatečně vysoké číslo c
  - provedeme-li hlavní smyčku pouze jednou, algoritmus vrátí špatný výsledek s pravděpodobností
    1/2, což je poměrně nepříznivé
  - metodu navýšení opakování hlavní smyčky pro snížení pravděpodobnosti chyby nazýváme amplifikace
    - je však žádoucí hodnotu c skutečně stanovit jako konstantu, abychom si udrželi v nejhorším
      případě čas O(1)
    - pokud bychom hlavní smyčku prováděli například n/2krát, tedy v nekonstatním počtu, dostaneme
      se v nejhorším případě na složitost O(n)
  - při analýze průměrného případu bychom zjistili, že průměrný počet spuštění hlavní smyčky
    odpovídá hodnotě 2 - 2-c, což rovněž odpovídá složitosti O(1)

### Příklady dalších randomizovaných algoritmů

- Quick-sort
  - sekvenční řadicí algoritmus, který provádí náhodný výběr pivotního prvku za běhu algoritmu
  - jde o algoritmus typu Las Vegas
    - v každém spuštění vrátí korektní výsledek
    - v nejhorším případě složitost O(n2)
    - v průměrném případě složitost O(n·log n)

- Miller-Rabinův algoritmus
  - pravděpodobnostní algoritmus pro testování prvočíselnosti vstupního čísla
  - vychází z ověřování jisté algebraické vlastnosti, která musí platit pro každé prvočíslo
  - tato vlastnost u složených čísel platit nemusí, ale může
  - jde o algoritmus typu Monte Carlo
    - má garantovanou složitost O(log3 n), kde n je vstupní číslo
    - pokud má na vstupu prvočíslo, vždy jej označí za prvočíslo
    - pokud má na vstupu složené číslo, je šance nejvýše 1/4, že jej chybně prohlásí za prvočíslo,
      jinak jej prohlásí za složené číslo
    - pokud tedy algoritmus nějaké číslo prohlásí za složené, je zcela jistě složené

Pokud v textu najdete chybu, nebudete něčemu rozumět nebo budete mít dojem, že by bylo vhodné něco
doplnit, kontaktujte na discordu uživatele kocotom.
