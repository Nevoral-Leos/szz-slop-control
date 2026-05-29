# Topic 34 Study Guide

- Otázka: Testování statistických hypotéz, chyby I. a II. druhu, síla testu a základní testy
- Primary agent: SZZ MSP Statistics Stochastic
- Primary courses: MSP
- Support courses: SUI, SUR
- Generated from: studentské materiály + lokální mapy zdrojů v `context/`

## Zdrojové Odkazy

- Aktivní studentský soubor: [old-27--msp-bodove-a-intervalove-odhady-parametru-testovani-hypotez-o-parametrech.md](/#/topic/34?file=context%2Fmsp-statistics-stochastic%2Fincoming%2Fstudent-materials%2Fold-27--msp-bodove-a-intervalove-odhady-parametru-testovani-hypotez-o-parametrech.md)
- Původní studentský zdroj: [context/shared/incoming/student-sources/avs_sui_upa_flp_msp_prl_tin-1.pdf](/#/topic/34?file=context%2Fshared%2Fincoming%2Fstudent-sources%2Favs_sui_upa_flp_msp_prl_tin-1.pdf)
- Aktivní studentský soubor: [old-28--msp-vicevyberove-testy-testy-o-rozdeleni-testy-dobre-shody.md](/#/topic/34?file=context%2Fmsp-statistics-stochastic%2Fincoming%2Fstudent-materials%2Fold-28--msp-vicevyberove-testy-testy-o-rozdeleni-testy-dobre-shody.md)
- Původní studentský zdroj: [context/shared/incoming/student-sources/avs_sui_upa_flp_msp_prl_tin-1.pdf](/#/topic/34?file=context%2Fshared%2Fincoming%2Fstudent-sources%2Favs_sui_upa_flp_msp_prl_tin-1.pdf)
- Globální výběr studentských zdrojů: [student-source-selection.md](/#/topic/34?file=context%2Fshared%2Fincoming%2Fstudent-source-selection.md)
- Manifest studentských materiálů: [student-materials manifest](/#/topic/34?file=context%2Fshared%2Fincoming%2Fstudent-materials%2Fmanifest.md)

## Doplnění Z Lokálních Materiálů

- partial: Old estimates plus parameter tests split across current topics 33 and 34.
- partial: Old multi-sample/distribution/goodness-of-fit tests support current topic 34.

### Lokální README Mapy

- Source map: [context/msp-statistics-stochastic/incoming/slides/README.md](/#/topic/34?file=context%2Fmsp-statistics-stochastic%2Fincoming%2Fslides%2FREADME.md)

## Topic 34: Hypothesis Testing

- [MSP_přednáška_7.pdf](/#/topic/34?file=context%2Fmsp-statistics-stochastic%2Fincoming%2Fslides%2FMSP_p%C5%99edn%C3%A1%C5%A1ka_7.pdf): confidence intervals and hypothesis testing.
- [MSP_přednáška_12.pdf](/#/topic/34?file=context%2Fmsp-statistics-stochastic%2Fincoming%2Fslides%2FMSP_p%C5%99edn%C3%A1%C5%A1ka_12.pdf): categorical data, distribution tests, and nonparametric tests.
- [MSP_přednáška_13.pdf](/#/topic/34?file=context%2Fmsp-statistics-stochastic%2Fincoming%2Fslides%2FMSP_p%C5%99edn%C3%A1%C5%A1ka_13.pdf): rank nonparametrics and GLM/logistic-regression intro.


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

### Studentská kostra: old-28

### 50. Vícevýběrové testy, testy o rozdělení, testy dobré shody.

### Klasifikace testů dle počtu výběrů

Nejprve si připomeneme klasifikaci testů na jednovýběrové, dvouvýběrové a vícevýběrové, než se
dostaneme k samotným vícevýběrovým testům. Jednovýběrové a dvouvýběrové testy jsou součástí jiné
otázky. Testy můžeme rozdělit na:

- jednovýběrové
  - máme jeden náhodný výběr X1, X2, …, Xn z nějaké populace
  - tyto náhodné veličiny mají distribuční funkce závislé na stejném parametru d
  - u jednovýběrového testu testujeme tento parametr pomocí realizace výběru
    - Studentův jednovýběrový test
- Xi ~ N(μ, σ2)
- H0 : μ = μ0
  - tedy testujeme střední hodnotu normálního rozdělení na rovnost s konkrétní hodnotou
    - test na rozptyl
- Xi ~ N(μ, σ2)
- H0 : σ2 = σ20
  - tedy testujeme rozptyl normálního rozdělení na rovnost s konkrétní hodnotou
    - Studentův párový test
- (Xi, Yi) ~ N2(μX, μY, σ2X, σ2Y, p)
  - tentokrát máme jeden výběr z dvourozměrného normálního rozdělení
  - jednotlivé elementy jsou provázány nějakým vztahem
    - dvě bytosti ve stejném tanečním páru
    - dva studenti sedící ve stejné lavici pro dvě osoby
    - dva testy psané stejným studentem
  - pro každý element ve dvojici musí být možné určit, zda patří do populace X, nebo do populace Y
    - vyšší a nižší osoba v tanečním páru
    - student sedící vlevo, student sedící vpravo
    - test psaný před obědem, test psaný po obědě
- H0 : μX - μY = μ0
  - tedy testujeme rozdíl středních hodnot dvourozměrného normálního rozdělení na rovnost s
    konkrétní hodnotou
    - test na pravděpodobnost binomického rozdělení
- Xi ~ Bi(1, p)

  - jeden náhodný výběr o velikosti n z binomického rozdělení s parametry (1, p)
  - tedy každá náhodná veličina z daného výběru odpovídá jednomu pokusu
- H0 : p = p0
  - tedy testujeme pravděpodobnost úspěchu pokusu na konkrétní hodnotu p0

- dvouvýběrové
  - máme dva náhodné výběry X1, X2, …, Xn a Y1, Y2, …, Ym z nějakých populací
  - výběry mohou být různě široké
  - náhodné veličiny z prvního výběru mají distribuční funkce závislé na stejném parametru dX
  - náhodné veličiny z druhého výběru mají distribuční funkce závislé na stejném parametru dY
  - u dvouvýběrového testu typicky testujeme tyto parametry proti sobě pomocí realizací výběrů
    - test rovnosti rozptylů (F-test)
- Xi ~ N(μX, σ2X), Yj ~ N(μY, σ2Y)
  - jednotlivé elementy nemusí být provázány žádným vztahem jako v případě jednoho výběru z
    dvourozměrného normálního rozdělení
- H0 : σ X = σ2Y 2

  - tedy testujeme rovnost rozptylů obou normálních rozdělení
    - Studentův dvouvýběrový test při rovnosti rozptylů
- Xi ~ N(μX, σ2X), Yj ~ N(μY, σ2Y)
  - jednotlivé elementy nemusí být provázány žádným vztahem jako v případě jednoho výběru z
    dvourozměrného normálního rozdělení
- předpoklad: σ2X = σ2Y
  - lze otestovat pomocí F-testu
- H0 : μX - μY = μ0
  - tedy testujeme rozdíl středních hodnot dvou výběrů z normálních rozdělení na rovnost s konkrétní
    hodnotou
    - Studentův dvouvýběrový test při různých rozptylech
- Xi ~ N(μX, σ2X), Yj ~ N(μY, σ2Y)
  - jednotlivé elementy nemusí být provázány žádným vztahem jako v případě jednoho výběru z
    dvourozměrného normálního rozdělení
- předpoklad: σ2X ≠ σ2Y
  - lze otestovat pomocí F-testu
- H0 : μX - μY = μ0
  - tedy testujeme rozdíl středních hodnot dvou výběrů z normálních rozdělení na rovnost s konkrétní
    hodnotou

- vícevýběrové
  - máme více než dva náhodné výběry
  - výběry mohou být po různých dvojicích různě široké
  - faktor
    - statistický znak ovlivňující měřenou veličinu
    - typicky kvalitativní znak
- specializace studenta na magisterském programu (pracujeme s více než dvěma specializacemi)
- učebna, v níž student psal test (máme více než dvě učebny)
    - lze provádět
- jednofaktorové testy
  - rozdělíme prvky do populací dle hodnoty daného faktoru
    - populace studentů v různých magisterských programech
  - pokud faktor nabývá pouze dvou hodnot, provádíme dvouvýběrový test
    - jsou pouze dva magisterské programy
  - jinak použijeme typicky ANOVU
- vícefaktorové testy
  - roli zde hraje více faktorů současně
    - současně zkoumáme specializaci studenta a učebnu, v níž psal test
  - vícevýběrové testy teoreticky lze provádět pomocí
    - opakovaného provádění dvouvýběrového testu
- máme k výběrů a k neznámých parametrů
- například parametry 𝜎 !" , 𝜎 ! ! , 𝜎 ! # , ⋯ , 𝜎 ! $ normálního rozdělení
- chceme-li ověřit hypotézu 𝐻% ∶ 𝜎 !" = 𝜎 ! ! = ⋯ = 𝜎 ! $ proti alternativní hypotéze 𝐻& ∶ ∃𝑖, 𝑗 ≤ 𝑘
  ∈ ℕ' ∶ 𝑖 ≠ 𝑗 ∧ 𝜎 ! ( ≠ 𝜎 !) $ $!* $
- mohli bychom provést ! = ! F-testů pro parametry 𝜎 ! ( , 𝜎 !) , kde 𝑖 ≠ 𝑗 s nulovými hypotézami 𝐻%
  ∶ 𝜎 ! ( = 𝜎 !) proti alternativním hypotézám 𝐻& ∶ 𝜎 ! ( ≠ 𝜎 !)
  - máme-li například 4 specializace NMAT, NVIZ, NMAL,

### NSEN, provedeme postupně

    - F-test pro NMAT a NVIZ
    - F-test pro NMAT a NMAL
    - F-test pro NMAT a NSEN
    - F-test pro NVIZ a NMAL
    - F-test pro NVIZ a NSEN
    - F-test pro NMAL a NSEN , ,! * ,
    - tedy ! = ! = 6 dvouvýběrových F-testů

- pokud provádíme každý test na hladině významnosti 𝛼, pak celková chyba prvního druhu všech testů
  dohromady činí !" #!

### 𝐴 = 1 − (1 − 𝛼) "

  - pro obvyklé 𝛼 = 0.05 to odpovídá
    - celkové chybě A = 0.1426 při k = 3, kdy provádíme testy tří dvojic
    - celkové chybě A = 0.2649 při k = 4, kdy provádíme testy šesti dvojic
    - celkové chybě A = 0.4013 při k = 5, kdy provádíme testy deseti dvojic
    - celkové chybě A = 0.9 při k = 10, kdy provádíme testy 45 dvojic
  - jde o nepřijatelně veliké chyby
- další možností je napevno zvolit celkovou chybu A pro daných k parametrů a odvodit hladinu
  významnosti pro dílčí testy 2⋅𝑙𝑛(1−𝐴) 2
- po odvození získáme 𝛼 = 1 −𝑒 𝑘 −𝑘
  - pro volbu 𝐴 = 0.05 to odpovídá
    - dílčí chybě α = 0.0170 při k = 3, kdy provádíme testy tří dvojic
    - dílčí chybě α = 0.0085 při k = 4, kdy provádíme testy šesti dvojic
    - dílčí chybě α = 0.0051 při k = 5, kdy provádíme testy deseti dvojic
    - dílčí chybě α = 0.0011 při k = 10, kdy provádíme testy 45 dvojic
  - při takto nízkých hodnotách α ovšem velmi významně roste chyba druhého druhu β
- nepříliš vhodné, neefektivní

    - vícevýběrových metod
- ANOVA
  - testování rovnosti středních hodnot I výběrů z normálního rozdělení
- Bartlettův test
  - testování rovnosti rozptylů I výběrů z normálního rozdělení
- Scheffeho metoda
  - nalezení dvojice výběrů s různými středními hodnotami mezi I výběry s normálním rozdělením

### Vícevýběrové testy

Pro práci s více náhodnými výběry zavedeme určitou notaci, kterou rovnou demonstrujeme na
následujícím příkladu náhodných výběrů a jejich realizací:

1 2 3 4

X x1 = 5 x2 = 1 x3 = 4

### Y y1 = 2 y2 = 9

Z z1 = 1 z2 = 1 z3 = 4 z4 = 10

### Zde máme tři náhodné výběry

- X1, X2, X3
- Y1, Y2
- Z1, Z2, Z3, Z4

Všimněme si, že výběry jsou různě široké. V tabulce jsou uvedeny realizace těchto výběrů.

### Zavádíme následující notaci

- I
  - počet náhodných výběrů
    - v našem příkladu I = 3, neboť máme tři náhodné výběry
- X1, X2, X3
- Y1, Y2
- Z1, Z2, Z3, Z4
- 𝑋(,) (resp. 𝑥(,) )
  - jde o j. náhodnou veličinu v i. náhodném výběru (resp. o realizaci j. náhodné veličiny v i.
    náhodném výběru)
    - v našem příkladu
- X3,2 = Z2
- x3,2 = z2 = 1
- ni
  - velikost i. náhodného výběru
    - v našem příkladu
- n1 = 3
- n2 = 2
- n3 = 4
  - pracujeme s hodnotami 𝑛" , 𝑛! , ⋯ , 𝑛.
- n

  - počet všech náhodných veličin, suma velikostí všech výběrů
  - 𝑛 = ∑!"#$ 𝑛"
    - v našem příkladu n = n1 + n2 + n3 = 9
- 𝑋(,∘ (resp. 𝑥(,∘ )
  - suma náhodných veličin i. náhodného výběru (resp. suma realizací náhodných veličin i. náhodného
    výběru) '
  - 𝑋",∘ = ∑(#$ !

### 𝑋",(

'!
  - 𝑥",∘ = ∑(#$ 𝑥",(
    - v našem příkladu
- 𝑥",∘ = 5 + 1 + 4 = 10
- 𝑥!,∘ = 2 + 9 = 11
- 𝑥#,∘ = 1 + 1 + 4 + 10 = 16
- 𝑋(,∘ (resp. 𝑥(,∘ )
  - výběrový průměr i. náhodného výběru (resp. realizace výběrového průměru i. náhodného výběru) ) $
    '
    - 𝑋",∘ = '!,∘ = ' ⋅ ∑(#$ !

### 𝑋",(

! ! * $ '
    - 𝑥",∘ = '!,∘ = ' ⋅ ∑(#$ ! 𝑥",( ! !
- v našem příkladu 0'"', "%
  - 𝑥",∘ = = # # !'1 ""
  - 𝑥!,∘ = = ! ! " ' " ' , ' "%
  - 𝑥#,∘ = = 4 ,
- 𝑋∘,∘ (resp. 𝑥∘,∘ )
  - suma náhodných veličin všech výběrů (resp. suma realizací náhodných veličin všech výběrů) 3"
  - 𝑋∘,∘ = ∑.(2" 𝑋(,∘ = ∑.(2" ∑)2" 𝑋(,)
  - 𝑥∘,∘ = ∑.(2" 𝑥(,∘ = ∑.(2" ∑3)2" " 𝑥(,)
    - v našem příkladu
- 𝑥∘,∘ = 𝑥",∘ + 𝑥!,∘ + 𝑥#,∘ = 10 + 11 + 16 = 37
- 𝑋∘,∘ (resp. 𝑥∘,∘ )
  - celkový výběrový průměr (resp. realizace celkového výběrového průměru) " "
  - 𝑋∘,∘ = 3 ∑.(2" 𝑋(,∘ = 3 ∑.(2" ∑3)2" "

### 𝑋(,)

  - vytvoříme jeden soubor z realizací všech náhodných veličin všech výběrů a nad ním provedeme
    průměr " "
  - 𝑥∘,∘ = 3 ∑.(2" 𝑥(,∘ = 3 ∑.(2" ∑3)2" " 𝑥(,)
    - v našem příkladu "% ' "" ' "4 #5
- 𝑥∘,∘ = = 1 1
- 𝑆6 (resp. 𝑠6 )
  - celková variabilita výběrů (reps. realizace celkové variability výběrů)

!
  - 𝑆6 = ∑.(2" ∑3)2" "

### D𝑋(,) − 𝑋∘,∘ F

  - veškeré realizace sloučíme do jednoho souboru a najdeme jeho variabilitu (tzn. jako kdybychom
    počítali rozptyl, ovšem získanou sumu ničím nedělíme) !
  - 𝑠6 = ∑.(2" ∑3)2" "

### D𝑥(,) − 𝑥∘,∘ F

    - v našem příkladu #5 ! #5 ! #5 ! #5 ! #5 !
- 𝑠6 = G1 − 1 H + G4 − 1 H + G5 − 1 H + G2 − 1 H + G9 − 1 H + 37 ! 37 ! 37 ! 37 ! 836 + I1 − J + I1
  − J + I4 − J + I10 − J = 9 9 9 9 9
- 𝑆& (resp. 𝑠& )
  - variabilita mezi výběry (resp. realizace variability mezi výběry)
  - spočteme variabilitu daného výběru vůči celkovému průměru pro každý výběr a tyto hodnoty sčítáme
    !
  - 𝑆& = ∑.(2" 𝑛( ⋅ D𝑋(,∘ − 𝑋∘,∘ F !
  - 𝑠& = ∑.(2" 𝑛( ⋅ D𝑥(,∘ − 𝑥∘,∘ F
    - v našem příkladu "% #5 ! "" #5 ! #5 ! "%#
- 𝑠& = 3 ⋅ G # − 1 H + 2 ⋅ G ! − 1 H + 4 ⋅ G4 − 1 H = "7
- 𝑆8 (resp. 𝑠8 )
  - součet variabilit uvnitř výběrů (resp. realizace součtu variabilit uvnitř výběrů)
  - pro každý výběr spočítáme variabilitu a tyto variability sečteme !
  - 𝑆8 = ∑.(2" ∑3)2" "

### D𝑋(,) − 𝑋(,∘ F

!
  - 𝑠8 = ∑.(2" ∑3)2" "

### D𝑥(,) − 𝑥(,∘ F

  - platí 𝑠8 = 𝑠6 − 𝑠&
    - v našem příkladu "% ! "% ! "% ! "" ! "" !
- 𝑠8 = G1 − # H + G4 − # H + G5 − # H + G2 − ! H + G9 − ! H + 523 +(1 − 4)! + (1 − 4)! + (4 − 4)! +
  (10 − 4)! = 6 74# "%# 0!#
- 𝑠8 = 𝑠6 − 𝑠& = − = 1 "7 4
- 𝑆 ! (,∘ (resp. 𝑠 ! (,∘ )
  - výběrový rozptyl i. náhodného výběru (resp. realizace výběrového rozptylu i. náhodného výběru) "
    3 !
  - 𝑆 ! (,∘ = 3 *" ⋅ ∑)2" "

### D𝑋(,) − 𝑋(,∘ F

" ! " 3 !
  - 𝑠 (,∘ = 3 *" ⋅ ∑)2" "

### D𝑥(,) − 𝑥(,∘ F

"
    - v našem příkladu " !0 ,1 , "#
- 𝑠 !",∘ = ! ⋅ G 1 + 1 + 1H = # ,1 ,1 ,1
- 𝑠 ! !,∘ = 1 ⋅ G + H= , , ! ! "
- 𝑠 #,∘ = # ⋅ (9 + 9 + 0 + 36) = 18 ! !
- 𝑆 ∘,∘ (resp. 𝑠 ∘,∘ )

  - součet variability uvnitř výběrů dělený n - I
  - nejde o celkový rozptyl ve všech souborech současně, neboť ve vzorci pro 𝑆 ! (,∘ se vztahujeme
    vždy k odpovídajícímu 𝑋(,∘ dané skupiny 9 "
  - 𝑆 ! ∘,∘ = 3*. # = 3*. ⋅ ∑.(2" (𝑛( − 1)𝑆 ! (,∘ : "
  - 𝑠 ! ∘,∘ = 3*. # = 3*. ⋅ ∑.(2" (𝑛( − 1)𝑠 ! (,∘
    - v našem příkladu " "# ,1 0!#
- 𝑠 ! ∘,∘ = 4 ⋅ G2 ⋅ # + ! + 3 ⋅ 18H = #4 $!% 0!#
- 𝑠 ! ∘,∘ = 4& = #4

### Řešíme následující vícevýběrové metody

- Bartlettův test
  - Bartlettův test je test rovnosti rozptylů (test homoskedasticity) normálního rozdělení
  - mějme I náhodných výběrů z normálního rozdělení s velikostmi 𝑛" , 𝑛! , ⋯ , 𝑛.
  - ke konkrétní náhodné veličině (resp. k její realizaci) se budeme odkazovat pomocí notace 𝑋(,)
    (resp. 𝑥(,) )
    - jde o j. náhodnou veličinu v i. náhodném výběru (resp. o realizaci j. náhodné veličiny v i.
      náhodném výběru)
  - máme tedy I rozptylů 𝜎 !" , 𝜎 ! ! , ⋯ , 𝜎 ! .
  - 𝐻% ∶ 𝜎 !" = 𝜎 ! ! = ⋯ = 𝜎 ! .
  - 𝐻& ∶ ∃𝑖, 𝑗 ∈ ℕ' ∶ 𝜎 ! ( ≠ 𝜎 !)
  - rovnost rozptylů je podmínka, bez níž nelze provádět ANOVU, proto je třeba provést Bartlettův
    test před provedením ANOVY
  - pro test potřebujeme hodnoty " 3 !
    - 𝑠 ! (,∘ = 3 *" ⋅ ∑)2" "

### D𝑥(,) − 𝑥(,∘ F

"
- výběrový rozptyl každého náhodného výběru :# "
    - 𝑠 ! ∘,∘ = = ⋅ ∑.(2" (𝑛( − 1)𝑠 ! (,∘ 3*. 3*.
- součet variabilit uvnitř výběrů dělený n - I $ $ $
    - 𝐶 =1+ ⋅ &∑(+,$ − ) %⋅(()$) -+ )$ -)(
- pomocná hodnota (nebudeme zdůvodňovat) $ (
    - 𝐵 = ⋅ &(𝑛 − 𝐼 ) ⋅𝑙𝑛 0𝑠 / ∘,∘ 2 − ∑+,$ (𝑛+ − 1) ⋅𝑙𝑛 0𝑠 / +,∘ 2) .
- testovací kritérion Bartlettova testu !
    - 𝜒 "*; (𝐼 − 1)
- (1 − 𝛼)-kvantil Pearsonova rozdělení pravděpodobnosti s I - 1 stupni volnosti
  - testovací kritérion je hodnota B

  - doplněk kritického oboru je zde interval Q0; 𝜒 !"*; (𝐼 − 1)S
  - pokud 𝐵 ∈ Q0; 𝜒 !"*; (𝐼 − 1)S, nulovou hypotézu nezamítáme, spíše se přikláníme k rovnosti
    rozptylů
  - pokud 𝐵 ∉ Q0; 𝜒 !"*; (𝐼 − 1)S, nulovou hypotézu zamítáme, přijímáme alternativní hypotézu o
    nerovnosti rozptylů
  - v rámci příkladu
    - uvažujme o následujících datech

1 2 3 4

X x1 = 5 x2 = 1 x3 = 4

### Y y1 = 2 y2 = 9

Z z1 = 1 z2 = 1 z3 = 4 z4 = 10

    - stanovme 𝐻% ∶ 𝜎 !< = 𝜎 ! = = 𝜎 ! > proti 𝐻& : ∃𝑖, 𝑗 ∈ {𝑋, 𝑌, 𝑍} ∶ 𝜎 ! ( ≠ 𝜎 !)
    - volíme 𝛼 = 0.05
    - počítáme hodnoty " !0 ,1 , "#
- 𝑠 !",∘ = ! ⋅ G 1 + 1 + 1H = # ,1 ,1 ,1
- 𝑠 ! !,∘ = 1 ⋅ G , + , H = ! "
- 𝑠 ! #,∘ = # ⋅ (9 + 9 + 0 + 36) = 18 " "# ,1 0!#
- 𝑠 ! ∘,∘ = 4 ⋅ G2 ⋅ # + ! + 3 ⋅ 18H = #4 " " " " !#
- 𝐶 = 1 + 4 ⋅ G! + 1 + # − 4H = "7

13 49 ⋅ \6 ⋅𝑙𝑛 G H − ]2 ⋅𝑙𝑛 G H +𝑙𝑛 G H + 3 ⋅ "7 0!#
- 𝐵= !# #4 3 2

𝑙𝑛 D18F^_ = 0.9813
- 𝜒 ! %.10 (2) = 5.991
- 𝑊%.10 = [0, 5.991]
    - 0.9813 ∈ [0, 5.991], tedy nulovou hypotézu o rovnosti rozptylů nezamítáme

- jednofaktorová ANOVA
  - mějme 1 faktor A, který nabývá různých kvalitativních hodnot A1, A2, …, AI, I > 2
    - např. faktor specializace studia, jednotlivé kvantitativní hodnoty jsou pak názvy specializací
  - náhodná veličina Xi popisuje kvalitativní hodnotu Ai faktoru A
  - náhodné veličiny 𝑋" , 𝑋! , ⋯ , 𝑋. jsou po různých dvojicích nazávislé
  - náhodné veličiny 𝑋( mají normální rozdělení 𝑋( ∼ 𝑁(𝜇( , 𝜎 ! ( )

    - slušelo by se tedy pomocí testů o rozdělení provést test na normální rozdělení, ovšem u tohoto
      testu se lze bez takového testu obejít
  - opět takto můžeme sestavit I náhodných výběrů typu 𝑋(," , 𝑋(,! , ⋯ , 𝑋(,3" s velikostmi 𝑛" , 𝑛!
    , ⋯ , 𝑛.
  - máme tedy I středních hodnot 𝜇" , 𝜇! , ⋯ , 𝜇.
  - máme tedy I rozptylů 𝜎 !" , 𝜎 ! ! , ⋯ , 𝜎 ! .
  - nutným předpokladem je rovnost rozptylů 𝜎 !" , 𝜎 ! ! , ⋯ , 𝜎 ! .
    - 𝜎 !" = 𝜎 ! ! = ⋯ = 𝜎 ! .
    - lze ověřit pomocí Bartlettova testu
  - u jednofaktorové ANOVY zavádíme nulovou hypotézu 𝐻% ∶ 𝜇" = 𝜇! = ⋯ = 𝜇.
    - testujeme rovnost středních hodnot za předpokladu normality, rovnosti rozptylů a nezávislosti
      náhodných veličin
    - testujeme, že žádné dvě střední hodnoty různých náhodných veličin se statisticky významně
      neliší
  - alternativní hypotéza 𝐻& ∶ ∃𝑖, 𝑗 ∶ 𝜇( ≠ 𝜇)
    - mezi náhodnými veličinami s normálním rozdělením jsou takové dvě, jejichž střední hodnoty se
      statisticky významně liší
  - lze také předpokládat, že 𝑋(,) = 𝜇 + 𝛼( + 𝐸(,) , kde
    - 𝛼( je příspěvek i. znaku k náhodné veličině 𝑋(,)
- hodnota, která v nějaké míře přispívá k hodnotě 𝑋(,) , způsobuje vychýlení od předpokládané
  střední hodnoty 𝜇, kde 𝜇 = 𝜇" = 𝜇! = ⋯ = 𝜇. v případě rovnosti středních hodnot
- mohli bychom tedy stanovit i 𝐻% ∶ 𝛼" = 𝛼! = ⋯ = 𝛼. = 0 jako nulovou hypotézu, tedy že jednotlivé
  příspěvky jsou nulové, žádný není dost významně velký na to, aby nás odchýlil od společné střední
  hodnoty 𝜇
- alternativní hypotéza by pak měla tvar 𝐻& ∶ ∃𝑖 ∶ 𝛼( ≠ 0, tedy že střední hodnota i. znaku se
  významně liší od ostatních, neboť příspěvek tohoto znaku je významný (nenulový)
    - 𝐸(,) je chyba řídící se normálním rozdělením 𝐸(,) ∼ 𝑁(0, 𝜎 ! )
  - spočteme realizace statistik podrobněji popsaných výše
    - 𝑠6 !
- 𝑠6 = ∑.(2" ∑3)2" "

### D𝑥(,) − 𝑥∘,∘ F

    - 𝑠& !
- 𝑠& = ∑.(2" 𝑛( ⋅ D𝑥(,∘ − 𝑥∘,∘ F
    - 𝑠8 !
- 𝑠8 = ∑.(2" ∑3)2" "

### D𝑥(,) − 𝑥(,∘ F

,- ./0
  - testovací kritérion 𝑓 = ,1 2/.

  - najděme tabulkovou hodnotu 𝐹"*; (𝐼 − 1, 𝑛 − 𝐼), což je (1 − 𝛼)-kvantil Fisherova- Snedecorova
    rozdělení pravděpodobnosti s 𝑘" = 𝐼 − 1 a 𝑘! = 𝑛 − 𝐼 stupni volnosti
  - doplněk kritického oboru 𝑊; = [0, 𝐹"*; (𝐼 − 1, 𝑛 − 𝐼)]
  - pokud tedy 𝑓 ∈ 𝑊; , pak nezamítáme nulovou hypotézu o rovnosti středních hodnot
  - pokud 𝑓 ∉ 𝑊; , pak zamítáme nulovou hypotézu o rovnosti středních hodnot a přijímáme
    alternativní hypotézu, že některé dvě střední hodnoty jsou statisticky významně různé
  - příklad
    - v muzeu se odehrávají tři komentované prohlídky denně, konkrétně ráno, odpoledne a o půlnoci
    - návštěvníci do návštěvní knihy píší bodové hodnocení dle toho, jak kvalitní jim komentář
      průvodce připadal
    - během jednoho dne byly nasbírány následující údaje

1 2 3 4

ráno x1 = 5 x2 = 1 x3 = 4

odpoledne y1 = 2 y2 = 9

půlnoc z1 = 1 z2 = 1 z3 = 4 z4 = 10

- náš jeden faktor denního období prohlídky zde nabývá tří kvalitativních hodnot:
  - ráno, odpoledne, půlnoc
    - předpokládáme normalitu a nezávislost dat
    - testujeme rovnost rozptylů
- viz pasáž o testu rovnosti rozptylů, kde je v rámci příkladu s kladným výsledkem testována rovnost
  rozptylů těchto dat
    - volíme 𝛼 = 0.05
    - při ručním výpočtu ANOVY si pro pohodlnost typicky sestavíme následující tabulky:
- počty hodnot, sumy řádků, celková suma hodnot, druhé mocniny celkových sum hodnot, druhé mocniny
  celkových sum hodnot děleny počty hodnot

sumy 1 2 3 4 𝛴 𝛴! ni 𝛴! 𝑛(

ráno 5 1 4 10 100 3 33.3

odpoledne 2 9 11 121 2 60.5

půlnoc 1 1 4 10 16 256 4 64

𝛴 8 11 8 10 37 477 9 157.8

- druhé mocniny hodnot, sumy druhých mocnin řádků, celková suma druhých mocnin

druhé 1 2 3 4 𝛴 mocniny

ráno 25 1 16 42

odpoledne 4 81 85

půlnoc 1 1 16 100 118

### 𝛴 30 83 32 100 245

- nyní lze spočítat !
  - 𝑠6 = ∑.(2" ∑3)2" "

### D𝑥(,) − 𝑥∘,∘ F = ∑.(2" ∑3)2"

" 𝑥 ! (,) − ! @A∘,∘ B #5! 7#4 = 245 − = 3 1 1 ! ! ! @A",∘ B @A∘,∘ B
  - 𝑠& = ∑.(2" 𝑛( ⋅ D𝑥(,∘ − 𝑥∘,∘ F = ∑.(2" 3" − 3 = #5! "%# 157.83 − 1 = "7 7#4 "%# 0!#
  - 𝑠8 = 𝑠6 − 𝑠& = 1 − "7 = 4
- testové kritérion a doplněk kritického oboru ,- 034 ./0 45 $7%
  - 𝑓 = ,1 = 674 = 8/% 2/. 45
  - 𝐹"*; (𝐼 − 1, 𝑛 − 𝐼) = 𝐹%.10 (2,6) = 5.1433
  - 𝑊%.10 = [0, 𝐹"*; (𝐼 − 1, 𝑛 − 𝐼)] = [0, 5.1433]
- jelikož 𝑓 ∈ 𝑊%.%0 , nezamítáme nulovou hypotézu o rovnosti středních hodnot

- Scheffeho metoda (Post Host analýza)
  - zamítneme-li u ANOVY nulovou hypotézu 𝐻% ∶ 𝜇" = 𝜇! = ⋯ = 𝜇. , přijímáme alternativní hypotézu 𝐻&
    ∶ ∃𝑖, 𝑗 ∶ 𝜇( ≠ 𝜇)
  - alternativní hypotéza neříká nic o tom, která konkrétní dvojice středních hodnot se výrazně liší
  - Scheffeho metoda slouží k nalezení indexů i, j, kde 𝜇( ≠ 𝜇)
  - postupně vybíráme dvojice indexů a testujeme, zda 𝜇( ≠ 𝜇)
  - nulová hypotéza 𝐻% ∶ 𝜇( = 𝜇)

  - alternativní hypotéza 𝐻& ∶ 𝜇( ≠ 𝜇)
  - potřebujeme hodnoty
    - 𝑥(,∘ , 𝑥),∘
    - 𝑛, 𝐼, 𝑛( , 𝑛)
    - 𝑠8
    - 𝐹"*; (𝐼 − 1, 𝑛 − 𝐼)
  - testovací kritétion 7 89+,∘ /9:,∘ ;

### ./0 -+ ⋅-

    - 𝑓= ,1 ⋅ ?- : - @

### 2/. +

  - doplněk kritického oboru
    - 𝑊; = [0, 𝐹"*; (𝐼 − 1, 𝑛 − 𝐼)]
  - příklad
    - mějme opět hodnocení prohlídky muzea v různých denních obdobích

1 2 3 4 5

ráno 1 2 5 4 4

odpoledne 9 4 5 8 7

půlnoc 5 3 6 7 4

    - pokud bychom provedli ANOVU, zamítli bychom nulovou hypotézu a přijali bychom alternativní
      hypotézu 𝐻& ∶ ∃𝑖, 𝑗 ∶ 𝜇( ≠ 𝜇)
    - řekněme, že X1 popisuje ráno, X2 odpoledne, X3 půlnoc
    - volíme 𝛼 = 0.05
    - pro Scheffeho test potřebujeme následující hodnoty:
- 𝑥",∘ "'!'0',', "4
  - 𝑥",∘ = 0 = 0
- 𝑥!,∘ 1','0'7'5 ##
  - 𝑥!,∘ = 0 = 0
- 𝑥#,∘ 0'#'4'5', !0
  - 𝑥#,∘ = 0 = 0 =5
- 𝐼, 𝑛, 𝑛" , 𝑛! , 𝑛#
  - 𝐼=3
  - 𝑛 = 15
  - 𝑛" = 𝑛! = 𝑛# = 5 ! 0, 74
- 𝑠8 = ∑.(2" ∑3)2" " D𝑥(,) − 𝑥(,∘ F = 0 + 0 + 10 = 38
- 𝐹"*; (𝐼 − 1, 𝑛 − 𝐼) = 𝐹%.10 (2,12) = 3.8853
    - 𝑊%.%0 = [0, 𝐹%.10 (2,12)] = [0, 3.8853]

    - volíme různé nulové hypotézy pro různé dvojice hodnot
- 𝐻% ∶ 𝜇" = 𝜇! 7 05 44 7 <90,∘ /97,∘ = 86/6;
      - ⋅- 8⋅8
  - 𝑓= ./0 ,1 ⋅ &- 0: -7 ) = 7 4> ⋅ &8 : 8) = 2/. 0 7 07 ;<= $>7 745
  - ∉ [0, 3.8853], tedy zamítáme nulovou hypotézu 𝐻% ∶ "1% 𝜇" = 𝜇!
  - přijímáme alternativní hypotézu 𝐻& ∶ 𝜇" ≠ 𝜇!
- 𝐻% ∶ 𝜇" = 𝜇# 7 05 7 <90,∘ /94,∘ = 8 6 /6;
      - ⋅- 8⋅8
  - 𝑓= ./0 ,1 ⋅ &- 0: -4 ) = 7 4> ⋅ &8 : 8 ) = 2/. 0 4 07 /?% $>7 !,#
  - "1% ∈ [0, 3.8853], tedy nezamítáme nulovou hypotézu

### 𝐻% ∶ 𝜇" = 𝜇#

- 𝐻% ∶ 𝜇! = 𝜇# 7 44 7 <97,∘ /94,∘ = 8 6 /6;
      - ⋅- 8⋅8
  - 𝑓= ./0 ,1 ⋅ &- 7: -4 ) = 7 4> ⋅ &8 : 8 ) = 2/. 7 4 07 >< >8 14
  - 10 ∈ [0, 3.8853], tedy nezamítáme nulovou hypotézu 𝐻% ∶ 𝜇! = 𝜇#
    - zjistili jsme, že střední hodnoty hodnocení v případě ranních a odpoledních prohlídek se
      významně liší

- další metody Post Host analýzy
  - k nalezení kontrastní dvojice lze přistupovat i jinak
  - místo Scheffeho metody lze bez problémů využít Studentův dvouvýběrový test
  - rovnost rozptylů je předpoklad ANOVY, tedy zde již není nutné testovat
  - provedeme tedy variantu Studentova dvouvýběrového testu pro stejné rozptyly

- dvoufaktorová ANOVA
  - předtím jsme pracovali s jediným faktorem (např. denní období prohlídky muzea)
  - nyní budou existovat dva faktory současně (např. denní období prohlídky muzea a věková kategorie
    návštěvníka)

  - v tabulkovém vyjádření typicky řádky představují hodnoty jednoho faktoru, sloupce hodnoty
    druhého faktoru a jednotlivé buňky obsahují hodnoty (jedna buňka může obsahovat vyšší množství
    hodnot)
  - dvoufaktorová ANOVA je vyvážená, pokud každá buňka tabulky obsahuje stejné množství hodnot P
    - P=1
- dvoufaktorová ANOVA bez opakování
    - P>1
- dvoufaktorová ANOVA s opakováním
  - počet kvalitativních hodnot prvního faktoru označujeme 𝐼
  - počet kvalitativních hodnot druhého faktoru označujeme 𝐽
  - v případě vyvážené dvoufaktorové ANOVY je v tabulce 𝑁 = 𝐼 ⋅ 𝐽 ⋅ 𝑃 datových jednotek
  - interakce
    - můžeme provádět dvoufaktorovou ANOVU s interakcí a bez interakce
    - bez interakce
- jednotlivé faktory na sobě vzájemně nezávisí
- 𝑋(,),C = 𝜇 + 𝛼( + 𝛽) + 𝐸(,),C
  - 𝛼( je příspěvek i. znaku prvního faktoru
  - 𝛽) je příspěvek j. znaku druhého faktoru
  - 𝐸(,),C je chyba, která se řídí normálním rozdělením

### 𝐸(,),C ~ 𝑁(0, 𝜎 ! )

- lze testovat
  - rovnost středních hodnot přes první faktor
    - 𝐻% ∶ 𝛼" = 𝛼! = ⋯ = 𝛼. = 0
    - 𝐻& ∶ ∃𝑖 ∶ 𝛼( ≠ 0
  - rovnost středních hodnot přes druhý faktor
    - 𝐻% ∶ 𝛽" = 𝛽! = ⋯ = 𝛽D = 0
    - 𝐻& ∶ ∃𝑗 ∶ 𝛽) ≠ 0
    - s interakcí
- jednotlivé faktory na sobě vzájemně závisí
- 𝑋(,),C = 𝜇 + 𝛼( + 𝛽) + 𝜆(,) + 𝐸(,),C
  - 𝛼( je příspěvek i. znaku prvního faktoru
  - 𝛽) je příspěvek j. znaku druhého faktoru
  - 𝜆(,) je příspěvek interakce i. znaku prvního faktoru a j. znaku druhého faktoru
  - 𝐸(,),C je chyba, která se řídí normálním rozdělením

### 𝐸(,),C ~ 𝑁(0, 𝜎 ! )

- lze testovat
  - rovnost středních hodnot přes první faktor
    - 𝐻% ∶ 𝛼" = 𝛼! = ⋯ = 𝛼. = 0
    - 𝐻& ∶ ∃𝑖 ∶ 𝛼( ≠ 0
  - rovnost středních hodnot přes druhý faktor

    - 𝐻% ∶ 𝛽" = 𝛽! = ⋯ = 𝛽D = 0
    - 𝐻& ∶ ∃𝑗 ∶ 𝛽) ≠ 0
  - neexistenci interakce
    - 𝐻% ∶ 𝜆"," = ⋯ = 𝜆.,D = 0
    - 𝐻& ∶ ∃𝑖, 𝑗 ∶ 𝜆(,) ≠ 0
  - příklad

P=3 ráno odpoledne půlnoc

obstarožní 1, 3, 2 7, 5, 1 8, 4, 3

mladý 9, 7, 6 4, 9, 7 2, 1, 5

    - faktory
- denní období, 𝐼 = 3 kvalitativní hodnoty
  - ráno
  - odpoledne
  - půlnoc
- věková kategorie, 𝐽 = 2 kvalitativní hodnoty
  - mladý
  - obstarožní
    - vyvážené, každá buňka obsahuje 𝑃 = 3 hodnoty
    - 𝑁 = 𝐼 ⋅ 𝐽 ⋅ 𝑃 = 18 datových jednotek
    - první faktor zde bude popsán sloupci, druhý řádky
    - lze testovat
- zda se střední hodnoty napříč faktorem denního období shodují
- zda se střední hodnoty napříč faktorem věkové katerogie shodují
- zda neexistuje interakce mezi věkem a denním obdobím
  - pro jednotlivé nulové hypotézy existují důležité statistiky, testovací kritéria a doplňky
    kritického oboru
    - nebudu uvádět

Pozn.: ANOVA je zkratka z cizojazyčného “analysis of variance”, což znamená “analýza rozptylu”. Může
být trošku matoucí, proč ANOVĚ říkáme analýza rozptylu, když testujeme rovnost středních hodnot mezi
více výběry, nikoliv rovnost rozptylů. Rovnost rozptylů je dokonce nutnou podmínkou, která musí před
odstartováním ANOVY být splněna. Důvod je takový, že zde rovnost středních hodnot testujeme oklikou
přes různé typy variabilit, vycházíme především ze statistik ST, SA, (SB, SAB), Se, což jsou
skutečně různorodé typy variabilit (rozptylů nedělených n nebo n-1). Zkoumáme celkovou variabilitu,
variabilitu mezi různými skupinami a uvnitř skupin, ale ve výsledku pomocí těchto statistik
testujeme střední hodnotu.

### Testy dobré shody

Mějme diskrétní náhodnou veličinu X, jež může nabývat pouze konečného množství hodnot. Test dobré
shody slouží k porovnání teoretických a odhadnutých pravděpodobností pomocí teoretické a relativní
četnosti realizace náhodného vektoru.

Vychází se přitom z multinomického rozdělení pravděpodobnosti. Zatímco u obyčejného Binomického
rozdělení pravděpodobnosti pracujeme s parametrem p, který popisuje pravděpodobnost úspěchu pokusu,
u multinomického rozdělení pravděpodobnosti pracujeme s parametry 𝑝" , 𝑝! , ⋯ , 𝑝3 , které popisují
pravděpodobnosti různých jevů, které mohou být výsledkem pokusu, přičemž vždy nastane právě jeden z
těchto jevů.

Příklad. Máme obyčejný balíček s 32 kartami. Po sejmutí karty kartu vracíme zpět do balíčku a
balíček důkladně zamícháme. Mohli bychom definovat

"
- náhodnou veličinu 𝑋 ~ 𝐵𝑖 G5, 𝑝 = ,H
  - náhodná veličina popisuje počet vytažených křížových karet během 5 pokusů " " "
- náhodný vektor 𝑋 ~ 𝑀𝑢 G5, 𝑝" = , , 𝑝! = , , 𝑝# = !H
  - náhodný vektor popisuje počet vytažených křížových, pikových a jiných karet během 5 pokusů
  - lze například počítat pravděpodobnost, že byla vytažena 1 křížová karta, 3 pikové karty a 1 jiná
    karta
  - toto nám běžné binomické rozdělení neumožňuje

Předpokladem je zde existence náhodného vektoru 𝑍 = (𝑍" , 𝑍! , ⋯ , 𝑍$ )6 , kde 𝑍( je popsáno pomocí
parametru pravděpodobnosti 𝑝( . Rozlišujeme

- test dobré shody se známými parametry
  - 𝑝( nezávisí na neznámém parametru d
  - lze postupovat způsobem uvedeným níže
- test dobré shody s neznámými parametry
  - 𝑝( závisí na neznámém parametru d
  - parametr d lze odhadnout pomocí bodového odhadu a následně postupovat způsobem uvedeným níže

### K provedení testu dobré shody potřebujeme znát

- konečně mnoho různých výsledků dílčích pokusů
  - 𝑘
  - ve výše uvedeném příkladu 𝑘 = 3 pro třídy
    - piková karta
    - křížová karta
    - jiná karta

- počet provedených pokusů, šířka náhodného výběru, parametr multinomického rozdělení
  - 𝑛
  - ve výše uvedeném příkladu 𝑛 = 5
- předem zvolené teoretické pravděpodobnosti jednotlivých jevů popsaných multinomickým rozdělením
  - 𝑝") , 𝑝!) , ⋯ , 𝑝$)
- realizace náhodného výběru o šířce n, zde naměřené četnosti jednotlivých tříd
  - 𝑥" , 𝑥! , ⋯ , 𝑥$
- hladinu významnosti
  - 𝛼
- (1 − 𝛼)-kvantil Pearsonova rozdělení pravděpodobnosti s k - 1 stupni volnosti
  - 𝜒 !"*; (𝑘 − 1)
- mít splněnou podmínku
  - ∀1 ≤ 𝑖 ≤ 𝑘 ∶ 𝑛 ⋅ 𝑝() ≥ 5

### Stanovíme

- nulová hypotéza
  - 𝐻% ∶ 𝑝" = 𝑝") , 𝑝! = 𝑝!) , ⋯ , 𝑝$ = 𝑝$)
  - tedy teoretické pravděpodobnosti odpovídají pravděpodobnostem odhadnutým pomocí relativních
    četností
- alternativní hypotéza
  - 𝐻& ∶ ∃1 ≤ 𝑖 ≤ 𝑘 ∶ 𝑝( ≠ 𝑝()
  - tedy teoretické pravděpodobnosti statisticky významně neodpovídají pravděpodobnostem odhadnutým
    pomocí relativních četností
  - stačí, aby se jediná dvojice statisticky významně lišila
- testovací kritérion 𝜒 ! 7

### AB+ )- ⋅ C+? D B+ 7

@
  - 𝜒/ = ∑+,$
      - ⋅ C+? = ∑@+,$ - ⋅ C+? −𝑛
- doplněk kritického oboru
  - 𝑊; = Q0, 𝜒 !"*; (𝑘 − 1) S

Příklad. Máme balíček s 32 kartami. Po sejmutí karty kartu vracíme zpět do balíčku a balíček
důkladně zamícháme. Provádíme 320 pokusů. Zkoumáme jevy

- A: vytažení křížové karty {♣7, ♣8, ♣9, ♣10, ♣J, ♣Q, ♣K, ♣A}
- B: vytažení červeného krále, dámy nebo spodka {♥J, ♥Q, ♥K, ♦J, ♦Q, ♦K}
- C: vytažení pikové desítky {♠10}
- D: jiné výsledky {♠7, ♠8, ♠9, ♠J, ♠Q, ♠K, ♠A, ♥7, ♥8, ♥9, ♥10, ♥A, ♦7, ♦8, ♦9, ♦10, ♦A}

Chceme otestovat, zda naměřené hodnoty odpovídají očekávaným hodnotám. Následující tabulka shrnuje
naměřené hodnoty:

jev A B C D

četnost 79 45 21 175

### Potřebujeme hodnoty

- 𝑘
  - 𝑘 = 4, neboť pracujeme se 4 jevy A, B, C, D
- 𝑛
  - 𝑛 = 320, neboť jsme provedli 320 pokusů
- 𝑝") , 𝑝!) , ⋯ , 𝑝$)
  - teoretické pravděpodobnosti, které chceme testovat
  - zvolené teoretické pravděpodobnosti stanovuje následující tabulka jako podíly mohutností jevů a
    mohutnosti základního prostoru

jev A B C D

teoretická 1 3 1 17 pravděpodobnost 4 16 32 32 teoretická četnost 80 60 10 170

  - všechny teoretické četnosti jsou vyšší než 5, tedy test dobré shody lze použít
- 𝑥" , 𝑥! , ⋯ , 𝑥$
  - relativní četnosti
  - v tabulce výše
- 𝛼
  - hladina významnosti
  - 𝛼 = 0.05
- 𝜒 "*; (𝑘 − 1) = 𝜒 ! %.10 (3) !

  - (0.95)-kvantil Pearsonova rozdělení pravděpodobnosti se 3 stupni volnosti
  - 𝜒 ! %.10 (3) = 7.815

### Stanovíme hypotézy

- 𝐻% ∶ 𝑝" = 𝑝") , 𝑝! = 𝑝!) , 𝑝# = 𝑝#) , 𝑝, = 𝑝,)
- 𝐻& ∶ ∃1 ≤ 𝑖 ≤ 4 ∶ 𝑝( ≠ 𝑝()

### Spočítáme testovací kritérion, doplněk kritického oboru

- 𝜒! @ B+ 7 =>7 ?87 /$7 $=87
  - 𝜒/ = ∑+,$ − 𝑛 = ;7 + <7 + $7 + $=7 − 320 =
      - ⋅ C+?

16. 0096
- 𝑊;
  - 𝑊; = Q0, 𝜒 !"*; (𝑘 − 1) S = [0, 7.815]

Jelikož 𝜒 ! ∉ 𝑊; , zamítáme nulovou hypotézu o podobnosti relativních a teoretických četností a
přijímáme alternativní hypotézu o jejich rozdílu. Naměřené hodnoty se statisticky významně liší od
očekávaných hodnot.

### Testy o rozdělení

Máme k dispozici datový soubor a chceme otestovat, zda se tato data řídí zvoleným rozdělením
pravděpodobnosti. Máme náhodnou veličinu 𝑋, u níž neznáme tvar její distribuční funkce. Tato funkce
může být závislá na neznámém parametru (parametrech) d (d1, d2, …, dk), tj. 𝐹(𝑥, 𝑑) (𝐹(𝑥, 𝑑" , 𝑑! ,
⋯ , 𝑑$ )).

- nulová hypotéza
  - 𝐻% ∶ 𝑋 ∼ 𝐹(𝑥, 𝑑)
- alternativní hypotéza
  - 𝐻& ∶ 𝑋 ≠ 𝐹(𝑥, 𝑑)

Pokud u jiného testu vyžadujeme normalitu dat, je vhodné ji nejprve otestovat pomocí testu o
rozdělení, konkrétně testem na normalitu. Je klidně možné, že s kladným výsledkem otestujeme datový
soubor na podobnost s větším množstvím různých rozdělení.

Pro testování rozdělení typicky používáme následující testy.

### Chí-kvadrát test dobré shody 𝜒 !

  - vycházíme z tříděného statistického souboru
  - vstupní data rozdělíme do několika tříd
  - počet tříd typicky volíme pomocí Sturgessova pravidla
    - máme n vstupních dat
    - konstruujeme 𝑘 = 𝑐𝑒𝑖𝑙D𝑙𝑜𝑔! (𝑛) + 1F tříd
  - jednotlivé třídy jsou tvořeny intervaly o stejných šířkách
  - šířky intervalů typicky odvodíme právě pomocí okrajových hodnot vstupních dat a podle počtu tříd
    vypočtených pomocí Sturgessova pravidla
  - u krajních tříd lze hranici rozšířit do nekonečna

  - test dobré shody staví na porovnání skutečných četností 𝑓( dat v jednotlivých třídách dle
    naměřených dat a teoretických četností 𝑓 E ( jednotlivých tříd dle funkce hustoty rozdělení
    pravděpodobnosti daného testovaného rozdělení
  - pokud mají krajní třídy četnost menší než 5, sjednotíme je tak, abychom této podmínky dosáhli,
    čímž rovněž snížíme počet tříd
  - pokud je distribuční funkce testovaného rozdělení závislá na neznámých parametrech, je třeba je
    nejprve bodově odhadnout z naměřených dat
  - ukázka
    - mějme n = 128 datových jednotek, které chceme testovat na exponenciální rozdělení pomocí testu
      dobré shody
    - naměřená data nabývají hodnot na intervalu [0, 2]
    - konstruujeme tedy 𝑐𝑒𝑖𝑙D𝑙𝑜𝑔! (𝑛) + 1F = 𝑐𝑒𝑖𝑙D𝑙𝑜𝑔! (128) + 1F = 8 tříd
    - jelikož pracujeme s daty na intervalu [0, 2] a máme 8 tříd, intervaly ! popisující jednotlivé
      třídy budou mít šířku 7 = 0.25
    - následující tabulka shrnuje tyto třídy a u každé vyjadřuje počet naměřených dat spadajících do
      této třídy
- krajní třídy jsme změnili z [0, 0.25] a [1.75, 2] na [−∞, 0.25] a [1.75, ∞]

třída xi- xi+ četnost

1 −∞ 0.25 41

2 0.25 0.5 33

3 0.5 0.75 21

4 0.75 1 11

5 1 1.25 9

6 1.25 1.5 6

7 1.5 1.75 5

8 1.75 ∞ 2

    - je třeba sjednotit dvě poslední třídy, aby četnost krajní třídy nebyla nižší než 5

třída xi- xi+ četnost

1 −∞ 0.25 41

2 0.25 0.5 33

3 0.5 0.75 21

4 0.75 1 11

5 1 1.25 9

6 1.25 1.5 6

7 1.5 ∞ 7

","
    - řekněme, že 𝑥 = !04
- toto nejde vidět ze zde uvedených hodnot, potřebovali bychom znát hodnoty všech datových bodů, ale
  nechci zde vypisovat 128 položek
    - jelikož testujeme na exponenciální rozdělení, je třeba bodově odhadnout parametr 𝜆
- pomocí metody odhadu s maximální věrohodností by bylo možné " zjistit, že nejlepší bodový odhad
  parametru 𝜆 je 𝜆′ = A " !04
- v našem případě 𝜆′ = =

### A ","

    - pro představu si lze ukázat část grafu funkce hustoty rozdělení pravděpodobnosti testovaného
      rozdělení spolu s normalizovaným histogramem naměřených hodnot !$& !04
- 𝑓(𝑥) = ⋅ 𝑒 *A⋅*+* ","
  - červená křivka
- modré a zelené obdélníky tvoří normalizovaný histogram pro naměřená data
- pokud se data řídí zkoumaným rozdělením, každý z boxů by ideálně měl mít obsah odpovídající
  přibližně obsahu plochy pod červenou křivkou na daném intervalu

  - pokud tedy i. třída odpovídá intervalu [𝑥 * ( , 𝑥 ' ( ], její teoretická četnost odpovídá 𝑓 E (
    = 𝑛 ⋅ D𝐹(𝑥 ' ( ) − 𝐹(𝑥 * ( )F
    - použijeme rozdíl distribučních funkcí pro výpočet obsahu pod křivkou na daném intervalu
  - nulová hypotéza
    - 𝐻% ∶ 𝑋 ∼ 𝐹(𝑥, 𝑑)
  - alternativní hypotéza
    - 𝐻& ∶ 𝑋 ≠ 𝐹(𝑥, 𝑑)
  - zaveme testovací kritérion 7

### EF+ )F? + G (F+ )7

    - 𝑡 = ∑@+,$ F? + = ?∑@+,$ F? + @−𝑛
  - zavedeme doplněk kritického oboru
    - 𝑊; = Q0, 𝜒 !"*; (𝑘 − 𝑞 − 1)S
    - k je počet tříd tříděného statistického souboru
    - q je počet parametrů, které bylo nutné odhadnout pomocí bodového odhadu
    - 𝜒 !"*; (𝑘 − 𝑞 − 1) je (1 − 𝛼)-kvantil Pearsonova rozdělení s (𝑘 − 𝑞 − 1) stupni volnosti
  - příklad
    - vrátíme se k příkladu s testem na exponenciální rozdělení " !04
    - bodový odhad parametru 𝜆 je 𝜆′ = A = ","
    - k naměřeným datům uvedeme teoretické četnosti odvozené z distribuční funkce exponenciálního
      rozdělení
- 𝑓 E ( = 𝑛 ⋅ D𝐹(𝑥 ' ( ) − 𝐹(𝑥 * ( )F

teoretická třída xi- xi+ četnost četnost

1 −∞ 0.25 41 46.701

2 0.25 0.5 33 29.662

3 0.5 0.75 21 18.840

4 0.75 1 11 11.966

5 1 1.25 9 7.600

6 1.25 1.5 6 4.827

7 1.5 1.75 7 8.403

    - 𝐻% ∶ 𝑋 ∼ 𝐹(𝑥, 𝜆′)
    - 𝐻& ∶ 𝑋 ≠ 𝐹(𝑥, 𝜆′)
    - volíme 𝛼 = 0.05
    - 𝑛 = 128
    - 𝑘 = 7, neboť jsme sjednocovali třídy
    - 𝑞 = 1, neboť parametr 𝜆 jsme bodově odhadovali (F+ )7
    - 𝑡 = ?∑@+,$ F? + @ − 𝑛 = 2.175
    - 𝜒 !"*; (𝑘 − 𝑞 − 1) = 𝜒 ! %.10 (5) = 11.070
    - 𝑊%.%0 = [0, 11.070]
    - jelikož 2.175 ∈ [0, 11.070], nezamítáme nulovou hypotézu o tom, že se data řídí exponenciálním
      rozdělením pravděpodobnosti

### Kolmogorov-Smirnov test

  - vycházíme z uspořádaného statistického souboru a jeho empirické distribuční funkce, kterou
    porovnáme s teoretickou distribuční funkcí
  - teoretická distribuční funkce
    - distribuční funkce daná rozdělením, na nějž testujeme
    - pokud je závislá na neznámých parametrech, bodově je odhadneme
  - empirická distribuční funkce
    - vytvořena pomocí uspořádaného statistického souboru
    - pokud máme n dat a datová jednotka v uspořádaném seznamu na indexu ( i (při indexaci od
      jedničky) má jako jediná hodnotu k, pak 𝐹8 (𝑘) = 3
    - obecně, pokud 𝑥( je element v uspořádaném souboru na indexu i, pak |{+ | B+ K B}|

### 𝐹H (𝑥) = -

  - ukázka
    - mějme následujících 25 datových jednotek

1. 61 0.47 0.24 0.09 0.33

0. 07 0.18 0.93 0.62 0.06

0. 16 0.55 0.41 0.04 1.03

0. 74 1.41 1.74 0.29 0.71

0. 87 0.28 0.02 1.19 0.39

    - chceme testovat, zda mají exponenciální rozdělení pravděpodobnosti
    - soubor seřadíme

0. 02 0.04 0.06 0.07 0.09

0. 16 0.18 0.24 0.28 0.29

0. 33 0.39 0.41 0.47 0.55

0. 62 0.71 0.74 0.87 0.93

1. 03 1.19 1.41 1.61 1.74

    - bodově odhadneme parametr 𝜆 " "
- 𝜆′ = = = 1.7325

### A %.055!

    - nyní lze sestrojit testovanou distribuční funkci i empirickou distribuční funkci
- modře vidíme testovanou distribuční funkci (závislou na parametru odhadnutém pomocí bodového
  odhadu) ,
  - 𝐹(𝑥) = 1 − 𝑒 *-.$//!
- černě vidíme empirickou distribuční funkci

  - v rámci testu Kolmogorov-Smirnov najdeme velikost největšího rozdílu mezi těmito funkcemi
  - nulová hypotéza
    - 𝐻% ∶ 𝑋 ∼ 𝐹(𝑥, 𝑑)
  - alternativní hypotéza
    - 𝐻& ∶ 𝑋 ≠ 𝐹(𝑥, 𝑑)
  - testovací kritérion
    - 𝐷 =𝑠𝑢𝑝A ∈ H {|𝐹(𝑥, 𝑑) − 𝐹8 (𝑥)|}
- tedy hledáme supremum z funkce dané absolutní hodnotou rozdílu teoretické a empirické distribuční
  funkce
- to ovšem znamená nalezení globálního maxima na celé reálné ose
- můžeme využít toho, že empirická distribuční funkce je po částech konstantní, tedy zkoumáme pouze
  krajní body konstantních subintervalů
    - pro diskrétní rozdělení pravděpodobnosti
- náhodná veličina s diskrétním rozdělením pravděpodobnosti má rovněž po částech konstantní
  distribuční funkci
- obě distribuční funkce jsou zleva spojité, stačí tedy zkoumat nejlevější body všech konstantních
  subintervalů empirické distribuční funkce a porovnat je s teoretickou distribuční funkcí
- 𝐷 = 𝑚𝑎𝑥 {|𝐹(𝑥( , 𝑑) − 𝐹8 (𝑥( )|} "I(I3
    - pro spojité rozdělení pravděpodobnosti
- 𝐷 = 𝑚𝑎𝑥 {|𝐹(𝑥( , 𝑑) − 𝐹8 (𝑥( )|, |𝐹(𝑥( , 𝑑) − 𝐹8 (𝑥('" )|} "I(I3
  - doplněk kritického oboru
    - 𝑊; = [0, 𝐷3 (𝛼)], kde " !
- 𝐷3 (𝛼) = •!3 ⋅𝑙𝑛 G;H, pokud 𝑛 > 100
- 𝐷3 (𝛼) je tabulková hodnota, pokud je n malé
  - ukázka kousku tabulky

𝑛 𝛼 = 0.01 𝛼 = 0.05

22 0.28087 0.33666

23 0.2749 0.32954

24 0.26931 0.32286

25 0.26404 0.31657

26 0.25907 0.31064

  - příklad
    - pokračujme ve výše uvedené ukázce
    - volíme 𝛼 = 0.05
    - 𝐻% ∶ 𝑋 ∼ 𝐹(𝑥, 𝜆)
    - 𝐻& ∶ 𝑋 ≠ 𝐹(𝑥, 𝜆) " "
    - připomeňme bodový odhad 𝜆′ = A = %.055! = 1.7325, tedy teoretická , distribuční funkce je dána
      vztahem 𝐹(𝑥) = 1 − 𝑒 *-.$//!
    - jde o spojité rozdělení, tedy vyžadujeme sloupečky |𝐹(𝑥( ) − 𝐹8 (𝑥( )| a |𝐹(𝑥( ) − 𝐹8 (𝑥('" )|
    - hledáme maximum z posledních dvou sloupečků

𝑖 𝑥( 𝐹(𝑥( ) 𝐹8 (𝑥( ) 𝐹8 (𝑥('" ) |𝐹(𝑥( ) |𝐹(𝑥( ) − 𝐹8 (𝑥( )| − 𝐹8 (𝑥('" )|

- −∞ 0 0 1 0 0.04 25 1 0.02 0.0343 1 2 0.0057 0.0457 25 25 2 0.04 0.0675 2 3 0.0125 0.0525 25 25 3
  0.06 0.0995 3 4 0.0205 0.0605 25 25 4 0.07 0.1151 4 5 0.0449 0.0849 25 25 5 0.09 0.1455 5 6 0.0545
  0.0945 25 25 6 0.16 0.2439 6 7 0.0039 0.0361 25 25

7 0.18 0.2699 7 8 0.0101 0.0501 25 25 8 0.24 0.3426 8 9 0.0226 0.0174 25 25 9 0.28 0.3870 9 10
0.0270 0.0130 25 25 10 0.29 0.3976 10 11 0.0024 0.0424 25 25 11 0.33 0.4382 11 12 0.0017 0.0417 25
25 12 0.39 0.4942 12 13 0.0142 0.0258 25 25 13 0.41 0.5116 13 14 0.0084 0.0484 25 25 14 0.47 0.5602
14 15 0.0002 0.0398 25 25 15 0.55 0.6176 15 16 0.0176 0.0224 25 25 16 0.62 0.6616 16 17 0.0216
0.0184 25 25 17 0.71 0.7109 17 18 0.0309 0.0091 25 25 18 0.74 0.7256 18 19 0.0056 0.0344 25 25 19
0.87 0.7814 19 20 0.0214 0.0186 25 25 20 0.93 0.8031 20 21 0.0031 0.0369 25 25 21 1.03 0.8347 21 22
0.0053 0.0453 25 25 22 1.19 0.8750 22 23 0.0050 0.0450 25 25 23 1.41 0.9149 23 24 0.0051 0.0450 25
25 24 1.61 0.9400 24 25 0.0200 0.0600 25 25

25 1.74 0.9522 25 1 0.0478 0.0878 25

    - 𝐷 = 0.0945
    - 𝑛 = 25, tedy z tabulky vyčteme 𝐷!0 (0.05) = 0.31657
    - 𝑊%.%0 = [0, 0.31657]
    - 𝐷 ∈ 𝑊%.%0 , tedy nezamítáme nulovou hypotézu o tom, že se data řídí exponenciálním rozdělením
      pravděpodobnosti

Pokud v textu najdete chybu, nebudete něčemu rozumět nebo budete mít dojem, že by bylo vhodné něco
doplnit, kontaktujte na discordu uživatele kocotom.
