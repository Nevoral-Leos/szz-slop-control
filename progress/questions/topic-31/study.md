# Topic 31 Study Guide

- Otázka: Časová a paměťová složitost, amortizovaná složitost, třídy složitosti, úplnost a SAT
- Primary agent: SZZ TIN Theoretical CS
- Primary courses: TIN
- Support courses: IAL
- Generated from: studentské materiály + lokální mapy zdrojů v `context/`

## Zdrojové Odkazy

- Aktivní studentský soubor: [old-24--tin-casova-a-pametova-slozitost-tridy-slozitosti-uplnost-sat-problem.md](/#/topic/31?file=context%2Ftin-theoretical-cs%2Fincoming%2Fstudent-materials%2Fold-24--tin-casova-a-pametova-slozitost-tridy-slozitosti-uplnost-sat-problem.md)
- Původní studentský zdroj: [context/shared/incoming/student-sources/avs_sui_upa_flp_msp_prl_tin-1.pdf](/#/topic/31?file=context%2Fshared%2Fincoming%2Fstudent-sources%2Favs_sui_upa_flp_msp_prl_tin-1.pdf)
- Globální výběr studentských zdrojů: [student-source-selection.md](/#/topic/31?file=context%2Fshared%2Fincoming%2Fstudent-source-selection.md)
- Manifest studentských materiálů: [student-materials manifest](/#/topic/31?file=context%2Fshared%2Fincoming%2Fstudent-materials%2Fmanifest.md)

## Doplnění Z Lokálních Materiálů

- exact: Old complexity/SAT question maps to current topic 31.

### Lokální README Mapy

- Source map: [context/tin-theoretical-cs/incoming/slides/README.md](/#/topic/31?file=context%2Ftin-theoretical-cs%2Fincoming%2Fslides%2FREADME.md)

## Topic 31: Time/Space Complexity, Complexity Classes, Completeness, SAT

- [tin-pr05-sl1.pdf](/#/topic/31?file=context%2Ftin-theoretical-cs%2Fincoming%2Fslides%2Ftin-pr05-sl1.pdf): complexity fundamentals.
- [tin-pr06-sl2.pdf](/#/topic/31?file=context%2Ftin-theoretical-cs%2Fincoming%2Fslides%2Ftin-pr06-sl2.pdf): complexity-analysis examples beyond Turing machines.
- [tin-pr07-sl3.pdf](/#/topic/31?file=context%2Ftin-theoretical-cs%2Fincoming%2Fslides%2Ftin-pr07-sl3.pdf): properties of complexity classes.


## Studentská Kostra

### Studentská kostra: old-24

### 68. Časová a paměťová složitost (asymptotická a amortizovaná složitost, třídy složitosti, úplnost, SAT problém).

### Časová a prostorová složitost Turingových strojů

Ať 𝑀 = (𝑄, 𝛴, 𝛤, 𝛿, 𝑞! , 𝑞" ) je k-páskový deterministický Turingův stroj. Řekneme, že stroj 𝑀
přijímá jazyk 𝐿 v čase 𝑇# : ℕ → ℕ, pokud 𝐿 = 𝐿(𝑀) a stroj 𝑀 přijme každý řetězec 𝑤 ∈ 𝐿 nejvýše v 𝑇#
(|𝑤|) krocích. Zobrazení 𝑇# : ℕ → ℕ je časová složitost stroje 𝑀.

Ať 𝑀 = (𝑄, 𝛴, 𝛤, 𝛿, 𝑞! , 𝑞" ) je k-páskový nedeterministický Turingův stroj. Řekneme, že stroj 𝑀
přijímá jazyk 𝐿 v čase 𝑇# : ℕ → ℕ, pokud 𝐿 = 𝐿(𝑀) a stroj 𝑀 může přijmout každý řetězec 𝑤 ∈ 𝐿
nejvýše v 𝑇# (|𝑤|) krocích. Zobrazení 𝑇# : ℕ → ℕ je časová složitost stroje 𝑀.

Ať 𝑀 = (𝑄, 𝛴, 𝛤, 𝛿, 𝑞! , 𝑞" ) je k-páskový deterministický Turingův stroj. Řekneme, že stroj 𝑀
přijímá jazyk 𝐿 v prostoru 𝑆# : ℕ → ℕ, pokud 𝐿 = 𝐿(𝑀) a stroj 𝑀 přijme každý řetězec 𝑤 ∈ 𝐿 za
použití nejvýše 𝑆# (|𝑤|) buněk pásky. Zobrazení 𝑆# : ℕ → ℕ je prostorová složitost stroje 𝑀.

Ať 𝑀 = (𝑄, 𝛴, 𝛤, 𝛿, 𝑞! , 𝑞" ) je k-páskový nedeterministický Turingův stroj. Řekneme, že stroj 𝑀
přijímá jazyk 𝐿 v prostoru 𝑆# : ℕ → ℕ, pokud 𝐿 = 𝐿(𝑀) a stroj 𝑀 může přijmout každý řetězec 𝑤 ∈ 𝐿 za
použití nejvýše 𝑆# (|𝑤|) buněk pásky. Zobrazení 𝑆# : ℕ → ℕ je prostorová složitost stroje 𝑀.

Pozn.: V kontextu prostorové složitosti považujeme za použité pouze ty buňky pásky, na nichž
spočinula hlava stroje (tzn. nikoliv ty, na nichž byl zapsán vstup, který nebyl nikdy přečten).

Příklad. Mějme deterministický Turingův stroj 𝑀 = (𝑄, 𝛴, 𝛤, 𝛿, 𝑞! , 𝑞" ) zobrazený níže:

Tento stroj přijímá jazyk 𝐿(𝑀) = {𝑎𝑤 | 𝑤 ∈ {𝑎, 𝑏}∗ } ∪ {𝑤𝑏 | 𝑤 ∈ {𝑎, 𝑏}∗ }, tedy jazyk takových
řetězců, které začínají symbolem 𝑎 nebo končí symbolem 𝑏.

### Zřejmě platí

- řetězec 𝑎𝑎𝑎 je přijat ve dvou krocích
  - (𝑞! , 𝛥𝑎𝑎𝑎𝛥𝛥% , 0) ⊢ (𝑞& , 𝛥𝑎𝑎𝑎𝛥𝛥% , 1) ⊢ (𝑞" , 𝛥𝑎𝑎𝑎𝛥𝛥% , 1)
  - stroj vykoná dva kroky a akceptuje
- řetězec 𝑏𝑏𝑏 je přijat v šesti krocích
  - (𝑞! , 𝛥𝑏𝑏𝑏𝛥𝛥% , 0) ⊢ (𝑞& , 𝛥𝑏𝑏𝑏𝛥𝛥% , 1) ⊢ (𝑞' , 𝛥𝑏𝑏𝑏𝛥𝛥% , 2) ⊢ (𝑞' , 𝛥𝑏𝑏𝑏𝛥𝛥% , 3) ⊢ (𝑞' ,
    𝛥𝑏𝑏𝑏𝛥𝛥% , 4) ⊢ (𝑞( , 𝛥𝑏𝑏𝑏𝛥𝛥% , 3) ⊢ (𝑞" , 𝛥𝑏𝑏𝑏𝛥𝛥% , 3)
  - stroj vykoná šest kroků a akceptuje
- řetězec 𝑎𝑎𝑎 je přijat za použití 2 buněk pásky
  - využívá pouze úvodní symbol 𝛥 a 1 buňku pásky pro vstup
- řetězec 𝑏𝑏𝑏 je přijat za použití 5 buněk pásky
  - stroj používá 3 buňky pásky pro vstup, jednu buňku pro výchozí𝛥 a hlava stroje spočine na jednom
    dalším symbolu 𝛥 za vstupem
- na všech osmi vstupech délky 3 se stroj chová následovně:

vstup počet kroků počet použitých buněk

𝑎𝑎𝑎 2 2

𝑎𝑎𝑏 2 2

𝑎𝑏𝑎 2 2

𝑎𝑏𝑏 2 2

𝑏𝑎𝑎 5 5

𝑏𝑎𝑏 6 5

𝑏𝑏𝑎 5 5

𝑏𝑏𝑏 6 5

  - označíme (zde žlutě) ta slova, která patří do jazyka 𝐿(𝑀)
  - nejvíce kroků stroj vykoná na akceptovaných vstupech 𝑏𝑎𝑏, 𝑏𝑏𝑏, v obou případech jde o 6 kroků
  - z toho důvodu 𝑇# (3) = 6, neboť jde o maximum napříč vstupy o délce 3
  - analogicky 𝑆# (3) = 5, jde o maximální hodnotu ze všech počtů použitých buněk napříč vstupy
    délky 3
- obecně
  - 𝑇# (𝑛) = 𝑛 + 3
  - 𝑆# (𝑛) = 𝑛 + 2

Předpokládejme dále, že by výše zakreslený Turingův stroj byl nedeterministický, jak naznačuje toto
schéma:

Ze stavu 𝑞& zde vede alternativní cesta pro přijetí řetězců začínajících symbolem 𝑎. Zkoumejme, jak
se stroj chová na vstupech délky 3:

vstup počet kroků počet použitých buněk

𝑎𝑎𝑎 2, 7 2

𝑎𝑎𝑏 2, 7 2

𝑎𝑏𝑎 2, 7 2

𝑎𝑏𝑏 2, 7 2

𝑏𝑎𝑎 5 5

𝑏𝑎𝑏 6 5

𝑏𝑏𝑎 5 5

𝑏𝑏𝑏 6 5

### Všimněme si, že

- pro akceptování některých slov existuje více alternativních cest
- řádky popisující slova začínající na 𝑎 obsahují více možností pro počet kroků potřebný k přijetí
  daného slova
- při vyhodnocování 𝑇# (3)
  - na každém řádku odpovídajícímu akceptovanému slovu ve sloupci počet kroků najdeme minimální
    hodnotu, tedy hodnotu popisující nejlepší cestu k přijetí daného slova
  - z těchto minimálních hodnot najdeme maximální hodnotu napříč všemi slovy
  - tato hodnota odpovídá 𝑇# (3)
- 𝑇# (3) = 6, ačkoliv pro některá slova existovaly cesty vyžadující 7 kroků k akceptování

### Asymptotická omezení

Ať ℱ je třída všech funkcí typu ℕ → ℕ. Dále ať 𝑓 ∈ ℱ je zobrazení typu ℕ → ℕ. Asymptotické horní
omezení pro funkci 𝑓 je třída funkcí 𝑂(𝑓(𝑛)) = {𝑔(𝑛) ∈ ℱ | ∃𝑐 ∈ ℝ! ∶ ∃𝑛" ∈ ℕ ∶ ∀𝑛 ∈ ℕ ∶ 𝑛 ≥ 𝑛0 ⇒ 0 ≤
𝑔(𝑛) ≤ 𝑐 ⋅ 𝑓(𝑛)} Jde tedy o třídu funkcí, jež je možné shora ohraničit funkcí 𝑓(𝑛) při zanedbání
aditivních a multiplikativních konstant. Pokud je pro všechna přirozená čísla 𝑛 o minimální hodnotě
𝑛" možné funkci 𝑔(𝑛) shora ohraničit funkcí 𝑓(𝑛) pronásobenou libovolnou kladnou konstantou, pak
𝑓(𝑛) asymptoticky shora ohraničuje funkci 𝑔(𝑛).

Příklad. Mějme zobrazení 𝑓(𝑛) = 𝑛# − 10. Následující funkce patří do 𝑂(𝑓(𝑛)):
- 𝑔(𝑛) = 𝑛 (⋅*$! +,"-
  - jelikož 𝑙𝑖𝑚 $ = ∞ pro libovolné kladné reálné 𝑐, pak určitě $ →' existuje vhodné 𝑛"
  - lineární funkci je možné asymptoticky shora ohraničit kvadratickou funkcí
- 𝑔(𝑛) = 𝑛# (⋅*$! +,"-
  - jelikož 𝑙𝑖𝑚 $! > 1 např. pro 𝑐 = 2, pak určitě existuje vhodné 𝑛" $ →'
  - kvadratickou funkci s kladným kvadratickým členem je možné asymptoticky shora ohraničit
    libovolnou jinou kvadratickou funkcí s kladným kvadratickým členem
  - aditivní konstanta −10 zde nehraje roli
- 𝑔(𝑛) = 10000𝑛# (⋅*$! +,"-
  - jelikož 𝑙𝑖𝑚 ,""""$! > 1 např. pro 𝑐 = 20000, pak určitě existuje vhodné $ →' 𝑛"
  - multiplikativní konstanta 10000 zde nehraje roli

### Následující funkce nepatří do 𝑂(𝑓(𝑛))

- 𝑔(𝑛) = 𝑛. (⋅*$! +,"-
  - jelikož 𝑙𝑖𝑚 $" = 0 nehledě na zvolené kladné reálné 𝑐, pak určitě $ →' neexistuje vhodné 𝑛"
  - kubická funkce roste asymptoticky rychleji než funkce kvadratická, přičemž žádná aditivní ani
    multiplikativní konstanta tento rozdíl asymptoticky nepokryje

Asymptotické dolní omezení pro funkci 𝑓 je třída funkcí 𝛺(𝑓(𝑛)) = T𝑔(𝑛) ∈ ℱ | ∃𝑐 ∈ ℝ+ ∶ ∃𝑛0 ∈ ℕ ∶ ∀𝑛
∈ ℕ ∶ 𝑛 ≥ 𝑛! ⇒ 0 ≤ 𝑐 ⋅ 𝑓(𝑛) ≤ 𝑔(𝑛)U

### Amortizovaná složitost

Amortizovaná složitost slouží k analýze průměrné složitosti sekvence 𝑛 operací v nejhorším případě.
Bere přitom v potaz sekvence operací v takové podobě, v jaké mohou být reálně prováděny. Pokud má
některá operace v nejhorším případě velkou časovou složitost, která se ovšem reálně projeví jen
vzácně, v případě analýzy amortizované složitosti s něčím takovým počítáme.

### Pro analýzu amortizované složitosti využíváme následující techniky: metoda

seskupování a metoda účtů.

### Metoda seskupování

- jednotlivé operace rozdělujeme do skupin a analyzujeme složitost celých skupin zvlášť

### Metoda účtů

- předpokládáme existenci účtu, jehož zůstatek se mění v závislosti na prováděných operacích
- každá operace je ohodnocena cenou a kredity
- cena c nějaké operace určuje hodnotu, kterou je třeba zaplatit za provedení operace
- kredity k nějaké operace určují prostředky, které je možné za provedení operace uhradit, aniž
  bychom je museli odebrat z účtu
- pokud 𝑐 ≥ 𝑘, pak je třeba zaplatit 𝑐 − 𝑘 jednotek z účtu
- pokud 𝑐 ≤ 𝑘, pak je zůstatek na účtu zvýšen o 𝑘 − 𝑐 jednotek
- pokud je zůstatek na účtu 𝑧, pak obecně dojde k jeho změně na hodnotu 𝑧 + 𝑘 − 𝑐 po provedení
  operace s cenou 𝑐 a s kredity 𝑘
- vložení přebývajících kreditů na účet představuje předplácení možnosti provedení drahé operace v
  budoucnu
- odebrání přebytečných kreditů z účtu odpovídá provedení drahé operace, která byla jinými operacemi
  předplacena v minulosti
- na začátku provádění posloupnosti operací je zůstatek na účtu nulový
- pokud je během celé posloupnosti operací zůstatek nezáporný, pak součet kreditů všech vykonaných
  operací je vyšší než celková složitost dané sekvence operací

Příklad. Mějme datovou strukturu pro frontu, která umožňuje provedení následujících operací:
- ENQ
  - vložení nového elementu na konec fronty
- DEQ

  - odstranění elementu z čela fronty a jeho současné vytisknutí
  - nemá žádný efekt při provedení nad prázdnou frontou
- CLEAR
  - odstranění a současné vytisknutí všech elementů fronty (po jednom, jako opakované provádění DEQ)
  - vede k vyprázdnění celé fronty Počet elementů fronty 𝑄 zapisujeme jako |𝑄| nebo n. Začínáme s
    prázdnou frontou.

### Ceny a kredity jednotlivých operací definujeme následovně

operace cena kredity

### ENQ 1 2

### DEQ 𝑚𝑖𝑛{1, |𝑄|} 0

### CLEAR |𝑄| 0

- ENQ
  - cena 1 odpovídá vložení 1 elementu do fronty
  - hodnotíme 2 kredity, neboť
    - 1 kredit zaplatí aktuálně prováděné vkládání elementu
    - 1 kreditem předplácíme možnost pozdějšího odebrání právě vloženého elementu z fronty
- DEQ
  - cena 1 odpovídá odebrání 1 elementu z fronty
  - pokud je ovšem fronta prázdná, je cena nulová
  - hodnotíme 0 kredity, neboť
    - 1 kredit potřebný pro uhrazení ceny musel být v minulosti vložen na účet, když byl předmětný
      prvek vkládán do fronty
    - při odebrání elementu je tento kredit uhrazen
- CLEAR
  - cena |𝑄| odpovídá odebrání |𝑄| elementů z fronty
  - hodnotíme 0 kredity, neboť
    - |𝑄| kreditů potřebných pro uhrazení ceny muselo být v minulosti vloženo na účet, neboť do
      fronty bylo umístěno daných |𝑄| elementů, přičemž došlo k předplacení pozdějšího provedení
      operace CLEAR
    - při odstranění elementů z fronty jsou tyto kredity odebrány z účtu Naivní analýza složitosti
      posloupnosti n operací by vedla k výsledku 𝑂(𝑛# ), neboť operace smazání fronty má lineární
      složitost vzhledem k velikosti fronty a mohla by být provedena n-krát. Analýza amortizované
      složitosti ovšem ukáže, že složitost je ve skutečnosti jiná. Provedení n operací CLEAR má
      reálně nižší složitost, protože

po prvním vykonání je fronta vyprázdněná a následně je operace volána nad prázdnou frontou.

Operace ENQ je ohodnocena nejvyšším množstvím kreditů (2). Maximální počet kreditů na účtu po
provení n operací je tedy 2n. Zůstatek na účtu je současně v každém okamžiku nezáporný. Z toho
důvodu je složitost provedení posloupnosti n operací nejvýše 2n.

### Třídy složitosti

### Pro zobrazení 𝑓: ℕ → ℕ definujeme následující třídy jazyků

- 𝐷𝑇𝐼𝑀𝐸[𝑓(𝑛)]
  - 𝐷𝑇𝐼𝑀𝐸[𝑓(𝑛)] = {𝐿 | ∃𝑘 − 𝑝á𝑠𝑘𝑜𝑣ý 𝐷𝑇𝑆 𝑀 ∶ 𝐿(𝑀) = 𝐿 ∧ 𝑇1 ∈ 𝑂(𝑓(𝑛))}
  - třída všech jazyků, které je možné přijímat 𝑘-páskovým deterministickým Turingovým strojem v
    čase 𝑂(𝑓(𝑛))
- 𝑁𝑇𝐼𝑀𝐸[𝑓(𝑛)]
  - 𝑁𝑇𝐼𝑀𝐸[𝑓(𝑛)] = {𝐿 | ∃𝑘 − 𝑝á𝑠𝑘𝑜𝑣ý 𝑁𝑇𝑆 𝑀 ∶ 𝐿(𝑀) = 𝐿 ∧ 𝑇1 ∈ 𝑂(𝑓(𝑛))}
  - třída všech jazyků, které je možné přijímat 𝑘-páskovým nedeterministickým Turingovým strojem v
    čase 𝑂(𝑓(𝑛))
- 𝐷𝑆𝑃𝐴𝐶𝐸[𝑓(𝑛)]
  - 𝐷𝑆𝑃𝐴𝐶𝐸[𝑓(𝑛)] = {𝐿 | ∃𝑘 − 𝑝á𝑠𝑘𝑜𝑣ý 𝐷𝑇𝑆 𝑀 ∶ 𝐿(𝑀) = 𝐿 ∧ 𝑆1 ∈ 𝑂(𝑓(𝑛))}
  - třída všech jazyků, které je možné přijímat 𝑘-páskovým deterministickým Turingovým strojem v
    prostoru 𝑂(𝑓(𝑛))
- 𝑁𝑆𝑃𝐴𝐶𝐸[𝑓(𝑛)]
  - 𝑁𝑆𝑃𝐴𝐶𝐸[𝑓(𝑛)] = {𝐿 | ∃𝑘 − 𝑝á𝑠𝑘𝑜𝑣ý 𝑁𝑇𝑆 𝑀 ∶ 𝐿(𝑀) = 𝐿 ∧ 𝑆1 ∈ 𝑂(𝑓(𝑛))}
  - třída všech jazyků, které je možné přijímat 𝑘-páskovým nedeterministickým Turingovým strojem v
    prostoru 𝑂(𝑓(𝑛)) Příklad.
- 𝐿 = {𝑎𝑤 | 𝑤 ∈ {𝑎, 𝑏}∗ } ∈ 𝐷𝑇𝐼𝑀𝐸[1]
  - odpovídající Turingův stroj pouze ověří, zda je první symbol vstupu 𝑎
  - složitost nijak nezávisí na délce vstupu
- 𝐿 = {𝑎𝑤 | 𝑤 ∈ {𝑎, 𝑏}∗ } ∈ 𝐷𝑇𝐼𝑀𝐸[𝑛]
  - jelikož daný jazyk je možné přijímat deterministicky v konstantním čase, pak jistě lze přijímat
    deterministicky v lineárním čase
  - 𝐷𝑇𝐼𝑀𝐸[1] ⊆ 𝐷𝑇𝐼𝑀𝐸[𝑛]
- 𝐿 = {𝑤𝑏 | 𝑤 ∈ {𝑎, 𝑏}∗ } ∈ 𝐷𝑇𝐼𝑀𝐸[𝑛]
  - odpovídající Turingův stroj musí projít celý vstup a ověřit, zda je poslední symbol roven 𝑏
- 𝐿 = {𝑤𝑏 | 𝑤 ∈ {𝑎, 𝑏}∗ } ∉ 𝐷𝑇𝐼𝑀𝐸[1]
  - nelze řešit v konstantním čase, neboť potřebujeme projít celý vsutp
- 𝐿 = {𝑤 ∈ {𝑎, 𝑏}∗ | 𝑤 > 10,""! !} ∈ 𝐷𝑇𝐼𝑀𝐸[1]

  - pro žádný vstup není třeba vykonat více než přibližně 10,""! ! kroků, což je konstantní číslo
    (ale jestli naimplementujete podobný algoritmus s argumentací, že má konstantní složitost,
    kolegové vám do kafe nasypou sůl)

### Dále pracujeme s následujícími třídami složitosti

- LOGSPACE
  - 𝐿𝑂𝐺𝑆𝑃𝐴𝐶𝐸 = ∪' 45" 𝐷𝑆𝑃𝐴𝐶𝐸 [𝑘 ⋅ 𝑙𝑛(𝑛)]
  - třída jazyků, které je možné přijímat deterministickým Turingovým strojem, který pracuje v
    logaritmickém prostoru
- NLOGSPACE
  - 𝑁𝐿𝑂𝐺𝑆𝑃𝐴𝐶𝐸 = ∪' 45" 𝑁𝑆𝑃𝐴𝐶𝐸 [𝑘 ⋅ 𝑙𝑛(𝑛)]
  - třída jazyků, které je možné přijímat nedeterministickým Turingovým strojem, který pracuje v
    logaritmickém prostoru
- P
  - 𝑃 = ∪' 45" 𝐷𝑇𝐼𝑀𝐸 [𝑛4 ]
  - třída jazyků, které je možné přijímat deterministickým Turingovým strojem, který pracuje v
    polynomiálním čase
- NP
  - 𝑁𝑃 = ∪' 45" 𝑁𝑇𝐼𝑀𝐸[𝑛4 ]
  - třída jazyků, které je možné přijímat nedeterministickým Turingovým strojem, který pracuje v
    polynomiálním čase
- PSPACE
  - 𝑃𝑆𝑃𝐴𝐶𝐸 = ∪' 45" 𝐷𝑆𝑃𝐴𝐶𝐸[𝑛4 ]
  - třída jazyků, které je možné přijímat deterministickým Turingovým strojem, který pracuje v
    polynomiálním prostoru
- NPSPACE
  - 𝑁𝑃𝑆𝑃𝐴𝐶𝐸 = ∪' 45" 𝑁𝑆𝑃𝐴𝐶𝐸 [𝑛4 ]
  - třída jazyků, které je možné přijímat nedeterministickým Turingovým strojem, který pracuje v
    polynomiálním prostoru
- EXP #
  - 𝐸𝑋𝑃 = ∪' 45" 𝐷𝑇𝐼𝑀𝐸 c2$ d
  - třída jazyků, které je možné přijímat deterministickým Turingovým strojem, který pracuje v
    exponenciálním čase
- NEXP #
  - 𝑁𝐸𝑋𝑃 = ∪' 45" 𝑁𝑇𝐼𝑀𝐸 c2$ d
  - třída jazyků, které je možné přijímat nedeterministickým Turingovým strojem, který pracuje v
    exponenciálním čase
- EXPSPACE #
  - 𝐸𝑋𝑃𝑆𝑃𝐴𝐶𝐸 = ∪' 45" 𝐷𝑆𝑃𝐴𝐶𝐸 c2$ d
  - třída jazyků, které je možné přijímat deterministickým Turingovým strojem, který pracuje v
    exponenciálním prostoru
- NEXPSPACE

#
  - 𝑁𝐸𝑋𝑃𝑆𝑃𝐴𝐶𝐸 = ∪' 45" 𝑁𝑆𝑃𝐴𝐶𝐸 c2$ d
  - třída jazyků, které je možné přijímat nedeterministickým Turingovým strojem, který pracuje v
    exponenciálním prostoru
- k-EXP $
  - 𝑘 − 𝐸𝑋𝑃 = ∪' 65" 𝐷𝑇𝐼𝑀𝐸 c 4 2$ d $
  - pozn.: zápis 4 2$ značí k-krát opakovanou exponenciaci základu 2, na jejímž vrcholu je další
    exponent 𝑛6
- ELEMENTARY
  - 𝐸𝐿𝐸𝑀𝐸𝑁𝑇𝐴𝑅𝑌 = ∪' 45" 𝑘 − 𝐸𝑋𝑃

### Mezi těmito třídami existují například následující vztahy

- LOGSPACE ⊆ NLOGSPACE ⊆ P ⊆ NP
- NP ⊆ PSPACE = NPSPACE ⊆ EXP ⊆ NEXP

- NEXP ⊆ EXPSPACE = NEXPSPACE ⊆ 2-EXP ⊆ 2-NEXP ⊆ …
- NLOGSPACE ⊂ PSPACE
- P ⊂ EXP
- NP ⊂ NEXP
- PSPACE ⊂ NEXPSPACE

- EXP ⊂ 2-EXP

### Úplnost jazyků vzhledem ke složitostním třídám

Ať ℱ je třída funkcí a ať 𝛴, 𝛹 jsou abecedy. Dále ať 𝐿, , 𝐿# jsou po řadě jazyky nad abecedami 𝛴, 𝛹.
Jazyk 𝐿, je ℱ-redukovatelný na jazyk 𝐿# , pokud existuje takové zobrazení 𝑓 ∈ ℱ, že ∀𝑤 ∈ 𝛴∗ ∶ 𝑤 ∈ 𝐿1
⇔ 𝑓(𝑤) ∈ 𝐿2 . Tuto skutečnost zapisujeme jako 𝐿, ≤ℱ : 𝐿# .

Funkce ze třídy ℱ je zde zobrazením z množiny 𝛴∗ do množiny 𝛹∗ , přičemž je realizovatelná pomocí
úplného Turingova stroje. Konkrétní typ redukovatelnosti je tedy typicky závislý na tom, jaká je
časová nebo prostorová složitost odpovídajících Turingových strojů realizujících funkce ze třídy ℱ.

Ať ℱ je třída funkcí a ať 𝒞 je třída jazyků. Jazyk 𝐿" je 𝒞-těžký vůči ℱ- redukovatelnosti, pokud ∀𝐿
∈ 𝒞 ∶ 𝐿 ≤ℱ 𝑚 𝐿0 .

Jazyk 𝐿" je tedy 𝒞-těžký vůči ℱ-redukovatelnosti, pokud je možné úplně každý jazyk ze třídy 𝒞 na
jazyk 𝐿" ℱ-redukovat.

Ať ℱ je třída funkcí a 𝒞 třída jazyků. Jazyk 𝐿" je 𝒞-úplný vůči ℱ-redukovatelnosti, pokud 𝐿" ∈ 𝒞 a
𝐿" je 𝒞-těžký vůči ℱ-redukovatelnosti. Jazyk 𝐿" je tedy 𝒞-úplný vůči ℱ-redukovatelnosti, pokud je
možné úplně každý jazyk ze třídy 𝒞 na jazyk 𝐿" ℱ- redukovat a současně 𝐿" patří do třídy 𝒞.

Ať 𝛴, 𝛹 jsou abecedy. Dále ať 𝐿, , 𝐿# jsou po řadě jazyky nad abecedami 𝛴, 𝛹. Jazyk 𝐿, je
polynomiálně redukovatelný na jazyk 𝐿# , pokud existuje takové zobrazení 𝑓, že ∀𝑤 ∈ 𝛴∗ ∶ 𝑤 ∈ 𝐿1 ⇔
𝑓(𝑤) ∈ 𝐿2 a současně je zobrazení 𝑓 realizováno pomocí

úplného Turingova stroje, jenž pracuje v polynomiálním čase. Zobrazení 𝑓 je polynomiální redukcí.

Ať 𝛴 je abeceda a ať 𝐿" je jazyk nad abecedou 𝛴. Jazyk 𝐿" je NP-těžký (vůči polynomiální
redukovatelnosti), pokud je každý jazyk ze třídy NP polynomiálně redukovatelný na jazyk 𝐿" .

Ať 𝛴 je abeceda a ať 𝐿" je jazyk nad abecedou 𝛴. Jazyk 𝐿" je NP-úplný (vůči polynomiální
redukovatelnosti), pokud je NP-těžký a současně patří do třídy NP.

### SAT problém

Mějme kódování výrokových formulí nad abecedou {0, 1}. Definujeme jazyk SAT (jazyk splnitelných
výrokových formulí následovně): SAT = {<φ> | <φ> je kód výrokové formule φ, která je splnitelná}.

Pozn.: Dle některých definic uvažujeme pouze o výrokových formulích v konjunktivní normální formě.
Pro každou výrokovou formuli lze však nalézt ekvisplnitelnou výrokovou formuli v konjunktivní
normální formě v polynomiálním čase pomocí takzvané Tseytinovy transformace.

Výrokovou formuli považujeme za splnitelnou tehdy, pokud je možné přiřadit jejím výrokovým proměnným
takové hodnoty výrokových konstant, aby byla daná formule vyhodnocena jako true (tedy formule je
splnitelná právě tehdy, pokud má (existuje) model).

Příklad.

### Mějme následující výrokové formule

- 𝑥, ∨ 𝑥#
  - formule je splnitelná například v případě, kdy proměnným 𝑥, , 𝑥# přiřadíme hodnotu true
- (𝑥1 ∨ 𝑥2 ) ∧ (𝑥1 ∨ ¬𝑥2 ) ∧ (¬𝑥1 ∨ 𝑥2 ) ∧ (¬𝑥1 ∨ ¬𝑥2 )
  - formule je nesplnitelná

### Pro SAT problém platí následující

- patří do třídy NP
  - existuje nedeterministický Turingův stroj pracující v polynomiálním čase, který akceptuje SAT
  - takový stroj nejprve nedeterministicky vybere přiřazení booleovských konstant jednotlivým
    výrokovým proměnným (odhadne model)
  - následně v polynomiálním čase zkontroluje, zda je s tímto přiřazením formule vyhodnocena jako
    true
  - pokud ano, akceptuje, jinak odmítne

  - existuje-li vhodná nedeterministická volba přiřazení booleovských konstrant, pak existuje
    výpočetní větev stroje, která je akceptující, jinak neexistuje
- je NP-úplný vzhledem k polynomiální redukovatelnosti
- jde o první problém, u nějž bylo dokázáno, že je NP-úplný
  - důkaz NP-těžkosti provedl Stephen Cook tak, že obecně pro každý jazyk ze třídy NP ukázal jeho
    polynomiální redukovatelnost na SAT
- skrze problém SAT lze snadno dokázat NP-těžkost dalších jazyků
  - jelikož je problém SAT NP-těžký vzhledem k polynomiální redukovatelnosti, pak je možné na SAT
    polynomiálně redukovat každý jazyk ze třídy NP
  - pokud tedy polynomiálně redukujeme SAT na jiný jazyk 𝐿, pak je 𝐿 jistě také NP-těžký
  - to plyne z tranzitivity relace polynomiální redukovatelnosti

Pokud v textu najdete chybu, nebudete něčemu rozumět nebo budete mít dojem, že by bylo vhodné něco
doplnit, kontaktujte na discordu uživatele kocotom.

18. Vztah prostoru a času, vztah nedeterminismu a determinismu.

### Třídy složitosti Turingových strojů

### Časová složitost deterministického TS

Časová složitost výpočtu deterministického Turingova stroje na vstupu je funkce definovaná
následovně:
- výpočet na zastaví po krocích
- výpočet na nezastaví ( na cyklí)

### Časová složitost deterministického TS je funkce definovaná jako

. Jedná se tedy o maximální délku výpočtu na nějakém vstupu dané velikosti.

Pro funkci definujeme časovou třídu složitosti DTIME jako existuje DTS takový, že a .

### Časová složitost nedeterministického TS

### Časová složitost nedeterministického TS je funkce definovaná jako

, kde je maximální počet kroků výpočtu na (nebo , pokud cyklí na ). Jedná se tedy o délku nejdelšího
výpočtu pro vstup dané délky.

Pro funkci definujeme časovou třídu složitosti NTIME jako existuje NTM takový, že a . Pozn.: pokud
pro vstup existuje výpočet na takový, že na cyklí, pak . Pokud ale , tak existuje jiný NTM , pro
který výpočet na skončí po nejvýše krocích.

### Prostorová složitost deterministického TS

Nechť je konfigurace Turingova stroje , kde a (tzn. nekončí ani jedním symbolem ). Prostorová
složitost konfigurace je definována jako (tzn. maximum z délky vstupu bez blank symbolů a pozice
hlavy).

Prostorová složitost výpočtu deterministického TS na vstupu je funkce definovaná jako , kde maximum
nekonečné množiny je . Jde tedy o maximální prostorovou složitost ze všech konfigurací během
výpočtu.

### Prostorová složitost TS je funkce definovaná jako

. Jedná se tedy o maximální délku pásky, která je využita během výpočtu na vstupech dané velikosti.

Pro funkci definujeme prostorovou třídu složitosti DSPACE jako existuje DTS takový, že a .

### Prostorová složitost nedeterministického TS

### Prostorová složitost nedeterministického TS je funkce definovaná jako

, kde . Jedná se tedy o maximální délku pásky, která je využita během všech větví výpočtu na
vstupech dané velikosti.

Pro funkci definujeme prostorovou třídu složitosti NSPACE jako existuje NTS takový, že a .

### Vztah nedeterminismu a determinismu

Pro všechny funkce platí . Tvrzení vyplývá z toho, že (deterministický) Turingův stroj je speciálním
případem nedeterministického Turingova stroje.

### Lineární zrychlení a komprese prostoru

### Lineární zrychlení

Nechť . Potom pro každé (musíme zpracovat vstup, proto je v závorce ). Důkaz: můžeme zkonstruovat
Turingův stroj, který pracuje nad abecedou pro nějakou vhodnou konstantu . Takový Turingův stroj
potom umí vykonat kroků původního Turingova stroje jako jeden krok v konečně mnoha krocích.

### Lineární komprese prostoru

Nechť . Potom pro každé . Důkaz: můžeme zkonstruovat Turingův stroj, který pracuje nad abecedou pro
nějakou vhodnou konstantu . Takový Turingův stroj potom umí vykonat kroků původního Turingova stroje
jako jeden krok v konečně mnoha krocích.

Lineární zrychlení a komprese prostoru platí také pro nedeterministické třídy složitosti. Pro
všechny konstanty platí následující rovnosti:

### Vztahy mezi jednopáskovými a vícepáskovými

### Turingovými stroji

Nechť je vícepáskový TS s časovou složitostí . Potom existuje (jednopáskový) Turingův stroj takový,
že a rozpoznává jazyk s časovou složitostí . Tvrzení plyne z toho, že když z více pásek TS vytvoříme
jednu pásku, tak si musíme zapamatovat pozice hlav na jednotlivých páskách. Abychom pak získali
všechny informace a provedli jeden krok výpočtu, musíme projít celou páskou, tedy v nejhorším
případě provést kroků. Proto je výsledná časová složitost .

Nechť je vícepáskový TS s prostorovou složitostí . Potom existuje (jednopáskový) Turingův stroj
takový, že a rozpoznává jazyk s prostorovou složitostí . Důkaz vyplývá z konstrukce takového
jednopáskového Turingova stroje. Když z pásek sestrojíme jednu, využitý prostor je pořád stejný.

Nechť je vícepáskový TS s časovou složitostí . Pak existuje dvoupáskový TS takový, že a rozpoznává s
časovou složitostí .

### Vztahy mezi třídami složitosti

### Platí následující inkluze mezi jednotlivými složitostními třídami

### Také platí

### PSPACE = NPSPACE

### EXPSPACE = NEXPSPACE

### P ? NP

### Idea důkazu některých inkluzí

1.

Tvrzení vyplývá z faktu, že deterministický TS je speciálním případem nedeterministického TS.

2. Tvrzení vyplývá z faktu, že deterministický TS je speciálním případem nedeterministického TS.

3. Je-li jazyk přijímán nějakým NTS v čase , pak je také přijímán nějakým DTS v čase . Ukážeme, jak
   může simulovat v uvedeném čase. Očíslujeme si přechody jako . bude postupně simulovat veškeré
   možné posloupnosti přechodů . Obsah vstupní pásky si uloží na pomocnou pásku, aby ho mohl vždy
   obnovit. Na jinou pásku si vygeneruje posloupnost přechodů z a tu simuluje. Vzhledem k možnosti
   nekonečných výpočtů nelze procházet jeho možné výpočty do hloubky. Budeme-li je ale procházet do
   šířky (tj. Nejdřív všechny posloupnosti přechodů z délky 1, pak 2, …), určitě nalezneme nejkratší
   přijímající posloupnost přechodů pro , pokud existuje. Takto projdeme nanejvýš cest (počet všech
   možných cest délky ). Simulace každé z této cest je v a tudíž celkem využijeme nanejvýš čas .

4.

### Toto tvrzení je důsledek tvrzení . Nedeterministický

Turingův stroj může provést maximálně nedeterministických rozhodnutí. Deterministický Turingův stroj
, který jej simuluje, používá buněk na pásce pro reprezentaci rozhodnutí Turingova stroje
(posloupnost přechodů z )a nejvýše buněk pro simulování pásky . simuluje možné běhy postupně jeden
po druhém.

19. Pojem redukce a pojem úplného problému. NP-úplné, PSPACE-úplné a P-úplné problémy. Pro
    zopakování, v rámci teorie složitosti zkoumáme, jak efektivně lze problém algoritmicky řešit.

### Je zavedeno mnoho složitostních tříd

Sestavením algoritmu, který běží např. v polynomiálním čase na nedeterministickém Turingově stroji
např. dokážeme příslušnost algoritmu do třídy NP. Nedokážeme tím však, že algoritmus nejde řešit
efektivněji (např. v polynomiálním čase na deterministickém Turingově stroji – třída P).

K dokázání spodní hranice složitosti algoritmu se využívá technika porovnávání s jinými problémy,
tzv. redukce. Redukce popisuje tvrzení, že nějaký problém je alespoň tak těžký jako nějaký jiný
problém. Zároveň musí být zachována správnost odpovědi. Redukce z B do A znamená, že A je alespoň
tak těžké jako B za předpokladu, že transformace instance problému B do problému A není příliš
složitá. To vychází z toho, že pokud by A bylo lehčí, mohli bychom problém B redukcí převést na
problém A a řešit jej tedy efektivněji, než bylo původní řešení problému B, což je spor.

### Polynomiální redukce

Nechť 𝐿! ⊆ 𝛴 ∗! a 𝐿# ⊆ 𝛴 ∗ # jsou dva jazyky. 𝐿! je redukovatelný na 𝐿# (zapisujeme 𝐿! ≤ 𝐿# ) tehdy
a jen tehdy, když existuje funkce R: 𝛴 ∗! −> 𝛴 ∗ # taková, že:
1. R je spočitatelná deterministickým Turingovým strojem v polynomiálním čase
2. 𝑤 ∈ 𝐿! ⇔ 𝑅(𝑤) ∈ 𝐿# (zachování správnosti odpovědi – zachování příslušnosti do jazyka)

Redukce je však obecnější pojem a nemusí být pouze polynomiální, ostatní typy redukcí se liší pouze
v bodě 1 – je zpřisněna/rozvolněna možná časová složitost redukční funkce (bude demonstrováno např.
na P-úplnosti, viz dále).

Uveďme nyní příklad triviální redukce. Nechť 𝛴 = {0, 1, 2, 3, 4, 5, 6, 7, 8, 9}, 𝐿! je množina všech
lichých čísel nad 𝛴, zatímco 𝐿# je množina všech sudých čísel nad 𝛴. Redukce R definovaná jako R(w)
= w + 1, 𝑤 ∈ 𝛴 ∗ je polynomiální redukce, protože w je sudé pravě tehdy, když w + 1 je liché a
zároveň R může být na DTS spočítána v lineárním čase.

Redukce má několik základních vlastností. Jestliže 𝐴 ≤ 𝐵 a 𝐵 ∈ 𝑃, pak také 𝐴 ∈ 𝑃 (z důvodu, že vstup
problému A můžeme převést polynomiální redukcí deterministicky v polynomiálním čase na vstup
problému B a ten vyřešit v polynomiálním čase – celkově stále polynomiální). Zároveň je redukce
tranzitivní. Také to znamená, že B je minimálně tak složité jako A, nebo složitější.

### Těžké a úplné problémy

Nechť C je třída složitosti. Jazyk L označujeme jako C-těžký, jestliže pro každý 𝐿′ ∈ 𝐶: 𝐿′ ≤ 𝐿,
jinými slovy jazyk L je nejsložitější jazyk ze třídy C, tzn. každý jazyk z dané třídy je na něj
možné redukovat. Dále pak označujeme jazyk jako C-úplny, jestliže je C-těžký a zároveň náleží do
třídy C.

### Uzávěr vzhledem k redukci

Nechť C je třída složitosti a 𝐿 ∈ 𝐶. Třída C je uzavřena vzhledem k redukci, jestliže pro každý 𝐿’ ⊆
𝛴 ∗ : 𝐿′ ≤ 𝐿 => 𝐿′ ∈ 𝐶 . Třídy P, NP a PSPACE jsou uzavřeny na redukci, zatímco třeba třída LOGSPACE
není.

### Teorémy o úplnosti a těžkosti

### Nechť C a C’ jsou dvě složitostní třídy

1. Nechť A je C-úplný a 𝐴 ≤ 𝐵 a 𝐵 ∈ 𝐶. Pak B je také C-úplný.
2. Nechť A je C-úplný. Pak co-A je co-C-úplný.
3. Nechť A je C-těžký, 𝐶′ ⊆ 𝐶, 𝐶′ je uzavřená vzhledem k redukci a 𝐴 ∈ 𝐶′. Pak C’ = C.

### NP-úplné problémy

Dle definici výše jsou NP-úplné problémy takové problémy, které náleží do třídy NP a zároveň jsou
NP-těžké, tzn. je možné na ně redukovat všechny ostatní problémy ze třídy NP (jsou tedy nejtěžšími
problémy ze třídy). To znamená, že neexistuje známý polynomiální algoritmus řešitelný
deterministickým Turingovým strojem pro jejich řešení (kdyby existoval, pak P=NP a všechny NP- úplné
problémy by bylo možné řešit v polynomiálním čase), jeho existence však není vyloučena (vyloučení by
vyžadovalo důkaz 𝑃 ≠ 𝑁𝑃). Neexistence polynomiálního algoritmu znamená, že pro řešení větších
instancí problému nebude fungovat naivní brute-force algoritmus (exponenciální složitost) a pro
praktické řešení takových problémů bude nutné využít nějakých heuristik nebo aproximace.

Jsou dva způsoby, jak dokázat, že je problém NP-úplný. V obou případech nejprve musíme dokázat, že
problém náleží do třídy NP (zapsáním algoritmu, který běží v polynomiálním čase na NTS). NP-těžkost
můžeme dokázat dvěma způsoby:
1. Pro každý jazyk L’ z NP ukázat, že 𝐿′ ≤ 𝐿 (složité – tímto způsobem byla dokázana NP- úplnost
   problému SAT)
2. Pro nějaký NP-úplný jazyk L’ ukázat, že 𝐿′ ≤ 𝐿, tzn. sestrojit redukci.

SAT První problém, pro který byla dokázána NP-úplnost v rámci Cookova teorému. V SAT problému
řešíme, jestli je zadaná formule výrokové logiky splnitelná, tzn. má model. Příslušnost do NP je
triviální – sestrojíme NTS, který uhodne přiřazení proměnným a v polynomiálním čase pro dané
ohodnocení ověří pravdivostní hodnotu formule. NP-těžkost byla ukázána tak, že pro libovolný NPTIME
Turingův stroj M a jeho vstup w byla sestavena polynomiální redukce. Výstupní formule je splnitelná,
právě když w patří do jazyka M. Redukce víceméně kóduje chování Turingova stroje do výrokové
formule.

CNF Je zadaná formule v konjukntivní normální formě (CNF) splnitelná? NP-těžkost můžeme ukázat tzv.
Tseitinovou transformací, která převede v polynomiálním čase libovolnou formuli do CNF (naivní
transformace pomocí algebraických operací, např. Demorganových a distributivních zákonů by mohla
vést na exponenciální explozi formule – nejednalo by se o polynomiální redukci).

k-CNF Podobně jako CNF, ale vstupní formule je omezena tak, že každá klauzule má právě k literalů.
Tzn. např. 3-CNF má klauzule ve tvaru 𝑥! ∨ 𝑥# ∨ 𝑥$ . 2-CNF je možné řešit v polynomiálním čase, pro
všechna ostatní k je problém NP-úplný. Důkaz NP-těžkosti: redukcí z CNF, např. v 3-CNF vytvoříme pro
klauzuli typu 𝑎 ∨ 𝑏 ∨ 𝑐 ∨ 𝑑 klauzule (𝑎 ∨ 𝑏 ∨ 𝑥) ∧ (¬𝑥 ∨ 𝑐 ∨ 𝑑), což je ekvivalentní s původní
formulí a má lineární velikost vzhledem k původní formuli.

### CLIQUE

Nechť G = (V, E) je graf a 𝑘 ∈ N . Problém CLIQUE se ptá, zda G obsahuje kliku (úplný podgraf –
podgraf, kde každý uzel je spojený s každým) velikosti k. Obrázek níže má barevně zvýrazněné 2 kliky
– kliku velikosti 5 v podgrafu A, B, C, D, E a kliku velikosti 3 v podgrafu F, G, H. Je zde ale
obecně více klik: 10 klik velikosti 1, mnohé kliky velikosti 2, uvnitř kliky o velikosti 5 je
několik klik velikosti 3, 4.

NP-těžkost můžeme dokázat redukcí z CNF, kdy pro vstupní formuli 𝐶! ∧ 𝐶# ∧. . .∧ 𝐶% nastavíme k=n a
vytvoříme graf G=(V, E), kde:
- V = {(𝜎, 𝑖) | 𝜎 𝑗𝑒 𝑙𝑖𝑡𝑒𝑟á𝑙 𝑣𝑦𝑠𝑘𝑦𝑡𝑢𝑗í𝑐í 𝑠𝑒 𝑣 𝐶& }
- E = {{(𝜎, 𝑖), (𝛿, 𝑗)} | 𝑖 ≠ 𝑗 ∧ 𝜎 ≠ ¬𝛿} (spojíme literály, které nejsou v konfliktu)

### INDEPENDENT SET

Nechť B = (W, J) je graf a 𝑚 ∈ N. Problém INDEPENDENT SET se ptá, zda graf B obsahuje nezávislou
množinu vrcholů (množinu vrcholů, kde žádné dva vrcholy nejsou spojeny) velikosti nejméně m. Důkaz
NP-těžkosti: redukcí z CLIQUE – pro graf G = (V, E) a číslo k nastavíme m = k a sestrojíme graf 𝐵 =
(𝑉, 𝑉 # − 𝐸). Graf má kliku právě tehdy, když jeho komplement má nezávislou množinu. Na obrázku výše
můžeme vidět např. nezávislou množinu velikosti 3 – {I, D, G}.

### VERTEX COVER

Nechť H = (U, F) je graf a 𝐼 ∈ 𝑁. Problém VERTEX COVER se ptá, zda má graf H v sobě tzv. vertex
cover (vrcholové pokrytí) velikosti nejvíce I. Tzn. jestli existuje množina vrcholů 𝑆 ⊆ 𝑈 velikosti
nejvíce I taková, že všechny hrany z H jsou incidentní nejméně s jedním uzlem S.

Důkaz NP-těžkosti: redukcí z INDEPENDENT SET – pro graf B = (W, J) a m nastavíme I = |W| - m a H =
B.

### GRAPH COLORING

Nechť M = (Y, L) je graf a 𝑝 ∈ 𝑁. V rámci barvení grafu se ptáme, zda vrcholy M mohou být obarveny p
barvami tak, že žádné dva sousedící uzly nemají stejnou barvu. Pro p = 2 je problém řešitelný v
polynomiálním čase (umístíme jednu barvu a poté střídáme jediným možným způsobem, aby nebyly vedle
sebe dva uzly stejné barvy) – graf je 2-obarvitelný, pokud je bipartitní. Problém je NP úplný pro 3
a více barev. Důkaz se provádí redukcí z 3-CNF.

### HAMILTON PATH

V tomto problému řešíme, zda v zadaném grafu existuje Hamiltonovská cesta nebo kružnice, tzn. cesta,
která prochází každým vrcholem právě jednou.

### SUBSET SUM

Nechť S je konečná množina elementů, w je jejich váhová funkce, w: S -> Z a W nějaká zadaná cílová
váha. SUBSET SUM se ptá, zda existuje podmnožina S’ ⊆ S, taková, že součet vah elementů z S’ je
přesně W.

### PARTITION

Nechť T je konečná množina prvků a v je jejich váhová funkce v: T -> Z. Problém PARTITION se ptá,
zda existuje rozdělení množiny T na dvě disjunktní podmnožiny (T’, T - T’) takové, že jejich celková
váha je stejná, tzn. ∑' ∈*+ 𝑣(𝑡) = ∑'∈*,*+ 𝑣(𝑡). NP-těžkost ukážeme redukcí ze SUBSET SUM. Pro
elementy S, váhovou funkci w a cílovou váhu W nastaví T = 𝑆 ∪ {𝑧}, kde 𝑧 ∉ 𝑆 a v = w ∪ {𝑧−> ∑-∈.
𝑤(𝑠) − 2𝑊}. Jestliže původní SUBSET SUM má řešení s váhou W, pak můžeme rozdělit vytvořenou množinu
T na dvě podmnožiny s váhou ∑-∈. 𝑤(𝑠) − 𝑊.

### KNAPSACK

Nechť R je konečná množina elementů, u je jejich váhová funkce, u: R->Z, v je jejich funkce hodnoty,
v: R->Z, U maximální váha a V cílová hodnota. Problém KNAPSACK se ptá, zda existuje podmožina 𝑅′ ⊆ 𝑅
taková, že ∑/ ∈0+ 𝑢(𝑟) ≤ 𝑈 ∧ ∑/∈0+ 𝑣(𝑟) ≥ 𝑉. NP-těžkost můžeme ukázat

redukcí ze SUBSET SUM, kde pro elementy S, váhovou funkci w a cílovou váhu W nastavíme R = S, u = w,
v = w, U = W, V = W.

### PSPACE-úplné problémy

PSPACE je třída problémů, které jdou řešit s využitím deterministického Turingova stroje s využitím
polynomiálního prostoru. Jedná se o problémy těžší než NP – pro třídu NP problémů existuje krátký
důkaz pozitivní odpovědi, který je možné rychle (v polynomiálním čase) ověřit – např. máme-li zadán
model SAT problémů, je velmi lehké ověřit, zda je to doopravdy model. Naopak pro problémy ze třídy
PSPACE nemusí existovat krátký důkaz, důkaz ovšem může být vygenerovaný a zkontrolovaný s využitím
polynomiálního prostoru. Na základě Savitch teorému víme, že PSPACE = NPSPACE.

### Quantified Boolean Formula (QBF)

PSPACE-úplný problém, jedná se o složitější variantu problému SAT – je zadána formule 𝜑 výrokové
logiky nad proměnnými 𝑥! , 𝑥# , …, 𝑥% a kvantifikátory 𝑄! , 𝑄# , …, 𝑄% ∈ {∀, ∃}. QBF problém se ptá,
zda je formule 𝑄! 𝑥! . . . 𝑄% 𝑥% : 𝜑 platná. SAT je speciálním případem QBF, kde všechny
kvantifikátory jsou existenční.

Důkaz náležitosti do PSPACE je možné provést eliminací kvantifikátorů – existenční kvantifikátor je
nahrazen disjunkcí dvou členů – první odpovídá případu, že kvantifikovaná proměnná je rovna 1, druhý
odpovídá případu, že kvantifikovaná proměnná je rovna 0. Podobně pro univerzální kvantifikátor,
ovšem namísto disjunkce je použita konjunkce. Je potřeba udělat nejvíce n takových přepsání, každé
potřebuje O(n) místa – celkove O(n^2) místa. Naivní řešení by spotřebovalo exponenciálně místa – je
nutné využít backtracking.

Důkaz PSPACE-těžkosti je náročnější, podobně jako Cookův teorém zakódujeme běh Turingova stroje do
formule, jejíž velikost je polynomiální vzhledem k velikosti TS a vstupního slova.

GAME Hra je trojice (C, E, s), kde (C, E) je orientovaný graf a 𝑠 ∈ 𝐶 je počáteční vrchol. Dva hráči
se střídají v posunu žetonu po hranách grafu, každý vrchol může být navštíven jen jednou. Hráč
vyhrává v momentě, kdy druhý hráč už nemůže žeton nikam posunout. Problem GAME se ptá, zda může
první hráč vždy vyhrát. Problém je PSPACE-úplný. PSPACE-těžkost se dokáže redukcí z QBF, kdy
kvantifikátory jsou převedeny do grafu – jeden hráč vybírá přiřazení existenčním kvantifikátorům,
zatímco druhý hráč vybírá přiřazení univerzálním kvantifikátorům.

### Další problémy

### Mnoho dalších, v praxi zajímavých, problémů je PSPACE-complete, např.

- Problém, zda slovo náleží do kontextové gramatiky

- Problém univerzality, inkluze, ekvivalence konečných a Buchiho automatů, minimalizace konečných
  automatů
- LTL model checking

### P-úplné problémy

P-těžkost, resp. P-úplnost není definována vzhledem k polynomiální redukci, nýbrž vzhledem k tzv.
NC-redukci. NC (Nick’s class) je třída jazyků, které jsou rozhodnutelné v paralelním 𝑙𝑜𝑔1(!) 𝑛 čase
s využitím 𝑛1(!) procesorů. Jedná se tedy o třídu problémů efektivně řešitelných na PRAM (Parallel
Random Access Machine) – mají polylogaritmickou složitost a využívají polynomiální počet procesorů.
Zřejmě 𝑁𝐶 ⊆ 𝑃, podobně jako u problému 𝑃 ⊆ 𝑁𝑃 však nevíme, zda je inkluze ostrá, nebo ne.

Stejně jako v definice v úvodu této otázky je jazyk L P-těžký, jestliže ∀𝐿′ ∈ 𝑃: 𝐿′ ≤45 𝐿. Je P-
úplný, jestliže je P-těžký a náleží do P.

### Circuit Value Problem (CVP)

Obvod nad proměnnými X je konečný orientovaný acyklický graf s označenými uzly:
- vstupní uzly jsou označeny proměnnými z množiny X nebo konstantami 0/1
- hradlové uzly mají jednu nebo více vstupní hranu a jsou označeny jednou z Booleovských funkcí
- výstupní uzel nemá výstupní hrany Nechť C je obvod a x je vstup obvodu. (C, x) ∈ 𝐶𝑉𝑃 ⇔ C(x) = 1,
  tzn. obvod pro daný vstup dá na výstup jedničku. Tento problém je P-úplný.

### Další problémy

### Následující problémy jsou také P-úplné

- rozhodnutí, zda slovo patří do bezkontextové gramatiky
- kontrola prázdnosti jazyka bezkontextové gramatiky
- kontrola konečnosti jazyka bezkontextové gramatiky

Pokud v textu najdete chybu, nebudete něčemu rozumět nebo budete mít dojem, že by bylo vhodné něco
doplnit, kontaktujte na discordu uživatele Fifinas.
