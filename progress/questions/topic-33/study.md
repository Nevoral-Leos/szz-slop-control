# Topic 33 Study Guide

- Otázka: Bodové a intervalové odhady, maximální věrohodnost, Fisherova informace
- Primary agent: SZZ MSP Statistics Stochastic
- Primary courses: MSP
- Support courses: SUI, SUR
- Generated from: studentské materiály + lokální mapy zdrojů v `context/`

## Zdrojové Odkazy

- Aktivní studentský soubor: [old-27--msp-bodove-a-intervalove-odhady-parametru-testovani-hypotez-o-parametrech.md](/#/topic/33?file=context%2Fmsp-statistics-stochastic%2Fincoming%2Fstudent-materials%2Fold-27--msp-bodove-a-intervalove-odhady-parametru-testovani-hypotez-o-parametrech.md)
- Původní studentský zdroj: [context/shared/incoming/student-sources/avs_sui_upa_flp_msp_prl_tin-1.pdf](/#/topic/33?file=context%2Fshared%2Fincoming%2Fstudent-sources%2Favs_sui_upa_flp_msp_prl_tin-1.pdf)
- Globální výběr studentských zdrojů: [student-source-selection.md](/#/topic/33?file=context%2Fshared%2Fincoming%2Fstudent-source-selection.md)
- Manifest studentských materiálů: [student-materials manifest](/#/topic/33?file=context%2Fshared%2Fincoming%2Fstudent-materials%2Fmanifest.md)

## Doplnění Z Lokálních Materiálů

- partial: Old estimates plus parameter tests split across current topics 33 and 34.

### Lokální README Mapy

- Source map: [context/msp-statistics-stochastic/incoming/slides/README.md](/#/topic/33?file=context%2Fmsp-statistics-stochastic%2Fincoming%2Fslides%2FREADME.md)

## Topic 33: Point and Interval Estimates, MLE, Fisher Information

- [MSP_4_přednáška.pdf](/#/topic/33?file=context%2Fmsp-statistics-stochastic%2Fincoming%2Fslides%2FMSP_4_p%C5%99edn%C3%A1%C5%A1ka.pdf): likelihood and likelihood estimators.
- [MSP_5_přednáška_poznámky.pdf](/#/topic/33?file=context%2Fmsp-statistics-stochastic%2Fincoming%2Fslides%2FMSP_5_p%C5%99edn%C3%A1%C5%A1ka_pozn%C3%A1mky.pdf): regularity conditions, estimator properties, MLE properties, and sufficient statistics.
- [MSP_přednáška_6_.pdf](/#/topic/33?file=context%2Fmsp-statistics-stochastic%2Fincoming%2Fslides%2FMSP_p%C5%99edn%C3%A1%C5%A1ka_6_.pdf): Fisher information and asymptotic MLE properties.
- [MSP_přednáška_7.pdf](/#/topic/33?file=context%2Fmsp-statistics-stochastic%2Fincoming%2Fslides%2FMSP_p%C5%99edn%C3%A1%C5%A1ka_7.pdf): confidence intervals and hypothesis-testing bridge.


## Studentská Kostra

### Studentská kostra: old-27

### 49. Bodové a intervalové odhady parametrů, testování hypotéz o parametrech.

### Základní pojmy

Nejprve stručně uvedeme některé základní pojmy týkající se statistiky, s nimiž budeme později
pracovat.
- statistika
  - tento výraz zde má následující dva různé významy:
    - vědní obor, matematická disciplína zabývající se sběrem, analýzou, interpretací dat
    - v matematické statistice vlastnosti sledované veličiny, měřitelná funkce na výběrovém prostoru
- např. aritmetický průměr, směrodatná odchylka
- popisná statistika
  - popisná statistika je matematická disciplína, která se zabývá popisem konkrétních dat
  - typicky zkoumáme nějaký jev na určitém souboru prvků, provedeme na něm měření
  - získáme tak informace o daném jevu pro daný soubor prvků, vyslovíme závěr o tomto souboru prvků
  - takto získané závěry nelze zobecňovat
  - cílem je pouze shrnout informace o daném konkrétním souboru prvků
    - můžeme například sesbírat informace o bodovém ohodnocení zkoušky z

### MSP u všech studentů tohoto předmětu

    - z těchto dat vyhodnotíme průměrný dosažený počet bodů
    - tento průměr je skutečně pouze průměrem zkoušek z MSP studentů daného ročníku, nelze z něj
      vyvozovat obecné závěry
  - popisná statistika není založena na teorii matematické pravděpodobnosti
- matematická statistika
  - založena na teorii pravděpodobnosti
  - zkoumá soubor prvků, ovšem nikoliv přímo jako popisná statistika, ale nepřímo pomocí náhodných
    proměnných
  - máme nějaký základní soubor prvků, který je typicky značně mohutný (případně i nekonečný), tedy
    není typicky možné prozkoumat konkrétní jev u všech prvků souboru
    - nemůžeme se při volebních průzkumech zeptat všech voličů na jejich volební preference

  - máme náhodný výběr omezeného počtu prvků základního souboru
  - získané údaje jsou tedy výsledky náhodného pokusu, tento pokus ale mohl dopadnou i jinak a dát
    jiné konkrétní výsledky
    - oslovíme pouze stovky/tisíce voličů a zeptáme se na jejich volební preference
    - pokud bychom v rámci náhodného pokusu vybrali jiný vzorek, mohli bychom získat jiná data
  - zajímají nás závěry o celém základním souboru, které ovšem vyslovíme na základě náhodného výběru
    - Odhadneme celkový volební potenciál politických stran na základě malého vzorku voličů
  - naše závěry tedy lze zobecnit za použití vhodných statistických metod a při vhodné interpretaci
    dat
  - matematická statistika tedy na základě takto získaných dat odhaduje vlastnosti původních
    náhodných veličin
- náhodný výběr
  - ať (Ω, 𝕊, P) je pravděpodobnostní prostor
  - ať X1, X2, X3, …, Xn jsou náhodné proměnné nad tímto pravděpodobnostním prostorem, kde
    - tyto náhodné proměnné jsou po různých dvojicích nezávislé
    - jejich distribuční funkce závisí na stejném parametru d, který není známý
  - ntice náhodných proměnných X = (X1, X2, X3, …, Xn) je za těchto podmínek náhodným výběrem
    rozsahu n
    - jelikož náhodné proměnné jsou typicky zobrazení ze základního prostoru Ω, náhodný výběr obecně
      vyjadřuje, že na vstup každé této proměnné může přijít kterýkoliv prvek základního prostoru,
      kterému bychom přiřadili určitou hodnotu
    - máme ale omezený rozsah náhodného výběru na n náhodných proměnných
    - chceme například změřit výšku n vybraných studentů ve škole
- jednotlivé náhodné proměnné jsou nezávislé, výsledek prvního měření by neovlivnil výsledek druhého
  měření
- distribuční funkce závisí na stejném neznámém parametru, nezačneme tedy při druhém měření vybírat
  studenty z jiné školy
    - můžeme si tedy představit, že lze teoreticky provést n měření výšky n studentů, nezabýváme se
      výškami konkrétních vybraných studentů, ale teoretickými n měřeními
    - stále pracujeme s náhodnými proměnnými, takže obecně uvažujeme o všech možných způsobech, jak
      n studentů vybrat, ovšem jsme omezeni shora tím, že jich vybereme pouze n
    - náhodný výběr by tedy nepopisoval konkrétní výsledky po provedení n měření, ale skládal by se
      z náhodných proměnných popisujících teoretické možné chování n měření

  - libovolná funkce náhodného výběru T(X1, X2, X3, …, Xn) je statistika, případně výběrová
    charakteristika
    - může jít například o výběrový průměr, který vyjadřujeme nad náhodnými proměnnými
  - jelikož používáme náhodné výběry ze základního souboru, nikoliv celý základní soubor, dopouštíme
    se vždy určité chyby
- realizace náhodného výběru
  - ať X = (X1, X2, X3, …, Xn) je náhodný výběr nad nějakým pravděpodobnostním prostorem (Ω, 𝕊, P)
  - náhodná proměnná Xi popisuje náhodný pokus, hodnota xi je konkrétní výsledek tohoto náhodného
    pokusu
  - ntice x = (x1, x2, x3, …, xn) je realizací náhodného výběru X = (X1, X2, X3, …, Xn)
  - pokud tedy chceme například změřit výšku n vybraných studentů, pak náhodný výběr odpovídá X =
    (X1, X2, X3, …, Xn), jeho realizace x = (x1, x2, x3, …, x) už je konkrétních n číselných hodnot
    odpovídající naměřeným výškám n konkrétních vybraných studentů
  - náhodný výběr může mít spoustu různých realizací, které závisí na tom, které elementy základního
    prostoru byly zvoleny k měření
  - chceme-li získávat teoretické znalosti o celém základním prostoru, musíme vycházet z celého
    náhodného výběru, nikoliv z jedné konkrétní realizace, která je pouze nticí číselných hodnot

### Běžné výběrové charakteristiky (statistiky)

Ať (Ω, 𝕊, P) je pravděpodobnostní prostor a ať (X1, X2, X3, …, Xn) je náhodný výběr nad tímto
pravděpodobnostním prostorem. Definujeme následující statistiky:
- výběrový průměr
  - výběrový průměr značíme 𝑋 !
    - 𝑋 = " ⋅ ∑"#% ! 𝑋#
  - jde tedy o průměr nad náhodným výběrem, nikoliv nad konkrétní realizací náhodného výběru
  - statistika 𝑋 je opět náhodná proměnná, nikoliv reálné číslo, tedy můžeme se zabývat teoretickými
    vlastnostmi této náhodné proměnné, jako je její střední hodnota
  - realizaci výběrového průměru značíme 𝑥, v tomto případě jde o průměr nad realizací náhodného
    výběru, tedy o konkrétní číslo, nikoliv o náhodnou proměnnou !
    - 𝑥 = " ⋅ ∑"#% ! 𝑥#
- výběrový rozptyl
  - výběrový rozptyl značíme 𝑆 & ! &
    - 𝑆 & = "'! ⋅ ∑"#% ! )𝑋# − 𝑋+
  - Statistika S2 je opět náhodná veličina, nikoliv jedno reálné číslo
  - realizaci výběrového rozptylu značíme s2, v tomto případě jde o rozptyl nad realizací náhodného
    výběru, tedy o konkrétní číslo, nikoliv o náhodnou proměnnou ! &
    - 𝑠 & = "'! ⋅ ∑"#% ! )𝑥# − 𝑥+
  - naproti tomu populační rozptyl (rozptyl počítaný z celé populace, nikoliv z výběru) je číselnou
    charakteristikou v popisné statistice, která se typicky značí σ2 (ovšem někdy i s2) ! &
    - 𝜎 & = " ⋅ ∑"#% ! )𝑥# − 𝑥+
  - rozdíl mezi výběrovým a populačním rozptylem
    - populační
- číselná charakteristika, která se počítá nad celým základním souborem (populací) !
- sumu násobíme zlomkem ", tedy dělíme počtem všech prvků v populaci
    - výběrový
- výběrová charakteristika (statistika), která se počítá nad náhodným výběrem, tedy ne nad celou
  populací !
- sumu násobíme zlomkem " ' !, tedy dělíme velikostí náhodného výběru minus 1

- této úpravě se říká Besselova korekce, je nutné ji použít především u malých náhodných výběrů,
  neboť se tím zamezí podhodnocení výběrových rozptylů
    - označení jednotlivých rozptylů se někdy liší
- výběrová směrodatná odchylka
  - výběrová směrodatná odchylka je druhá odmocnina z výběrového rozptylu ! &
    - 𝑠 = . "'! ⋅ ∑"#% ! )𝑥# − 𝑥+

### Úvod k bodovým odhadům

Ať X1, X2, X3, …, Xn je náhodný výběr z rozdělení s distribuční funkcí, jež je závislá na neznámém
parametru d. Definujeme následující pojmy:
- bodový odhad
  - bodovým odhadem parametru d je obecně libovolná statistika T(X1, X2, X3, …,

### Xn)

  - žádoucí však je, aby byla blízká parametru d
- nestranný (nevychýlený) bodový odhad
  - ať T je bodový odhad neznámého parametru d
    - nezapomeňme, že statistika T je stále náhodou veličinou, která má střední hodnotu a rozptyl
  - T je nestranný bodový odhad parametru d, pokud
    - 𝐸𝑇 = 𝑑
    - tedy parametr d je střední hodnotou této statistiky
- stranný (vychýlený) bodový odhad
  - ať T je bodový odhad neznámého parametru d
  - T je stranný bodový odhad parametru d, pokud
    - 𝐸𝑇 ≠ 𝑑
    - tedy parametr d není střední hodnotou této statistiky
- nejlepší nestranný bodový odhad
  - ať T je bodový odhad neznámého parametru d
  - T je nejlepší nestranný bodový odhad parametru d, pokud současně
    - T je nestranný bodový odhad parametru d
    - pokud S je nestranný bodový odhad parametru d, pak 𝐷(𝑇) ≤ 𝐷(𝑆)
- tedy T má nejmenší rozptyl ze všech nestranných bodových odhadů parametru d
- konzistentní bodový odhad
  - ať T(X1, X2, X3, …, Xn) je bodový odhad neznámého parametru d
  - symbolem Tn budeme rozumět statistiku T právě pro náhodný výběr délky n
  - T je konzistentní bodový odhad parametru d, pokud současně
    - 𝑙𝑖𝑚 𝐸𝑇" = 𝑑 "→)
    - 𝑙𝑖𝑚 𝐷𝑇" = 0 "→)

    - jinak řečeno, bodový odhad se stále zpřesňuje, prodlužujeme-li náhodný výběr (zvyšujeme-li
      počet dat)

### Bodové odhady parametrů normálního rozdělení

Ať 𝑋 ∼ 𝑁(𝜇, 𝜎 & ) je náhodná veličina s normálním rozdělením pravděpodobnosti, kde μ, σ2 ∈ ℝ, σ2 > 0
jsou po řadě neznámé parametry střední hodnoty a rozptylu tohoto rozdělení. Definujeme následující
bodové odhady:
- bodový odhad střední hodnoty !
  - 𝑋 = " ⋅ ∑"#% ! 𝑋# , neboli výběrový průměr
  - tato statistika je nejlepším nestranným konzistentním bodovým odhadem parametru μ !
  - lze tedy psát 𝜇 =*+,-+ " ⋅ ∑"#% ! 𝑥# a bude platit
    - 𝐸𝑋 = 𝜇
- odhad je nestranný, nevychýlený
    - pokud T je nestranný bodový odhad parametru 𝜇, pak 𝐷𝑋 ≤ 𝐷𝑇
- odhad je nejlepší nestranný
    - 𝑙𝑖𝑚 𝐸𝑋" = 𝜇 a 𝑙𝑖𝑚 𝐷𝑋" = 0 "→) "→)
- odhad je konzistentní
  - ukázka
    - výpočet 𝐸𝑋
- víme, že pro každou náhodnou veličinu Xi z našeho náhodného výběru platí
  - EXi = μ
  - tedy střední hodnota každé náhodné veličiny z náhodného výběru je u normálního rozdělení rovna
    střední hodnotě normálního rozdělení
  - to je logické, protože Xi je funkce, na jejíž vstup může přijít libovolný element základního
    prostoru, tyto elementy jsou kolem střední hodnoty symetricky rozloženy (viz Gaussova křivka)
- můžeme tedy vyšetřit střední hodnotu statistiky 𝑋 ! ! !
  - 𝐸𝑋 = 𝐸 @ ⋅ ∑"#% ! 𝑋# A = ⋅ ∑"#% ! 𝐸𝑋# = ⋅ ∑"#% ! 𝜇 = " " " ! " ⋅𝑛 ⋅𝜇 = 𝜇
  - využili jsme linearitu střední hodnoty a základní aritmetické úpravy
- platí tudíž 𝐸𝑋 = 𝜇
- statistika 𝑋 tedy skutečně je nestranný bodový odhad parametru 𝜇
    - výpočet 𝐷𝑋

- víme, že pro každou náhodnou veličinu Xi z našeho náhodného výběru platí
  - DXi = σ2
  - tyto náhodné veličiny mají normální rozdělení ! !
- 𝐷𝑋 = 𝐷 @" ⋅ ∑"#% ! 𝑋# A = "! 𝐷(∑"#% ! 𝑋# )
  - využíváme poučku D(aX) = a2DX ! !
- 𝐷(∑"#% ! 𝑋# ) = "! ∑"#% ! 𝐷𝑋# "!
  - využíváme faktu, že pokud jsou náhodné veličiny X, Y nezávislé, pak D(X + Y) = DX + DY
  - všechny náhodné veličiny Xi jsou jistě po různých dvojicích nezávislé, neboť to plyne z definice
    náhodného výběru ! ! ! .!
- ∑"#% ! 𝐷𝑋# = ∑"#% ! 𝜎& = ⋅ 𝑛 ⋅ 𝜎& = "! "! "! " .!
- platí tudíž 𝐷𝑋 = "
- ukázalo se tudíž, že statistika 𝑋 je náhodnou proměnnou s .! rozdělením 𝑋 ∼ 𝑁 @𝜇, A "
- z toho plyne, že 𝑙𝑖𝑚 𝐸𝑋" = 𝜇 a 𝑙𝑖𝑚 𝐷𝑋" = 0 "→) "→)
- statistika 𝑋 tedy skutečně je konzistentní
  - příklad
    - chceme odhadnout průměrnou výšku cestujících v přeplněném autobusu
    - předpokládáme, že výška je řízena normálním rozdělením
    - postupně bychom se mohli ptát jednotlivých lidí na výšku a zapisovat si ji

cestující 1 2 3 4 5 6 7 8 …

výška [cm] 178 145 191 65 91 165 183 176 …

    - než bychom stihli naměřit všechny, lidé by postupně vystupovali a nastupovali, tudíž by se nám
      to nepodařilo
    - proto provedeme náhodné výběry

náhodný výběr X1 X2 X3 𝑋

1. realizace 178 65 91 111.3

2. realizace 145 176 91 137

3. realizace 191 183 178 184

    - provedeme bodový odhad střední hodnoty výšky základního prostoru

bodový odhad 𝜇

1. realizace 111.3

2. realizace 137

3. realizace 184

    - odhady se tedy liší v závislosti na konkrétních realizacích
    - širší náhodný výběr by nám mohl poskytnout lepší informaci
    - pokud bychom však provedli všechny možné realizace náhodného výběru o dané velikosti a našli
      bychom průměr těchto dat, získali bychom přesnou střední hodnotu výšky lidí v autobusu, neboť
      tento bodový odhad je nestranný

- bodový odhad rozptylu ! &
  - 𝑆 & = "'! ⋅ ∑"#% ! )𝑋# − 𝑋+ , neboli výběrový rozptyl
  - tato statistika je nejlepším nestranným konzistentním bodovým odhadem parametru σ2 ! &
  - lze tedy psát 𝜎 & =*+,-+ ⋅ ∑"#% ! )𝑥# − 𝑥+ a bude platit "'!
    - 𝐸𝑆 & = 𝜎 &
- odhad je nestranný, nevychýlený
    - pokud T je nestranný bodový odhad parametru 𝜎 & , pak 𝐷𝑆 & ≤ 𝐷𝑇
- odhad je nejlepší nestranný
    - 𝑙𝑖𝑚 𝐸𝑆 & " = 𝜎 & a 𝑙𝑖𝑚 𝐷𝑆 & " = 0 "→) "→)
- odhad je konzistentní

### Bodové odhady parametrů binomického rozdělení

Ať 𝑋 ∼ 𝐵𝑖(1, 𝑝) je náhodná veličina s binomickým rozdělením pravděpodobnosti, kde p ∈ <0, 1>.
Parametr p je neznámým parametrem pravděpodobnosti úspěchu pokusu. Tento parametr budeme odhadovat
pomocí bodového odhadu.

První parametr (běžně n) je zde zafixován a odhadován nebude, neboť každá náhodná veličina z
náhodného výběru odpovídá právě jednomu pokusu. Budeme pracovat s náhodným výběrem o rozsahu n, tedy
máme náhodný výběr X1, X2, …, Xn, kde náhodná veličina Xi nabývá hodnota 1, pokud byl i. pokus
úspěšný, jinak nabývá hodnoty 0. Definujeme:
- bodový odhad pravděpodobnosti úspěchu pokusu
  - zaveďme statistiku 𝑋̇ = ∑"#% ! 𝑋# , která vypovídá o počtu úspěšných pokusů !
  - pak statistika 𝑋 = ⋅ 𝑋̇ je nestranný konzistentní bodový odhad parametru p "
  - všimněme si, že 𝑋 je opět výběrový průměr !
  - tedy lze psát 𝑝 =*+,-+ ⋅ ∑"#% ! 𝑥# a bude platit "

    - 𝐸𝑋 = 𝑝
- odhad je nestranný, nevychýlený
    - 𝑙𝑖𝑚 𝐸𝑋" = 𝑝 a 𝑙𝑖𝑚 𝐷𝑋" = 0 "→) "→)
- odhad je konzistentní
  - ukázka
    - výpočet 𝐸𝑋
- víme, že pro každou náhodnou veličinu Xi z našeho náhodného výběru platí
  - Xi nabývá hodnoty 0, pokud je pokus neúspěšný
  - Xi nabývá hodnoty 1, pokud je pokus úspěšný
  - Xi nenabývá nikdy žádných jiných hodnot
- střední hodnotu dílčí náhodné proměnné Xi tedy lze vypočítat jednoduše, neboť obor hodnot této
  diskrétní náhodné veličiny je dvouprvková množina {0, 1}
  - 𝐸𝑋# = ∑- ∈ 01(3" ) 𝑎 ⋅ 𝑃(𝑋# = 𝑎) = 0 ⋅ 𝑃(𝑋# = 0) + 1 ⋅

### 𝑃(𝑋# = 1) =

= 𝑃(𝑋# = 1) = 𝑝
    - Im(Xi) značí obor hodnot náhodné veličiny Xi
- platí tedy, že 𝐸𝑋# = 𝑝 ! ! ! !
- 𝐸𝑋 = 𝐸 @ ⋅ ∑"#% ! 𝑋# A = ⋅ ∑"#% ! 𝐸𝑋# = ⋅ ∑"#% ! 𝑝= ⋅𝑛 ⋅ " " " " 𝑝=𝑝
- platí tudíž 𝐸𝑋 = 𝑝
- statistika 𝑋 tedy skutečně je nestranný bodový odhad parametru 𝑝
    - výpočet 𝐷𝑋
- nejprve opět spočítáme rozptyl pro jedinou náhodnou veličinu Xi
  - 𝐷𝑋# = ∑- ∈ 01(3" ) (𝑎 − 𝐸𝑋# )& ⋅ 𝑃(𝑋# = 𝑎) = (0 − 𝑝)& ⋅

### 𝑃(𝑋# = 0) +

(1 − 𝑝)& ⋅ 𝑃(𝑋# = 1) = 𝑝& ⋅ (1 − 𝑝) + (1 − 𝑝)& ⋅ 𝑝 = 𝑝 ⋅ (1 − 𝑝) ⋅ (𝑝 + (1 − 𝑝)) = 𝑝 ⋅ (1 − 𝑝)
- platí tedy, že 𝐷𝑋# = 𝑝 ⋅ (1 − 𝑝) ! ! !
- 𝐷𝑋 = 𝐷 @" ⋅ ∑"#% ! 𝑋# A = "! ⋅ ∑"#% ! 𝐷𝑋# = "! ⋅ ∑"#% ! 𝑝 ⋅ (1 − 𝑝) = 1 𝑝 ⋅ (1 − 𝑝) & ⋅ 𝑛 ⋅ 𝑝 ⋅ (1
  − 𝑝) = 𝑛 𝑛 5 ⋅ (!'5)
- platí tudíž 𝐷𝑋 = "
- z toho plyne, že 𝑙𝑖𝑚 𝐸𝑋" = 𝜇 a 𝑙𝑖𝑚 𝐷𝑋" = 0 "→) "→)
- statistika 𝑋 tedy skutečně je konzistentní
  - příklad
    - chceme bodově odhadnout pravděpodobnost, že na kostce padne šestka
    - provedeme 100 náhodných pokusů a zaznamenáme výsledky

    - půjde o realizaci náhodného výběru o velikosti 100
    - zaznamenávali bychom si pro realizaci xi
- hodnotu 1, pokud na kostce padne 6
- hodnotu 0, pokud na kostce nepadne 6
    - zde tyto údaje shrneme rovnou v tabulce četností

hodnota 1 2 3 4 5 6

četnost 14 26 2 21 34 24

    - nezajímají nás konkrétní počty čísel různých od 6

hodnota 1, 2, 3, 4, 5 6

četnost 76 24

    - provedeme bodový odhad parametru p ! &7
- 𝑝 =*+,-+ ⋅ ∑"#% ! 𝑥# = = 0,24 " !88
    - bodově jsme odhadli pravděpodobnosti padnutí šestky na 0.24
    - v tuto chvíli nemůžeme vyslovovat žádné závěry o tom, zda šestka padá v očekávatelném počtu,
      neboť zde počítáme pouze bodový odhad, neprovádíme test žádné hypotézy ani test o rozdělení
      pravděpodobnosti

### Úvod k intervalovým odhadům

Ať X1, X2, X3, …, Xn je náhodný výběr z rozdělení s distribuční funkcí, jež je závislá na neznámém
parametru d. Definujeme následující pojmy:
- interval spolehlivosti
  - ať T1(X1, X2, X3, …, Xn), T2(X1, X2, X3, …, Xn) jsou dvě statistiky
  - tato dvojice tvoří interval spolehlivosti pro parametr d se spolehlivostí 1 - α, kde α ∈ <0, 1>,
    pokud
    - 𝑃(𝑇! ≤ 𝑑 ≤ 𝑇& ) = 1 − 𝛼
- intervalový odhad
  - ať T1, T2 jsou statistiky v souladu s definicí intervalu spolehlivosti se spolehlivostí 1-α
  - ať t1, t2 jsou po řadě realizace statistik T1, T2
  - interval <t1, t2> nazveme intervalovým odhadem parametru d
  - intervalový odhad tedy závisí na předem zvoleném parametru α
    - čím vyšší je spolehlivost 1 - α, tím širší bude intervalový odhad
- intervalový odhad se spolehlivostí 1 pokryje celou reálnou osu
    - čím nižší je spolehlivost 1 - α, tím užší bude intervalový odhad
- intervalový odhad se spolehlivostí 0

  - odpovídá jedinému bodu
  - je právě bodovým odhadem parametru d
  - typicky požadujeme, aby
    - spolehlivost 1 - α byla co nejvyšší
    - interval spolehlivosti byl naopak co nejužší
  - tyto požadavky si protiřečí, volíme proto typicky kompromis
    - α = 0.01
    - α = 0.05
    - α = 0.1
  - nikdy nemluvíme o intervalu s pravděpodobností, ale pouze o intervalu se spolehlivostí

### Intervalové odhady parametrů normálního rozdělení

Ať 𝑋 ∼ 𝑁(𝜇, 𝜎 & ) je náhodná veličina s normálním rozdělením pravděpodobnosti, kde μ, σ2 ∈ ℝ, σ2 > 0
jsou po řadě neznámé parametry střední hodnoty a rozptylu tohoto rozdělení. Mějme náhodný výběr X1,
X2, …, Xn o velikosti n. Definujeme následující intervalové odhady:
- intervalový odhad střední hodnoty
  - ať 𝜇 =*+,-+ 𝑥 je bodový odhad střední hodnoty normálního rozdělení ! &
  - ať 𝑠 & = "'! ⋅ ∑"#% ! )𝑥# − 𝑥+ je realizace výběrového rozptylu 9
  - ať 𝑡!'# je @1 − & A-kvantil Studentova rozdělení pravděpodobnosti s 𝑘 = 𝑛 − 1 ! stupni volnosti

### :

  - interval P𝑥 − 𝑡!'# ; 𝑥 + 𝑡!'# R je intervalový odhad střední hodnoty ! √" ! √" normálního
    rozdělení se spolehlivostí 1 - α
  - intuitivní vysvětlení
    - řekněme, že se snažíme najít tento intervalový odhad a předem známe rozptyl σ2
    - vzhledem k tomu, že hustota rozdělení pravděpodobnosti normálního rozdělení je symetrická,
      intervalový odhad bude zřejmě symetrický kolem střední hodnoty (která je nejlepším nestranným
      bodovým odhadem) .!
    - dříve jsme ukázali, že pro statistiku 𝑋 platí 𝑋 ∼ 𝑁 @𝜇, " A, tedy i tato statistika má
      normální rozdělení
    - pro libovolnou náhodnou proměnnou 𝑌 ∼ 𝑁(𝜇, 𝜎 & ) s normálním <'= rozdělením platí, že 𝑈 = . ,
      kde 𝑈 ∼ 𝑁(0, 1) je náhodná veličina s normovaným normálním rozdělením !#$
    - 𝑈 tedy lze vyjádřit jako ! √#
    - připomeňme, že zde předpokládáme, že známe rozptyl 𝜎 &
    - pokud bychom hledali interval se spolehlivostí 1 - α pro 𝑈, využili bychom

9
- @ & A-kvantil normovaného normálního rozdělení pro levou hranici tohoto intervalu 9
  - jde o hodnotu 𝑢# , pro kterou platí, že 𝑃 V𝑈 ≤ 𝑢# W = & ! ! 9
- @1 − & A-kvantil normovaného normálního rozdělení pro levou hranici tohoto intervalu
  - jde o hodnotu 𝑢!'# , pro kterou platí, že 𝑃 V𝑈 ≤ 𝑢!'# W = ! ! 9 1−&
- všimněme si také, že 𝑢# = −𝑢!'# ! !

- souhrnně 𝑃 V−𝑢!'# ≤ 𝑈 ≤ 𝑢!'# W = 1 − 𝛼, tedy interval ! !

P−𝑢!'# , 𝑢!'# R je interval se spolehlivostí 1 − 𝛼 ! !
    - můžeme tedy upravovat 3'=
- 𝑃 V−𝑢!'# ≤ 𝑈 ≤ 𝑢!'# W = 𝑃 X−𝑢!'# ≤ $ ≤ 𝑢!'# Y = ! ! ! √& ! 𝜎 𝜎 𝑃 V−𝑋 − ⋅ 𝑢!'9 ≤ −𝜇 ≤ −𝑋 +⋅𝑢 9W= √𝑛
  & √𝑛 !' & 𝜎 𝜎 𝑃 V𝑋 + ⋅ 𝑢!'9 ≥ 𝜇 ≥ 𝑋 − ⋅𝑢 9W √𝑛 & √𝑛 !' & . .
    - hledaný interval tedy odpovídá P𝑥 − 𝑢!'# ; 𝑥 + 𝑢!'# R ! √" ! √" :
    - toto není totéž jako výše uvedený intervalový odhad P𝑥 − 𝑡!'# ; 𝑥+ ! √" : 𝑡!'# R ! √"
    - zde jsme totiž předpokládali, že známe rozptyl 𝜎 & , ten ale obecně znát nemusíme ! &
    - odhadneme jej pomocí hodnoty 𝜎 & =*+,-+ = 𝑠 & = ⋅ ∑"#% ! )𝑥# − 𝑥+ "'!
    - jelikož používáme odhad a ne přesný rozptyl, dojde k určité deformaci, s níž se vypořádáme
      tak, že místo normovaného normálního rozdělení použijeme Studentovo rozdělení
      pravděpodobnosti, které je deformovaným normovaným normálním rozdělením
- čím méně dat máme k dispozici, tím více je odhad deformovaný
- Studentovo rozdělení je tedy definováno pro různé stupně volnosti, což je parametr závislý na
  velikosti náhodného výběru, dle nějž se hustota rozdělení pravděpodobnosti Studentova rozdělení
  mění
- použijeme tolik stupňů volnosti, kolik je velikost náhodného výběru minus 1 (tedy k = n - 1 stupňů
  volnosti)

  - nepoužíváme n stupňů volnosti, neboť v tomto vzorečku již figuruje hodnota 𝑥, která byla
    spočtena pomocí všech realizací, s nimiž pracujeme
  - pokud by se nám jeden datový bod ztratil a měli bychom k dispozici všechny ostatní spolu s dříve
    vypočítanou hodnotou 𝑥, mohli bychom tento ztracený datový bod pomocí 𝑥 znovu dopočítat
- čím více dat bychom měli k dispozici, tím více by se Studentovo rozdělení s odpovídajícím počtem
  stupňů volnosti podobalo normovanému normálnímu rozdělení
- pro nekonečné množství stupňů volnosti Studentovo rozdělení přesně odpovídá normovanému normálnímu
  rozdělení
    - místo kvantilu 𝑢!'# tedy využijeme kvantil 𝑡!'# s odpovídajícím počtem ! ! stupňů volnosti
  - příklad
    - chceme provést intervalový odhad střední hodnoty výšky cestujících v přeplněném autobuse
    - předpokládáme, že výšky cestujících se řídí normálním rozdělením pravděpodobnosti
    - volíme spolehlivost 1 - α = 0.95, tedy α = 0.05
    - provedli jsme náhodný výběr o velikosti 8, jeho realizace je shrnuta v tabulce níže

cestující 1 2 3 4 5 6 7 8

výška [cm] 178 145 191 65 91 165 183 176

    - je třeba zjistit následující hodnoty
- bodový odhad střední hodnoty !
  - 𝜇 =*+,-+ 𝑥 = " ⋅ ∑"#% ! 𝑥# = 149.25
- bodový odhad rozptylu ! &
  - 𝜎 & =*+,-+ 𝑠 & = ⋅ ∑"#% ! )𝑥# − 𝑥+ = 2168.7857 "'!
- výběrová směrodatná odchylka
  - 𝑠 = √𝑠 & = 46.57 9
- @1 − A-kvantil Studentova rozdělení pravděpodobnosti s k = 8 - & 1 = 7 stupni volnosti
  - 𝑡!'# (7) = 𝑡8.?@A (7) = 2,365 !
  - jde o tabulkovou hodnotu
    - výsledný interval

### :

- P𝑥 − 𝑡!'# ; 𝑥 + 𝑡!'# R= ! √" ! √" 7B.A@ 7B.A@ c149.25 − 2.365 ⋅ ; 149.25 + 2.365 ⋅ d= √C √C
  [149.25 − 38.9397; 149.25 + 38.9397] = [110.3103, 188.1897]
    - se spolehlivostí 0.95 se střední hodnota nachází v intervalu [110.3103, 188.1897]
    - mohli bychom volit i jiné míry spolehlivosti
- 1 - α = 0.95
  - intervalový odhad [110.3103, 188.1897]
- 1 - α = 0.99
  - 𝑡8.??A (7) = 3.499 7B.A@ 7B.A@
  - c149.25 − 3.499 ⋅ ; 149.25 + 3.499 ⋅ d= √C √C [91.639; 206.861]
  - intervalový odhad [91.639; 206.861]
  - spolehlivost je vyšší, ale interval je širší
- 1 - α = 0.90
  - 𝑡8.?A (7) = 1.895 7B.A@ 7B.A@
  - c149.25 − 1.895 ⋅ ; 149.25 + 1.895 ⋅ d= √C √C [118.0489; 180.4511]
  - intervalový odhad [118.0489; 180.4511]
  - spolehlivost je nižší, ale interval je užší

- intervalový odhad rozptylu ! &
  - ať 𝑠 & = ⋅ ∑"#% ! )𝑥# − 𝑥+ je realizace výběrového rozptylu "'! 9 9
  - ať 𝜒 & # a 𝜒 !'# jsou po řadě @ & A − a @1 − & A −kvantily Pearsonova rozdělení s k = & ! ! n -
    1 stupni volnosti

(&#') ⋅ * $ (&#') ⋅ * $
  - interval ! , $ je intervalový odhad parametru σ2 +$ ' +$ ' %& $ $

### Intervalové odhady parametrů binomického rozdělení

Ať 𝑋 ∼ 𝐵𝑖(1, 𝑝) je náhodná veličina s binomickým rozdělením pravděpodobnosti, kde p ∈ <0, 1>.
Parametr p je neznámým parametrem pravděpodobnosti úspěchu pokusu. Tento parametr budeme odhadovat
pomocí intervalového odhadu. Definujeme:
- intervalový odhad pravděpodobnosti úspěchu pokusu !
  - ať 𝑋 = ⋅ ∑"#% ! 𝑋# je výběrový průměr "
  - jednotlivé náhodné veličiny Xi opět nabývají pouze hodnoty 0, nebo 1 9
  - ať 𝑢!'# je @1 − A-kvantil normovaného normálního rozdělení ! &

#⋅%!"#& #⋅%!"#&
  - interval !𝑥 − 𝑢!"D ⋅ & ; 𝑥 + 𝑢!"D ⋅ & * je intervalovým E ' E ' odhadem pravděpodobnosti úspěchu
    se spolehlivostí 1 - α
  - tento vztah se dá odvodit pomocí centrální limitní věty, kdy využíváme asymptoticky normované
    normální rozdělení
  - vztah tedy lze využít pouze v případě, že náhodný výběr má velikost alespoň 30
  - příklad
    - chceme intervalově odhadnout pravděpodobnost, že na kostce padne šestka
    - provedeme 100 náhodných pokusů a zaznamenáme výsledky
    - půjde o realizaci náhodného výběru o velikosti 100
- splňujeme tedy podmínku na minimální velikost náhodného výběru
    - volíme spolehlivost 1 - α = 0.95, tedy α = 0.05
    - nezajímají nás konkrétní počty čísel různých od 6

hodnota 1, 2, 3, 4, 5 6

četnost 76 24

    - je potřeba zjistit následující hodnoty
- bodový odhad parametru p ! &7
  - 𝑝 =*+,-+ 𝑥 = " ⋅ ∑"#% ! 𝑥# = !88 = 0,24 9
- @1 − & A-kvantil normovaného normálního rozdělení pravděpodobnosti 𝑢!'# !
  - 𝑢!' # = 𝑢8.?@A = 1.96 !
    - výsledný interval #⋅%!"#& #⋅%!"#&
- !𝑥 − 𝑢!"D ⋅ & ' ; 𝑥 + 𝑢!"D ⋅ & ' *=

### E E

!.#$⋅('(!.#$) !.#$⋅('(!.#$) !0.24 − 1.96 ⋅ + '!! ; 0.24 + 1.96 ⋅ + '!! /=

[0.1563; 0.3237]
    - se spolehlivostí 0.95 se pravděpodobnost hodu šestky na zkoumané kostce nachází v intervalu
      [0.1563; 0.3237]

### Úvod ke statistickým testům

Ať X je náhodná veličina nad nějakým pravděpodobnostním prostorem, jejíž distribuční funkce je
závislá na neznámém parametru d. Definujeme následující pojmy:
- statistická hypotéza H
  - statistická hypotéza H je tvrzení o vlastnostech náhodné veličiny X
- test statistické hypotézy
  - ať H je statistická hypotéza
  - test statistické hypotézy je postup, kterým ověřujeme statistickou hypotézu H
- nulová hypotéza H0 (H)
  - ať H0 je statistická hypotéza
  - statistickou hypotézu H0 nazveme nulovou hypotézou, pokud jde o statistickou hypotézu, kterou
    chceme testovat
  - pro náhodnou veličinu X ~ N(μ, σ2) můžeme například vyslovit následující nulové hypotézy:
    - H0 : μ = 0
- tedy střední hodnota této náhodné veličiny je nulová
    - H0 : μ = 100
- tedy střední hodnota této náhodné veličiny má hodnotu 100
- alternativní hypotéza HA
  - ať HA je statistická hypotéza a ať H0 je nulová hypotéza
  - statistickou hypotéza HA nazveme alternativní hypotézou vůči nulové hypotéze H0, pokud jde o
    statistickou hypotézu, kterou stavíme proti nulové hypotéze H0 v rámci statistického testu
  - nulová a alternativní hypotéza si vzájemně odporují
  - alternativní hypotéza je zde alternativou k nulové hypotéze, tedy něco, co může platit, pokud
    neplatí nulová hypotéza
  - pro náhodnou veličinu X ~ N(μ, σ2) můžeme například vyslovit následující nulové a alternativní
    hypotézy:
    - H0 : μ = 0, HA : μ ≠ 0
- alternativní hypotéza říká, že střední hodnota náhodné veličiny není nulová
- jde o oboustrannou alternativní hypotézu
    - H0 : μ = 0, HA : μ > 0
- alternativní hypotéza říká, že střední hodnota je vyšší než 0
- jde o jednostrannou alternativní hypotézu
    - H0 : μ = 0, HA : μ < 0
- alternativní hypotéza říká, že střední hodnota je nižší než 0
- jde o jednostrannou alternativní hypotézu
- testové kritérion
  - ať H0 je testovaná hypotéza a ať HA je odpovídající alternativní hypotéza
  - statistiku T(X1, X2, …, Xn) nad náhodným výběrem o velikosti n nazveme testové kritérion, pokud
    jde o vhodnou statistiku, na základně níž se rozhodneme, zda

    - zamítneme nulovou hypotézu
    - nezamítneme nulovou hypotézu
- kritický obor
  - ať H0 je testovaná hypotéza a ať HA je odpovídající alternativní hypotéza
  - množinu hodnot možných realizací náhodné veličiny X nazveme kritickým oborem Wα, pokud bychom v
    případě, že realizace testového kritéria do této množiny spadne, zamítli nulovou hypotézu H0
  - často se pracuje s doplňkem kritického oboru co-Wα
- zamítnutí nulové hypotézy na hladině významnosti
  - ať H0 je testovaná hypotéza a ať HA je odpovídající alternativní hypotéza
  - ať α ∈ <0, 1> je hladina významnosti testu
  - ať t = T(X1, X2, …, Xn) je realizace testového kritérion
  - nulovou hypotézu H0 zamítáme na hladině významnosti α, pokud t ∈ Wα
- nezamítnutí nulové hypotézy na hladině významnosti
  - ať H0 je testovaná hypotéza a ať HA je odpovídající alternativní hypotéza
  - ať α ∈ <0, 1> je hladina významnosti testu
  - ať t = T(X1, X2, …, Xn) je realizace testového kritérion
  - nulovou hypotézu H0 nezamítáme na hladině významnosti α, pokud t ∈ co-Wα
- možné výsledky testu
  - zamítnutí nulové hypotézy na hladině významnosti
    - máme dost informací na to, abychom s určitou spolehlivostí dokázali říct, že nulová hypotéza
      neplatí
    - přijímáme alternativní hypotézu
  - nezamítnutí nulové hypotézy na hladině významnosti
    - nemáme dost informací na to, abychom nulovou hypotézu zamítli na dané hladině významnosti
    - buď platí nulová hypotéza, nebo si nejsme jisti, zda platí nulová, nebo alternativní hypotéza
    - příkláníme se ale spíše k nulové hypotéze
- možné chyby testu
  - chyba prvního druhu
    - nulovou hypotézu jsme zamítli, ačkoliv platí
    - horší možnost, které se určitě chceme vyhnout
    - pravděpodobnost chyby prvního druhu je řízena parametrem α
  - chyba druhého druhu
    - nulovou hypotézu jsme nezamítli, ačkoliv neplatí
    - pravděpodobnost chyby druhého druhu je odvozena z parametru α, který se značí jako β
  - pokud zmenšíme jednu z chyb, druhá chyba narůstá

### Statistické testy pro normální rozdělení

Ať 𝑋 ∼ 𝑁(𝜇, 𝜎 & ) je náhodná veličina s normálním rozdělením pravděpodobnosti, kde μ, σ2 ∈ ℝ, σ2 > 0
jsou po řadě neznámé parametry střední hodnoty a rozptylu tohoto rozdělení. Mějme náhodný výběr X1,
X2, …, Xn o velikosti n. Dále mějme jeho realizaci x1, x2, …, xn. Definujeme následující testy:

- Studentův jednovýběrový test
  - test na střední hodnotu normálního rozdělení
  - nulová hypotéza H0 : µ = µ0, kde µ0 je konkrétní vybraná hodnota
  - ať 𝑥 je realizace střední hodnoty normálního rozdělení ! &
  - ať 𝑠 & = ⋅ ∑"#% ! )𝑥# − 𝑥+ je realizace výběrového rozptylu "'! 9
  - ať 𝑡!'# , 𝑡!'9 jsou po řadě @1 − & A-,(1 − 𝛼)-kvantily Studentova rozdělení ! pravděpodobnosti s
    𝑘 = 𝑛 − 1 stupni volnosti

### F'=

  - definujeme testovací kritétion 𝑡 = : ' ⋅ √𝑛
  - definujeme doplňky kritického oboru pro různé alternativní hypotézy:
    - HA : µ ≠ µ0

- co-Wα = P−𝑡!'# , 𝑡!'# R ! !
    - HA : µ > µ0
- co-Wα = [−∞, 𝑡!'9 ]
    - HA : µ < µ0
- co-Wα = [−𝑡!'9 , ∞]
  - intuitivní zdůvodnění
    - opět používáme Studentovo rozdělení pravděpodobnosti, neboť používáme odhad rozptylu, který
      bude tedy opět deformovaný
    - míra této deformace opět závisí na šířce realizace náhodného výběru (na počtu dat), což se
      promítne ve stupních volnosti použitého Studentova rozdělení
- čím více dat je k dispozici, tím je deformace menší
- čím více dat je k dispozici, tím víc se Studentovo rozdělení podobá normovanému normálnímu
  rozdělení
    - v případě tohoto konkrétního testu platí

### :

- 𝑡 ∈ 𝑐𝑜 − 𝑊9 ⇔ 𝜇8 ∈ P 𝑥 − 𝑡!'# ; 𝑥 + 𝑡!'# R ! √" ! √"
- tedy testovací kritérion padne do doplňku kritického oboru právě tehdy, pokud by testovaný
  parametr 𝜇8 padnul do intervalového odhadu parametru 𝜇 se stejnou spolehlivostí
- je zde tedy jedno, zda používáme statistický test, nebo intervalový odhad
- toto neplatí obecně pro všechny testy
  - příklad

    - chceme na hladině významnosti 1 - α = 0.95 otestovat hypotézu, zda je střední hodnota výšky
      pasažérů v autobusu rovna 190 cm
    - provedli jsme náhodný výběr o velikosti 8, jeho realizace je shrnuta v tabulce níže

cestující 1 2 3 4 5 6 7 8

výška [cm] 178 145 191 65 91 165 183 176

    - nulová hypotéza zní H0 : μ = 190
    - proti ní stavíme oboustrannou alternativní hypotézu HA : µ ≠ 190
    - je třeba zjistit následující hodnoty
- bodový odhad střední hodnoty !
  - 𝜇 =*+,-+ 𝑥 = " ⋅ ∑"#% ! 𝑥# = 149.25
- bodový odhad rozptylu ! &
  - 𝜎 & =*+,-+ 𝑠 & = "'! ⋅ ∑"#% ! )𝑥# − 𝑥+ = 2168.7857
- realizace výběrové směrodatné odchylky
  - 𝑠 = √𝑠 & = 46.57 9
- @1 − & A-kvantil Studentova rozdělení pravděpodobnosti s k = 8 - 1 = 7 stupni volnosti
  - 𝑡!'# (7) = 𝑡8.?@A (7) = 2,365 !
  - jde o tabulkovou hodnotu
    - sestavíme testovací kritérion

### F'=' !7?.&A ' !?8

- 𝑡 = : ⋅ √𝑛 = 7B.A@ ⋅ √8 = −2.4745
    - sestavíme doplněk kritického oboru
- co-Wα = P−𝑡!'# , 𝑡!'# R = [−2.365, 2.365] ! !
    - vidíme, že −2.4745 ∉ [−2.365, 2.365] , tedy testovací kritérion nespadá do doplňku kritického
      oboru, spadá tudíž do kritického oboru
    - z toho plyne, že
- zamítáme nulovou hypotézu H0 : μ = 190
- přijímáme alternativní hypotézu HA : µ ≠ 190
    - přijali jsme alternativní hypotézu, že střední hodnota výšky lidí v autobusu není rovna 190 cm

- test na rozptyl
  - test na rozptyl normálního rozdělení
  - nulová hypotéza H0 : σ2 = σ20, kde σ20 je konkrétní vybraná kladná hodnota ! &
  - ať 𝑠 & = "'! ⋅ ∑"#% ! )𝑥# − 𝑥+ je realizace výběrového rozptylu

9 9
  - ať 𝜒 & # , 𝜒 &!'# , 𝜒 & 9 a 𝜒 &!'9 jsou po řadě @& A-, @1 − & A-, (𝛼)-, (1 − 𝛼)-kvantily ! !
    Pearsonova rozdělení s k = n - 1 stupni volnosti ()*+) ⋅ /!
  - definujeme testovací kritétion 𝑡 = 0! "
  - definujeme doplňky kritického oboru pro různé alternativní hypotézy:
    - HA : σ2 ≠ σ20

- co-Wα = P𝜒 & # , 𝜒 &!'# R ! !
    - HA : σ2 > σ20
- co-Wα = n0, 𝜒 &!'9 o
    - HA : σ2 < σ20
- co-Wα = n𝜒 & 9 , ∞o

Ať (𝑋, 𝑌) ∼ 𝑁& (𝜇! , 𝜇& , 𝜎 &! , 𝜎 & & , 𝑝) má dvourozměrné normální rozdělení pravděpodobnosti.
Dále ať náhodný výběr o velikosti n má realizaci (x1, y1), (x2, y2), …, (xn, yn). Jde tedy o dvojice
hodnot, které jsou provázány určitým vztahem. Definujeme test:

- Studentův párový test
  - nulová hypotéza H0 : µ1 - µ2 = µ0, kde µ0 je konkrétní vybraná hodnota
  - vytvoříme nový soubor di = xi - yi
  - pro tento soubor spočteme realizaci výběrového průměru a realizaci výběrového rozptylu !
    - 𝑑 = " ⋅ ∑"#% ! 𝑑# ! &
    - 𝑠&G = ⋅ ∑"#% ! )𝑑# − 𝑑+ "'! 9
  - ať 𝑡!' # , 𝑡!'9 jsou po řadě @1 − & A-,(1 − 𝛼)-kvantily Studentova rozdělení ! pravděpodobnosti
    s 𝑘 = 𝑛 − 1 stupni volnosti +'='
  - definujeme testovací kritétion 𝑡 = :( ⋅ √𝑛
  - definujeme doplňky kritického oboru pro různé alternativní hypotézy:
    - HA : µ1 - µ2 ≠ µ0

- co-Wα = P−𝑡!'# , 𝑡!'# R ! !
    -

### HA : µ1 - µ2 > µ0

- co-Wα = [−∞, 𝑡!'9 ]
    - HA : µ1 - µ2 < µ0
- co-Wα = [−𝑡!'9 , ∞]
  - příklad
    - chceme na hladině významnosti 1 - α = 0.95 otestovat hypotézu, zda jsou na plese významné
      rozdíly mezi výškou vyšší a nižší osoby v tanečních párech

    - v tomto případě skutečně jde o dvourozměrné rozdělení pravděpodobnosti, neboť páry jsou pevně
      dané, tanečníci v páru jsou provázaní
    - současně existuje způsob, jak v každém páru určit, kdo patří do první populace a kdo patří do
      druhé populace (zde vyšší vs. nižší tanečník)
    - předpokládáme, že výšky se řídí normálním rozdělením
    - provedli jsme realizaci náhodného výběru o velikosti 8

taneční pár 1 2 3 4 5 6 7 8

výška vyšší osoby [cm] 178 180 191 168 195 184 98 185

výška nižší osoby [cm] 176 155 172 161 167 178 91 181

    - nulová hypotéza zní H0 : μ1 - μ2 = 0
    - proti ní stavíme jednostrannou alternativní hypotézu HA : µ1 - µ2 > 0
- volíme jednostrannou alternativní hypotézu z toho důvodu, že budeme vždy odčítat výšku nižší osoby
  od výšky vyšší osoby
    - sestavíme nový soubor z rozdílů výšek

taneční pár 1 2 3 4 5 6 7 8

rozdíl výšek [cm] 2 25 19 7 28 6 7 4

    - je třeba zjistit následující hodnoty
- bodový odhad střední hodnoty !
  - 𝜇 =*+,-+ 𝑑 = " ⋅ ∑"#% ! 𝑑# = 12.25
- bodový odhad rozptylu ! &
  - 𝜎 & =*+,-+ 𝑠 & G = "'! ⋅ ∑"#% ! )𝑑# − 𝑑+ = 103.3571
- realizace výběrové směrodatné odchylky
  - 𝑠G = p𝑠 & G = 10.1665 9
- @1 − & A-kvantil Studentova rozdělení pravděpodobnosti s k = 8 - 1 = 7 stupni volnosti
  - 𝑡!'9 (7) = 𝑡8.?A (7) = 1.895
  - jde o tabulkovou hodnotu
    - sestavíme testovací kritérion +'=' !&.&A
- 𝑡 = :( ⋅ √𝑛 = !8.!BBA ⋅ √8 = 3.408
    - sestavíme doplněk kritického oboru
- co-Wα = P−𝑡!'# , 𝑡!'# R = [−∞, 3.408] ! !
    - vidíme, že 3.408 ∉ [−∞, 1.895] , tedy testovací kritérion nespadá do doplňku kritického oboru,
      spadá tudíž do kritického oboru

    - nulovou hypotézu zamítáme, přijímáme alternativní hypotézu o tom, že rozdíl středních hodnot
      výšek vyšších a nižších osob v páru je statisticky významný na dané hladině významnosti

Ať 𝑋 ∼ 𝑁(𝜇3 , 𝜎 &3 ), 𝑌 ∼ 𝑁(𝜇< , 𝜎 & < ) jsou náhodné veličiny s normálním rozdělením
pravděpodobnosti, kde μX, μY, σ2X, σ2Y ∈ ℝ, σ2X, σ2Y > 0 jsou po řadě neznámé parametry střední
hodnoty a rozptylu těchto rozdělení. Mějme náhodný výběr X1, X2, …, Xn o velikosti n a náhodný výběr
Y1, Y2, …, Ym o velikosti m. Dále mějme jejich realizace x1, x2, …, xn a y1, y2, …, ym. Hodnoty
napříč náhodnými veličinami nejsou svázány vztahem jako u výběru z dvourozměrného normálního
rozdělení. Definujeme následující testy:

- test rovnosti rozptylů (F-test)
  - nulová hypotéza H0 : σ2X = σ2Y ! &
  - ať 𝑠 &3 = "'! ⋅ ∑"#% ! )𝑥# − 𝑥+ je realizace výběrového rozptylu pro náhodný výběr X1, X2, …, Xn
    ! &
  - ať 𝑠 & < = ⋅ ∑"#% ! @𝑦# − 𝑦A je realizace výběrového rozptylu pro náhodný "'! výběr Y1, Y2, …,
    Yn 9
  - ať 𝐹9 (𝑘! , 𝑘& ), 𝐹!'9 (𝑘! , 𝑘& ), 𝐹# (𝑘! , 𝑘& ), 𝐹!'# (𝑘! , 𝑘& ) jsou po řadě (𝛼)-, (1 − 𝛼)-, @
    & A-, ! ! 9 @1 − A-kvantily Fisherova-Snedecorova rozdělení pravděpodobnosti s k1 = n - 1 & a k2
    = m - 1 stupni volnosti :!
  - definujeme testovací kritétion 𝑡 = :!) *
  - definujeme doplňky kritického oboru pro různé alternativní hypotézy:
    - HA : σ2X ≠ σ2Y

- co-Wα = P𝐹# (𝑘! , 𝑘& ), 𝐹!'# (𝑘! , 𝑘& )R ! !
    - HA : σ2X > σ2Y
- co-Wα = [0, 𝐹!'9 (𝑘! , 𝑘& )]
    - HA : σ2X < σ2Y
- co-Wα = [𝐹9 (𝑘! , 𝑘& ), ∞]
  - tentokrát máme dva výběry, proto je třeba použít rozdělení se dvěma počty stupňů volnosti
  - příklad
    - dva po sobě jdoucí ročníky psaly totožnou písemku z teoretické informatiky
    - výsledky lze vyjádřit jako počet bodů od 0 do 60 a řídí se normálním rozdělením
    - zajímá nás rovnost rozptylů na hladině významnosti 1 - α = 0.95
    - provedeme realizaci náhodného výběru o velikosti 6

výsledek 1 2 3 4 5 6

ročník 2022 [body] 25 28 46 13 60 41

ročník 2023 [body] 0 18 22 39 51 29

    - nulová hypotéza zní H0 : σ2X = σ2Y
    - proti ní stavíme oboustrannou alternativní hypotézu HA : σ2X ≠ σ2Y
    - zřejmě n = m = 6
    - je třeba zjistit následující hodnoty
- bodový odhad střední hodnoty obou souborů (používá se ve vzorečku pro rozptyl, jinak jej
  nepotřebujeme) !
  - 𝜇3 =*+,-+ 𝑥 = " ⋅ ∑"#% ! 𝑥# = 35.5 !
  - 𝜇< =*+,-+ 𝑦 = ⋅ ∑1 #%! 𝑦# = 26.5 1
- bodový odhad rozptylu obou souborů ! &
  - 𝜎 &3 =*+,-+ 𝑠 &3 = "'! ⋅ ∑"#% ! )𝑥# − 𝑥+ = 282.7 ! &
  - 𝜎 & < =*+,-+ 𝑠 & < = ⋅ ∑1 #%! @𝑦# − 𝑦A = 311.5 1'! 9 9
- @ A-, @1 − A-kvantily Fisherova-Snedecorova rozdělení & & pravděpodobnosti s k1 = 5 a k2 = 5
  stupni volnosti
  - 𝐹8.8&A (5, 5) = 7.1464
  - 𝐹8.?@A (5, 5) = 0.1399
    - sestavíme testovací kritérion :! &C&.@
- 𝑡 = :!) = H!!.A = 0.9075 *
    - sestavíme doplněk kritického oboru
- co-Wα = P𝐹# (𝑘! , 𝑘& ), 𝐹!'# (𝑘! , 𝑘& )R = [0.1399, 7.1464] ! !
    - vidíme, že 0.9075 ∈ [0.1399, 7.1464] , tedy testovací kritérion spadá do doplňku kritického
      oboru, nespadá tudíž do kritického oboru
    - nulovou hypotézu nezamítáme, tedy nemáme dost informací k tomu, abychom řekli, že rozptyly
      výsledků lišíi
    - přikláníme se tedy spíše k nulové hypotéze (netvrdíme však, že bychom zamítli hypotézu
      alternativní)

- Studentův dvouvýběrový test při rovnosti rozptylů
  - nulová hypotéza H0 : µX - µY = µ0 za předpokladu rovnosti rozptylů σ2X = σ2Y
  - musíme tedy nejprve provést F-test rovnosti rozptylů !
  - ať 𝑥 = " ⋅ ∑"#% ! 𝑥# je realizace výběrového průměru pro náhodný výběr X1, X2, …, Xn !
  - ať 𝑦 = 1 ⋅ ∑1 #%! 𝑦# je realizace výběrového průměru pro náhodný výběr Y1, Y2, …, Ym

! &
  - ať 𝑠 &3 = "'! ⋅ ∑"#% ! )𝑥# − 𝑥+ je realizace výběrového rozptylu pro náhodný výběr X1, X2, …, Xn
    ! &
  - ať 𝑠 & < = 1'! ⋅ ∑1 #%! @𝑦# − 𝑦A je realizace výběrového rozptylu pro náhodný výběr Y1, Y2, …,
    Ym 9
  - ať 𝑡!'# , 𝑡!'9 jsou po řadě @1 − & A-,(1 − 𝛼)-kvantily Studentova rozdělení ! pravděpodobnosti s
    𝑘 = 𝑚 + 𝑛 − 2 stupni volnosti F ' I ' =' " ⋅ 1 ⋅ (" K 1 ' &)
  - definujeme testovací kritétion 𝑡 = ⋅.

### J("'!)⋅: ! ) K(1'!)⋅: ! * "K1

  - definujeme doplňky kritického oboru pro různé alternativní hypotézy:
    - HA : µX - µY ≠ µ0

- co-Wα = P−𝑡!'# , 𝑡!'# R ! !
    - HA : µX - µY > µ0
- co-Wα = [−∞, 𝑡!'9 ]
    - HA : µX - µY < µ0
- co-Wα = [−𝑡!'9 , ∞]

- Studentův dvouvýběrový test při různých rozptylech
  - nulová hypotéza H0 : µX - µY = µ0 za předpokladu nerovnosti rozptylů σ2X ≠ σ2Y
  - musíme tedy nejprve provést F-test rovnosti rozptylů !
  - ať 𝑥 = " ⋅ ∑"#% ! 𝑥# je realizace výběrového průměru pro náhodný výběr X1, X2, …, Xn !
  - ať 𝑦 = 1 ⋅ ∑1 #%! 𝑦# je realizace výběrového průměru pro náhodný výběr Y1, Y2, …, Ym ! &
  - ať 𝑠 &3 = ⋅ ∑"#% ! )𝑥# − 𝑥+ je realizace výběrového rozptylu pro náhodný "'! výběr X1, X2, …, Xn
    ! &
  - ať 𝑠 & < = 1'! ⋅ ∑1 #%! @𝑦# − 𝑦A je realizace výběrového rozptylu pro náhodný výběr Y1, Y2, …,
    Ym 9
  - ať 𝑡!'# (𝑋), 𝑡!'9 (𝑋) jsou po řadě @1 − & A-,(1 − 𝛼)-kvantily Studentova rozdělení !
    pravděpodobnosti s 𝑘3 = 𝑛 − 1 stupni volnosti 9
  - ať 𝑡!'# (𝑌), 𝑡!'9 (𝑌) jsou po řadě @1 − A-,(1 − 𝛼)-kvantily Studentova rozdělení ! &
    pravděpodobnosti s 𝑘< = 𝑚 − 1 stupni volnosti 𝑠2𝑋 𝑠2𝑌 𝑡 (𝑋) + 𝑚 𝑡𝜙(𝑌)
  - zaveďme hodnoty s 𝜙 𝑛 𝜙 𝑡 = 𝑠2𝑋 𝑠2𝑌 pro různé hladiny významnosti 𝑛 + 𝑚 𝜙 jako vážené průměry
    jednotlivých kvantilů

# " . " /L
  - definujeme testovací kritétion 𝑡 = E E 0M N 1 M P

### O Q

  - definujeme doplňky kritického oboru pro různé alternativní hypotézy:
    - HA : µX - µY ≠ µ0

- ̂ # , 𝑡!' co-Wα = P−𝑡!' ̂ #R ! !
    - HA : µX - µY > µ0 ̂ ]
- co-Wα = [−∞, 𝑡!'9
    - HA : µX - µY < µ0 ̂ , ∞]
- co-Wα = [−𝑡!'9

### Statistické testy pro binomické rozdělení

Ať 𝑋 ∼ 𝐵𝑖(1, 𝑝) je náhodná veličina s binomickým rozdělením pravděpodobnosti, kde p ∈ <0, 1>.
Parametr p je neznámým parametrem pravděpodobnosti úspěchu pokusu. Tento parametr budeme testovat.
Definujeme:

- test na pravděpodobnost p
  - nulová hypotéza H0 : p = p0
  - testujeme tedy na rovnost konkrétní pravděpodobnosti p0 !
  - ať 𝑥 = ⋅ ∑"#% ! 𝑥# je realizace výběrového průměru pro náhodný výběr X1, X2, " …, Xn 9
  - ať 𝑢!'# , 𝑢!'9 jsou po řadě @1 − A-, (1 − 𝛼)-kvantily normovaného normálního ! & rozdělení # "
    2L
  - definujeme testovací kritétion 𝑡 = (S T RL ) 0RL ⋅ O
  - definujeme doplňky kritického oboru pro různé alternativní hypotézy:
    - HA : p ≠ p0

- co-Wα = P−𝑢!'# , 𝑢!'# R ! !
    - HA : p > p0
- co-Wα = [−∞, 𝑢!'9 ]
    - HA : p < p0
- co-Wα = [−𝑢!'9 , ∞]
  - test lze využít pouze v případě, že náhodný výběr má velikost alespoň 30
  - příklad
    - chceme zjistit, zda na kostce padají šestky v očekávaném počtu, tedy zda ! pravděpodobnost
      padnutí šestky na kostce činí 𝑝8 = B
    - provedeme 100 náhodných pokusů a zaznamenáme výsledky
    - půjde o realizaci náhodného výběru o velikosti 100

- splňujeme tedy podmínku na minimální velikost náhodného výběru
    - testujeme na hladině významnosti α = 0.05
    - nezajímají nás konkrétní počty čísel různých od 6

hodnota 1, 2, 3, 4, 5 6

četnost 76 24

    - nulová hypotéza zní H0 : p = 1/6
    - proti ní stavíme oboustrannou alternativní hypotézu HA : p ≠ 1/6
    - je třeba zjistit následující hodnoty
- bodový odhad střední hodnoty !
  - 𝜇 =*+,-+ 𝑥 = " ⋅ ∑"#% ! 𝑥# = 0.24 9
- @1 − & A-kvantil normovaného normálního rozdělení pravděpodobnosti 𝑢!'# !
  - 𝑢!'# = 𝑢8.?@A = 1.96 !
    - spočítáme testovací kritérion 3 6.78 9 4
- 𝑡 = = 1.9677 3 3 :4 ⋅ 53 6 47 388
    - sestavíme doplněk kritického oboru
- co-Wα = P−𝑢!'# , 𝑢!'# R = [−1.96, 1.96] ! !
    - zřejmě 1.9677 ∉ [−1.96, 1.96] , tedy testovací kritérion nespadá do doplňku kritického oboru,
      spadá tedy do kritického oboru
    - z toho plyne, že
- zamítáme nulovou hypotézu H0 : p = 1/6
- přijímáme alternativní hypotézu HA : p ≠ 1/6
    - přijali jsme alternativní hypotézu, že pravděpodobnost padnutí šestky na zkoumané kostce se
      liší od očekávatelné hodnoty u poctivé kostky, kostka je tedy nepoctivá

### Dodatek k rozdělením pravděpodobnosti

Distribuční funkce normovaného normálního rozdělení, Studentova rozdělení, Pearsonova rozdělení a
Fisherova-Snedecorova rozdělení jsou vyšší transcendentní funkce, tedy není možné je vytvořit pomocí
konečného složení elementárních funkcí. Tyto hodnoty se typicky počítají numericky. Kvantily těchto
rozdělení jsou tedy uvedeny ve statistických tabulkách. Je

proto dobré vědět, jak v těchto tabulkách číst a jak si pomocí dostupných hodnot odvozovat hodnoty
nedostupné.

- normované normální rozdělení
  - jde o jediné rozdělení pravděpodobnosti U ~ N(0, 1), kde nijak nefigurují stupně volnosti
  - statistické tabulky by tedy mohly mít pouze dva sloupce
    - v prvním je uvedena hodnota 𝑥
    - ve druhém je uveden odpovídající hodnota distribuční funkce 𝛷(𝑥)
  - z prostorových důvodů však tyto tabulky typicky obsahují vyšší množství řádků i sloupců, v nichž
    při výpočtu 𝛷(𝑥)
    - řádek má v záhlaví číslo a
    - sloupec má v záhlaví číslo b
    - pomocí hodnot a, b sestavíme 𝑥 = 𝑎 + 𝑏 U
- někdy ovšem platí 𝑥 = 𝑎 + !88, záleží na tabulkách
    - odpovídající buňka [a, b] pak obsahuje hodnotu 𝛷(𝑥)
    - pokud nenajdeme přesně takové hodnoty 𝑎, 𝑏, které potřebujeme, najdeme nejbližší hodnoty
  - uvažujme například o následujícím kousku tabulky distribuční funkce normovaného normálního
    rozdělení

### Φ 0.05 0.06 0.07

1. 6 0.9505 0.9515 0.9525

1. 7 0.9599 0.9608 0.9616

1. 8 0.9678 0.9686 0.9693

1. 9 0.9744 0.9750 0.9756

    - chceme-li kupříkladu najít hodnotu 𝛷(1.96), povídáme se na
- řádek 1.9
- sloupec 0.06
- 1.96 = 1.9 + 0.06
- v buňce [1.9, 0.06] najdeme hodnotu 𝛷(1.96) = 0.9750
- jinak řečeno, funkce hustoty rozdělení pravděpodobnosti normovaného normálního rozdělení obsahuje
  přibližně 97.5 % pravděpodobnostní masy na intervalu (−∞, 1.96)
  - v případě statistických testů z tabulky spíše chceme vyčíst kvantily
    - chceme najít takové hodnoty 𝑢9 , pro které platí, že interval (−∞, 𝑢9 ) obsahuje 100 ⋅ 𝛼 %
      pravděpodobnostní masy
    - vstupem je tedy hodnota 𝛼 ∈ [0, 1]

    - v takovém případě směřujeme postupně skrze jednotlivé řádky (což je neklesající posloupnost
      hodnot), dokud nenarazíme na buňku, jejíž hodnota je nejbližší požadovanému 𝛼
    - zaznamenáme odpovídající hodnoty
- a v levém záhlaví
- b v horním záhlaví
    - sestavíme hodnotu a + b, která přibližně odpovídá hledanému 𝑢9
  - uvažujme například o následujícím kousku tabulky distribuční funkce normovaného normálního
    rozdělení

### Φ 0.05 0.06 0.07

1. 6 0.9505 0.9515 0.9525

1. 7 0.9599 0.9608 0.9616

1. 8 0.9678 0.9686 0.9693

1. 9 0.9744 0.9750 0.9756

    - řekněme, že chceme najít kvantil 𝑢8.?@A
    - v buňkách tabulky najdeme hodnotu nejbližší hodnotě 0.975
    - najdeme hodnoty a, b v záhlavích
- a = 1.9
- b = 0.06
    - z toho plyne, že 𝑢8.?@A = 1.96, což je hledaný kvantil
  - z prostorových důvodů tabulky typicky neobsahují
    - buňky s hodnotami nižšími než 0.5
    - řádky se záhlavím obsahujícím hodnoty nižší než 0
  - tyto chybějící hodnoty lze dopočítat pomocí vztahů
    - 𝛷(−𝑥) = 1 − 𝛷(𝑥)
    - 𝑢9 = −𝑢!'9
  - například tedy
    - 𝛷(−1.96) = 1 − 𝛷(1.96) = 1 − 0.975 = 0.025
- při výpočtu hodnoty distribuční funkce
    - 𝑢8.8&A = −𝑢8.?@A = −1.96
- při výpočtu kvantilu

- Pearsonovo rozdělení pravděpodobnosti
  - v kontextu Pearsonova rozdělení pravděpodobnosti už nemluvíme o jediné distribuční funkci, neboť
    zde existují různé distribuční funkce pro různé stupně volnosti
  - typicky existují dva druhy tabulek pro Pearsonovo rozdělení
    - tabulka obsahující kvantily
- v řádcích uvádějí počet stupňů volnosti n

- ve sloupcích uvádějí hodnotu p = 1 - 𝛼
- buňky obsahují hodnotu 𝜒 & 5 (𝑛)
  - platí 𝑃 @𝑋 < 𝜒 & 5 (𝑛)A = 𝑝
- tedy pravděpodobnost, že náhodná veličina s Pearsonovým rozdělením pravděpodobnosti s n stupni
  volnosti nabývá hodnoty nižší než tato hodnota v buňce tabulky, je právě p
- vlevo od této hranice je podíl pravděpodobnostní masy roven p
- s těmito tabulkami se pracovalo v MSP a právě k nim jsou vztaženy vzorečky probírané v MSP a
  uvedené v tomto dokumentu
- úsek takové tabulky by mohl být následující

χ2p 0.05 0.95

3 0.352 7.815

4 0.711 9.488

5 1.145 11.070

  - chceme najít hodnotu 𝜒 & 8.?A (4) v tabulce s hodnotami p =1-𝛼
    - podíváme se do sloupce p = 0.95
    - podíváme se do řádku 4
    - 𝜒 & 8.?A (4) = 9.488
- na následujícím obrázku je naznačeno:
  - funkce hustoty rozdělení pravděpodobnosti Pearsonova rozdělení pravděpodobnosti se 4 stupni
    volnosti 𝜒 & (4)
  - hodnota 𝜒 & 8.?A (4) = 9.488 pro tabulku s hodnotami p = 1
    - 𝛼, tedy
    - 𝑝 = 0.95
    - 𝑃)𝑋 < 𝜒 & 8.?A (4)+ = 0.95
    - vlevo od hodnoty 9.488 se nachází 95 % pravděpodobnostní masy

    - tabulka popisující podíl pravděpodobnostní masy vpravo od dané hodnoty
- v řádcích uvádějí počet stupňů volnosti n
- ve sloupcích uvádějí hodnotu 𝛼
- buňky obsahují hodnotu 𝜒 & 9 (𝑛)
  - platí 𝑃)𝑋 > 𝜒 & 9 (𝑛)+ = 𝛼
- tedy pravděpodobnost, že náhodná veličina s Pearsonovým rozdělením pravděpodobnosti s n stupni
  volnosti nabývá hodnoty vyšší než tato hodnota v buňce tabulky, je právě 𝛼
- vpravo od této hranice je podíl pravděpodobnostní masy roven 𝛼
- tyto tabulky se také často používají a často se k nim vztahují vzorečky pro doplňky kritického
  oboru, je tedy potřeba vždy ověřit, s jakými vzorečky a s jakými tabulkami pracujeme
- všechna cizojazyčná youtube videa a různé matematické weby, s nimiž jsem pracoval, když jsem
  studoval toto téma, používají automaticky tento typ tabulek, takže pozor na to, pokud budete
  dohledávat informace mimo MSP přednášky, kde je vše jinak
- úsek takové tabulky by mohl být následující

χ2α 0.95 0.05

3 0.352 7.815

4 0.711 9.488

5 1.145 11.070

  - chceme najít hodnotu 𝜒 & 8.8A (4) v tabulce s hodnotami p =𝛼
    - podíváme se do sloupce α = 0.05
    - podíváme se do řádku 4
    - 𝜒 & 8.8A (4) = 9.488

- na následujícím obrázku je naznačeno:
  - funkce hustoty rozdělení pravděpodobnosti Pearsonova rozdělení pravděpodobnosti se 4 stupni
    volnosti 𝜒 & (4)
  - hodnota 𝜒 & 8.8A (4) = 9.488 pro tabulku s hodnotami 𝛼, tedy
    - 𝛼 = 0.05
    - 𝑃)𝑋 > 𝜒 & 8.8A (4)+ = 0.05
    - vpravo od hodnoty 9.488 se nachází 5 % pravděpodobnostní masy

    - platí 𝜒 &!'9 (𝑛) = 𝜒 & 5 (𝑛)
    - platí 𝜒 & 9 (𝑛) = 𝜒 &!'5 (𝑛)
  - tyto tabulky tedy nebývají tak podrobné co se týče množství hodnot, jež z nich lze vyčíst v
    kontextu jediné distribuční funkce
  - ve sloupcích typicky obsahují následující hodnoty 𝛼/𝑝:
    - 0.995, 0.99, 0.975, 0.95, 0.9, 0.1, 0.05, 0.025, 0.01, 0.005
  - hodnoty v buňkách těchto tabulek jsou vždy kladné
  - pro jeden stupeň volnosti přesně odpovídá 𝑈 & , tedy druhé mocnině normovaného normálního
    rozdělení 𝑈 & ∼ 𝜒 & (1)

- Studentovo rozdělení pravděpodobnosti
  - v kontextu Studentova rozdělení pravděpodobnosti už nemluvíme o jediné distribuční funkci, neboť
    zde existují různé distribuční funkce pro různé stupně volnosti
  - typicky existují dva druhy tabulek pro Pearsonovo rozdělení
    - tabulka obsahující kvantily
- v řádcích uvádějí počet stupňů volnosti n
- ve sloupcích uvádějí hodnotu p = 1 - 𝛼
- buňky obsahují hodnotu 𝑡5 (𝑛)
  - platí 𝑃)𝑋 < 𝑡5 (𝑛)+ = 𝑝
- tedy pravděpodobnost, že náhodná veličina se Studentovým rozdělením pravděpodobnosti s n stupni
  volnosti nabývá hodnoty nižší než tato hodnota v buňce tabulky, je právě p

- vlevo od této hranice je podíl pravděpodobnostní masy roven p
- s těmito tabulkami se pracovalo v MSP a právě k nim jsou vztaženy vzorečky probírané v MSP a
  uvedené v tomto dokumentu
- úsek takové tabulky by mohl být následující

### Sp 0.95 0.975 0.99

1 6.314 12.706 31.821

2 2.920 4.303 6.965

3 2.353 3.182 4.541

  - chceme najít hodnotu 𝑡8.?A (2) v tabulce s hodnotami p = 1-𝛼
    - podíváme se do sloupce p = 0.95
    - podíváme se do řádku 2
    - 𝑡8.?A (2) = 2.920
- na následujícím obrázku je naznačeno:
  - funkce hustoty rozdělení pravděpodobnosti Studentova rozdělení pravděpodobnosti se 2 stupni
    volnosti
  - hodnota 𝑡8.?A (2) = 2.920 pro tabulku s hodnotami p = 1 - 𝛼, tedy
    - 𝑝 = 0.95
    - 𝑃(𝑋 < 𝑡8.?A (2)) = 0.95
    - vlevo od hodnoty 2.920 se nachází 95 % pravděpodobnostní masy

    - tabulka popisující podíl pravděpodobnostní masy vpravo od dané hodnoty
- v řádcích uvádějí počet stupňů volnosti n
- ve sloupcích uvádějí hodnotu 𝛼
- buňky obsahují hodnotu 𝑡9 (𝑛)
  - platí 𝑃(𝑋 > 𝑡9 (𝑛)) = 𝛼
- tedy pravděpodobnost, že náhodná veličina se Studentovým rozdělením pravděpodobnosti s n stupni
  volnosti nabývá hodnoty vyšší než tato hodnota v buňce tabulky, je právě 𝛼
- vpravo od této hranice je podíl pravděpodobnostní masy roven 𝛼
- tyto tabulky se také často používají a často se k nim vztahují vzorečky pro doplňky kritického
  oboru, je tedy potřeba vždy ověřit, s jakými vzorečky a s jakými tabulkami pracujeme
- úsek takové tabulky by mohl být následující

### Sα 0.05 0.025 0.01

1 6.314 12.706 31.821

2 2.920 4.303 6.965

3 2.353 3.182 4.541

  - chceme najít hodnotu 𝑡8.8A (2) v tabulce s hodnotami 𝛼
    - podíváme se do sloupce α = 0.05
    - podíváme se do řádku 2
    - 𝑡8.8A (2) = 2.920
- na následujícím obrázku je naznačeno:
  - funkce hustoty rozdělení pravděpodobnosti Studentova rozdělení pravděpodobnosti se 2 stupni
    volnosti
  - hodnota 𝑡8.8A (2) = 2.920 pro tabulku s hodnotami 𝛼, tedy
    - 𝛼 = 0.05
    - 𝑃(𝑋 > 𝑡8.8A (2)) = 0.05
    - vpravo od hodnoty 2.920 se nachází 5 % pravděpodobnostní masy

  - tyto tabulky tedy nebývají tak podrobné co se týče množství kvantilů, jež z nich lze vyčíst v
    kontextu jediné distribuční funkce
  - ve sloupcích typicky obsahují následující hodnoty 𝛼/𝑝:
    - 0.995, 0.99, 0.975, 0.95, 0.9, nebo
    - 0.1, 0.05, 0.025, 0.01, 0.005
  - typicky se používá jen jedna z těchto možností, neboť rozdělení je symetrické a existují
    převodní vztahy:
    - 𝑡!'9 (𝑛) = −𝑡9 (𝑛)
    - 𝑡!'5 (𝑛) = −𝑡5 (𝑛)
  - jde o deformované normované normální rozdělení
  - pro nekonečné množství stupňů volnosti přesně odpovídá normovanému normálnímu rozdělení
    pravděpodobnosti

- Fisherovo-Snedecorovo rozdělení pravděpodobnosti
  - v kontextu Fisherova-Snedecorova rozdělení pravděpodobnosti už nemluvíme o jediné distribuční
    funkci, neboť zde existují různé distribuční funkce pro různé stupně volnosti
  - ve skutečnosti se tu vždy potýkáme se dvěma hodnotami stupňů volnosti k1, k2
  - jelikož potřebujeme další rozměr, typicky existuje celá tabulka pro jedinou hodnotu 𝛼
  - typicky existují dva druhy tabulek pro Fisherovo-Snedecorovo rozdělení
    - tabulka obsahující kvantily
- ve sloupcích uvádějí počet stupňů volnosti k1
- ve řádcích uvádějí počet stupňů volnosti k2
- celá tabulka je konstruovaná pro jedinou hodnotu p = 1 - 𝛼
- buňky obsahují hodnotu 𝐹5 (𝑘! , 𝑘& )
  - platí 𝑃 @𝑋 < 𝐹5 (𝑘! , 𝑘& )A = 𝑝

- tedy pravděpodobnost, že náhodná veličina s Fisherovým- Snedecorovým rozdělením pravděpodobnosti s
  k1, k2 stupni volnosti nabývá hodnoty nižší než tato hodnota v buňce tabulky, je právě p
- vlevo od této hranice je podíl pravděpodobnostní masy roven p
- s těmito tabulkami se pracovalo v MSP a právě k nim jsou vztaženy vzorečky probírané v MSP a
  uvedené v tomto dokumentu
- úsek takové tabulky by mohl být následující

p = 0.95 3 4 5

3 9.2766 9.1172 9.0135

4 6.5914 6.3882 6.2561

5 5.4095 5.1922 5.0503

  - tabulka pro p = 0.95
  - chceme najít hodnotu 𝐹8.?A (4, 5) v tabulce s hodnotami p =1-𝛼
    - podíváme se do sloupce 4
    - podíváme se do řádku 5
    - 𝐹8.?A (4, 5) = 5.1922
- na následujícím obrázku je naznačeno:
  - funkce hustoty rozdělení pravděpodobnosti Fisherova- Snedecorova rozdělení pravděpodobnosti s k1
    = 4, k2 = 5 stupni volnosti
  - hodnota 𝐹8.?A (4,5) = 5.1922 pro tabulku s hodnotami p = 1 - 𝛼, tedy
    - 𝑝 = 0.95
    - 𝑃(𝑋 < 𝐹8.?A (4,5)) = 0.95
    - vlevo od hodnoty 5.1922 se nachází 95 % pravděpodobnostní masy

    - tabulka popisující podíl pravděpodobnostní masy vpravo od dané hodnoty
- ve sloupcích uvádějí počet stupňů volnosti k1
- ve řádcích uvádějí počet stupňů volnosti k2
- celá tabulka je konstruovaná pro jedinou hodnotu 𝛼
- buňky obsahují hodnotu 𝐹9 (𝑘! , 𝑘& )
  - platí 𝑃)𝑋 > 𝐹9 (𝑘! , 𝑘& )+ = 𝛼
- tedy pravděpodobnost, že náhodná veličina se Studentovým rozdělením pravděpodobnosti s k1, k2
  stupni volnosti nabývá hodnoty vyšší než tato hodnota v buňce tabulky, je právě 𝛼
- vpravo od této hranice je podíl pravděpodobnostní masy roven 𝛼
- tyto tabulky se také často používají a často se k nim vztahují vzorečky pro doplňky kritického
  oboru, je tedy potřeba vždy ověřit, s jakými vzorečky a s jakými tabulkami pracujeme
- úsek takové tabulky by mohl být následující

α = 0.05 3 4 5

3 9.2766 9.1172 9.0135

4 6.5914 6.3882 6.2561

5 5.4095 5.1922 5.0503

  - tabulka pro α = 0.05
  - chceme najít hodnotu 𝐹8.8A (4, 5) v tabulce s hodnotami 𝛼
    - podíváme se do sloupce 4
    - podíváme se do řádku 5
    - 𝐹8.8A (4, 5) = 5.1922
- na následujícím obrázku je naznačeno:
  - funkce hustoty rozdělení pravděpodobnosti Fisherova- Snedecorova rozdělení pravděpodobnosti s k1
    = 4, k2 = 5 stupni volnosti
  - hodnota 𝐹8.8A (4,5) = 5.1922 pro tabulku s hodnotami 𝛼, tedy
    - 𝛼 = 0.05
    - 𝑃(𝑋 > 𝐹8.8A (4,5)) = 0.95
    - vpravo od hodnoty 5.1922 se nachází 5 % pravděpodobnostní masy

  - tyto tabulky tedy nebývají zdaleka tak podrobné co se týče množství hodnot, jež z nich lze
    vyčíst v kontextu jediné distribuční funkce
  - typicky se uvádí tabulky pouze pro následující hodnoty 𝛼/𝑝:
    - 0.1, 0.05, 0.025, 0.01, 0.005
  - pokud potřebujeme hodnoty pro 𝛼 rovno 0.995, 0.99, 0.975, 0.95, 0.9, využijeme převodní vztah !
    - 𝐹: (𝑘! , 𝑘; ) = <

### STD (>E ,>S )

  - uvažujme například o následujícím kousku tabulky kvantilů Fisherova- Snedecorova rozdělení pro 𝛼
    = 0.025

α = 0.025 3 4 5

3 15.4392 15.1010 14.8848

4 9.9792 9.6045 9.3645

5 7.7636 7.3879 7.1464

    - chceme vypočítat 𝐹8.?@A (5, 4), ale nemáme k dispozici tabulku pro α = 0.975 ! !
    - použijeme vztah 𝐹A.BCD (5, 4) = = = 0.1353 <L.LEV (E,D) C.FGCB
- pozor na to, že s k1 se odkazujeme do sloupce, s k2 do řádku, ne naopak

Je třeba vždy dávat pozor na to, zda pracujeme s tabulkami s hodnotami p, nebo s tabulkami s
hodnotami α. Je současně potřeba dávat pozor, se kterými vzorečky pracujeme, protože některé z nich
se vztahují k hodnotám p, jiné k hodnotám α. V MSP je u vzorečků často používán symbol α, ale je u
nich uvedeno slovo kvantil, takže je třeba použít tabulky s hodnotami p.

Pokud v textu najdete chybu, nebudete něčemu rozumět nebo budete mít dojem, že by bylo vhodné něco
doplnit, kontaktujte na discordu uživatele kocotom.
