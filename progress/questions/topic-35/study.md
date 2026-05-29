# Topic 35 Study Guide

- Otázka: Lineární modely, lineární regrese, Gaussova-Markovova věta, odhady, testy a ANOVA
- Primary agent: SZZ MSP Statistics Stochastic
- Primary courses: MSP
- Support courses: SUI, SUR
- Generated from: studentské materiály + lokální mapy zdrojů v `context/`

## Zdrojové Odkazy

- Aktivní studentský soubor: [old-29--msp-regresni-analyza.md](/#/topic/35?file=context%2Fmsp-statistics-stochastic%2Fincoming%2Fstudent-materials%2Fold-29--msp-regresni-analyza.md)
- Původní studentský zdroj: [context/shared/incoming/student-sources/avs_sui_upa_flp_msp_prl_tin-1.pdf](/#/topic/35?file=context%2Fshared%2Fincoming%2Fstudent-sources%2Favs_sui_upa_flp_msp_prl_tin-1.pdf)
- Globální výběr studentských zdrojů: [student-source-selection.md](/#/topic/35?file=context%2Fshared%2Fincoming%2Fstudent-source-selection.md)
- Manifest studentských materiálů: [student-materials manifest](/#/topic/35?file=context%2Fshared%2Fincoming%2Fstudent-materials%2Fmanifest.md)

## Doplnění Z Lokálních Materiálů

- exact: Old regression question maps to current topic 35.

### Lokální README Mapy

- Source map: [context/msp-statistics-stochastic/incoming/slides/README.md](/#/topic/35?file=context%2Fmsp-statistics-stochastic%2Fincoming%2Fslides%2FREADME.md)

## Topic 35: Linear Models, Regression, ANOVA

- [MSP_přednáška_8_.pdf](/#/topic/35?file=context%2Fmsp-statistics-stochastic%2Fincoming%2Fslides%2FMSP_p%C5%99edn%C3%A1%C5%A1ka_8_.pdf): linear model and ANOVA, including Gauss-Markov theorem.
- [MSP_přednáška_9.pdf](/#/topic/35?file=context%2Fmsp-statistics-stochastic%2Fincoming%2Fslides%2FMSP_p%C5%99edn%C3%A1%C5%A1ka_9.pdf): post-hoc ANOVA and testing model assumptions.
- [MSP_přednáška_10.pdf](/#/topic/35?file=context%2Fmsp-statistics-stochastic%2Fincoming%2Fslides%2FMSP_p%C5%99edn%C3%A1%C5%A1ka_10.pdf): linear regression introduction, leverage, prediction, and model quality.
- [MSP_přednáška_11.pdf](/#/topic/35?file=context%2Fmsp-statistics-stochastic%2Fincoming%2Fslides%2FMSP_p%C5%99edn%C3%A1%C5%A1ka_11.pdf): multicollinearity, residual diagnostics, and other regression diagnostics.


## Studentská Kostra

### Studentská kostra: old-29

### 51. Regresní analýza. Úvod k regresi V numerické matematice rozlišujeme metody hledání funkční závislosti z daných dat na:

- interpolaci
  - proložení známých bodů křivkou vybraného typu
  - takto získaná funkce prochází všemi těmito body
  - z toho důvodu pro každou hodnotu x0 může nejvýše existovat jeden datový bod [x0, y0], aby bylo
    možné najít skutečnou funkci
- aproximaci
  - nalezení parametrů funkce tak, aby co nejlépe odpovídala vstupním datům
  - takto získaná funkce nemusí danými datovými body procházet
  - je třeba zvolit typ funkce, která bude výslednou aproximační křivkou
    - lineární aproximace
- hledáme vhodné parametry a, b funkce f(x) = ax + b
    - kvadratická aproximace
- hledáme vhodné parametry a, b, c funkce f(x) = ax2 + bx + c
    - konstantní aproximace
- Hledáme vhodný parametr c funkce f(x) = c
    - aproximace polynomem vyššího řádu, logaritmickou, exponenciální, případně jakoukoliv
      složitější funkcí
  - při zvolení příliš komplikovaného typu aproximační funkce se může složitá křivka až příliš dobře
    přizpůsobit vstupním datům a odpovídat pouze jim, nikoliv obecnému trendu
  - při zvolení příliš jednoduchého typu aproximační funkce nemusíme správně postihnout obecný trend
  - pro libovolnou hodnotu x0 může existovat více datových bodů [x0, y01], [x0, y02], [x0, y03], …

Pro zjednodušení zde byla řeč pouze o dvourozměrných datech a funkcích jedné proměnné. Interpolaci a
aproximaci lze ale zobecnit i pro vícerozměrný prostor.

### Ve statistice zavádíme pojmy

- korelace
  - vzájemný vztah mezi statistickými znaky, lineární závislost mezi dvěma veličinami
  - veličiny jsou vzájemně úzce provázané, změnou jedné se mění hodnota druhé
  - zkoumá se intenzita daného vztahu
- regrese
  - zkoumá reálnou příčinnou závislost

    - podstatné je zkoumání reálné závislosti, neboť pomocí níže prezentovaných metod lze najít
      závislost mezi libovolnými daty, ačkoliv mezi danými veličinami reálná závislost není
  - pouze jednostranná závislost
  - funkční závislost dvou veličin, jedna z nich je nezávislá, druhá je závislá na první
  - jednu z veličin můžeme libovolně měnit, čímž se mění hodnota druhé veličiny
    - závislost váhy na výšce
  - lze zobecnit tak, že závislá veličina není závislá pouze na jedné nezávislé veličině, ale na
    větším množství nezávislých veličin
    - závislost váhy na výšce a na věku

### Úvod k regresní analýze

Ať 𝑋! , 𝑋" , ⋯ , 𝑋# jsou nezávislé náhodné veličiny a ať 𝑋′ = (𝑋! , 𝑋" , ⋯ , 𝑋# )$ je vektor těchto
proměnných. Dále ať 𝑌 je závislá náhodná veličina. Regresní analýza zkoumá závislost mezi vektorem
veličin 𝑋′ a závislou proměnnou 𝑌.

Závislost vyjadřujeme pomocí regresní funkce 𝑌 = 𝜑(𝑋′, 𝛽′), přičemž 𝛽′ = (𝛽! , 𝛽" , ⋯ , 𝛽% )$ je
vektor neznámých parametrů. Úlohou regresní analýzy je pro předem zvolený typ regresní funkce najít
vhodné neznámé parametry 𝛽′.

Neznámé parametry hledáme pomocí 𝑛 dostupných vektorů (𝑋′, 𝑌), jejichž realizace odpovídají
naměřeným datům. Provádíme tedy 𝑛 měření. Zaveďme následující notaci: $
- 𝑋′! = ,𝑋!,! , 𝑋!," , ⋯ , 𝑋!,# -
  - vektor náhodných veličin odpovídajících první sadě nezávislých náhodných veličin
  - nejde o konkrétní hodnoty, ale o náhodné veličiny (o způsob, jak konkrétní hodnoty najít) $
- 𝑋′' = ,𝑋',! , 𝑋'," , ⋯ , 𝑋',# - $
  - jako 𝑋′! = ,𝑋!,! , 𝑋!," , ⋯ , 𝑋!,# - , ale pro libovolné 1 ≤ 𝑖 ≤ 𝑛 $
- 𝑥′' = ,𝑥',! , 𝑥'," , ⋯ , 𝑥',# -
  - realizace pro vektor 𝑋′'
  - 𝑘-rozměrný vektor konkrétních hodnot nezávislých veličin
  - část 𝑖. datového vstupu, pomocí nějž hledáme regresní funkci
- 𝑌!
  - náhodná veličina odpovídající první z náhodných veličin pro závislou proměnnou

### 𝑌

  - nejde o konkrétní hodnotu, ale o náhodnou veličinu (o způsob, jak najít realizaci závislé
    proměnné)
- 𝑌'
  - jako 𝑌! , ale pro libovolné 1 ≤ 𝑖 ≤ 𝑛
- 𝑦'
  - realizace pro proměnnou 𝑌'

  - konkrétní hodnota závislé veličiny
  - část 𝑖. datového vstupu, pomocí nějž hledáme regresní funkci
- 𝑋′′
  - matice s řádkovými vektory odpovídajícími vektorům náhodných veličin $ ,𝑋',! , 𝑋'," , ⋯ , 𝑋',# -
    pro 1 ≤ 𝑖 ≤ 𝑛
  - 𝑋′′ =

### 𝑋!,! 𝑋!," ⋯ 𝑋',#

### 𝑋",! 𝑋"," ⋯ 𝑋",#

⋯⋯ ⋯⋯ 𝑋(,! 𝑋(," ⋯ 𝑋(,#
- 𝑥′′
  - realizace náhodných veličin v matici

Pro vektor (𝑋′' , 𝑌' ), kde 1 ≤ 𝑖 ≤ 𝑛 v rámci regresního modelu uvažujeme o existenci chyby 𝜖' ,
přičemž 𝑌' = 𝜑(𝑋' , 𝛽′) + 𝜖' a
- 𝐸(𝜖' ) = 0
  - střední hodnota chyby je nulová
- 𝐷(𝜖' ) = 𝜎 "
  - rozptyl chyby je společný napříč všemi chybami
- 𝐶,𝜖' , 𝜖) - = 0
  - chyby jsou po různých dvojicích nekorelované, 1 ≤ 𝑗 ≤ 𝑛, 𝑖 ≠ 𝑗

K odhadu regresních koeficientů 𝛽′ = (𝛽! , 𝛽" , ⋯ , 𝛽% )$ využíváme realizaci 𝑥′′ matice 𝑋′′ a
všechny realizace (𝑦! , 𝑦" , ⋯ , 𝑦( ) závislé proměnné. Definujeme reziduální součet čtverců 𝑆 ∗
pomocí " vzorce 𝑆 ∗ = ∑('+! ,𝑦' − 𝜑(𝑥′' , 𝛽′)- . Pro konkrétní sadu parametrů 𝛽′ = (𝛽! , 𝛽" , ⋯ , 𝛽%
)$ má tato hodnota následující význam:
- pro každý datový bod vyhodnotíme regresní funkci a najdeme její rozdíl od odpovídající realizace
  závislé proměnné 𝑦'
- najdeme čtverec tohoto rozdílu, tedy umocníme danou hodnotu (poté je vždy nezáporná)
- tyto hodnoty pro jednotlivé datové body sečteme, čímž obdržíme právě reziduální součet čtverců 𝑆 ∗

### Pro tuto hodnotu 𝑆 ∗ dále platí, že

- je vždy nezáporná, neboť jde o součet druhých mocnin reálných čísel
- roste, pokud zvýšíme rozdíl |𝑦' − 𝜑(𝑥′' , 𝛽′)| pro některé 𝑥′' , tedy pokud bychom změnili hodnotu
  závislé proměnné 𝑦' pro jeden datový bod 𝑥′' tak, že bude ležet dále od výsledné regresní křivky
- klesá, pokud snížíme rozdíl |𝑦' − 𝜑(𝑥′' , 𝛽′)| pro některé 𝑥′' , tedy pokud bychom změnili hodnotu
  závislé proměnné 𝑦' pro jeden datový bod 𝑥′' tak, že bude ležet blíže k výsledné regresní křivce
- je nulová, pokud veškeré datové body (𝑥′' , 𝑦' ) leží přesně na regresní křivce
- pokud hodnotu 𝑆 ∗ snižujeme pomocí změny parametrů 𝛽′, pak výsledná regresní křivka lépe
  aproximuje datové body (𝑥′' , 𝑦' )
- pokud najdeme parametry 𝛽′ tak, aby hodnota 𝑆 ∗ byla minimální, našli jsme nejlepší regresi
  (nejlepší aproximační funkci) pro daný předem zvolený typ regresní funkce.

V rámci regresní analýzy se tedy snažíme minimalizovat reziduální součet čtverců 𝑆 ∗ pomocí ,- ∗
vhodné volby parametrů 𝛽′. Pro každý parametr 𝛽' , 1 ≤ 𝑖 ≤ 𝑚 získáme rovnici ,. = 0, což vede " na
soustavu 𝑚 rovnic pro 𝑚 neznámých parametrů. Tomuto postupu říkáme metoda nejmenších čtverců.

Příklad.

### Můžeme zkoumat kupříkladu

- závislost váhy na výšce
  - váhu popisuje závislá náhodná veličina 𝑌
  - výšku popisuje nezávislá náhodná veličina 𝑋!
  - máme jedinou závislou náhodnou veličinu, tedy 𝑘 = 1
  - pokud chceme, aby regresní funkce byla lineární, hledáme vhodné parametry 𝛽! , 𝛽" pro sestavení
    regresní funkce 𝑌 = 𝛽" ⋅ 𝑋! + 𝛽!
- závislost výsledku zkoušky na délce přípravy, na délce spánku před zkouškou a na IQ
  - výsledek zkoušky popisuje závislá náhodná veličina 𝑌
  - délku přípravy popisuje nezávislá náhodná veličina 𝑋!

  - délku spánku popisuje nezávislá náhodná veličina 𝑋"
  - IQ popisuje nezávislá náhodná veličina 𝑋/
  - máme tři nezávislé náhodné veličiny, tedy 𝑘 = 3

### Lineární regresní model

Ať 𝑋′ = (𝑋! , 𝑋" , ⋯ , 𝑋# )$ je vektor nezávislých náhodných proměnných a ať 𝛽′ = (𝛽! , 𝛽" , ⋯ , 𝛽%
)$ je vektor neznámých parametrů regresní funkce 𝑌 = 𝜑(𝑋′, 𝛽′). Definujme vektor 𝑓′ obsahující 𝑚
známých funkcí, jež nezávisí na parametrech 𝛽! , 𝛽" , ⋯ , 𝛽% , jako 𝑓′(𝑋′) = (𝑓! (𝑋′), 𝑓" (𝑋′), ⋯ ,
𝑓% (𝑋′))$ .

Lineární regresní model poté pracuje s regresní funkcí ve tvaru 𝑌 = 𝜑(𝑋′, 𝛽′) = ∑% '+! 𝛽' ⋅ 𝑓' (𝑋′).
Linearita je v tomto případě dána vztahem mezi neznámými parametry 𝛽′ a nezávislými náhodnými
proměnnými 𝑋′, nikoliv tvarem funkcí 𝑓′(𝑋′). V případě lineárního regresního modelu rozlišujeme
kupříkladu:
- regresní konstantu
  - 𝑘=1
    - jediná nezávislá náhodná proměnná 𝑋!
  - 𝑚=1
    - jediný neznámý parametr 𝛽! představující konstantu
  - 𝑓! (𝑋! ) = 1
    - předem zvolená funkce je konstantní
  - 𝑌 = 𝛽!
    - tvar regresní funkce 𝑌 = 𝛽! ⋅ 𝑓! (𝑋! )
- regresní přímku
  - 𝑘=1
    - jediná nezávislá náhodná proměnná 𝑋!
  - 𝑚=2
    - dva neznámé parametry 𝛽! a 𝛽" představující konstantní a lineární člen
  - 𝑓! ! ) = 1 (𝑋
    - konstantní funkce pro konstantní člen
  - 𝑓" (𝑋! ) = 𝑋!
    - lineární funkce pro lineární člen
  - 𝑌 = 𝛽! + 𝛽" ⋅ 𝑋!
    - tvar regresní funkce 𝑌 = 𝛽! ⋅ 𝑓! (𝑋! ) + 𝛽" ⋅ 𝑓" (𝑋! )
- regresní parabola
  - 𝑘=1
    - jediná nezávislá náhodná proměnná 𝑋!
  - 𝑚=3
    - tři neznámé parametry 𝛽! , 𝛽" a 𝛽/ představující konstantní, lineární a kvadratický člen
  - 𝑓! (𝑋! ) = 1
    - konstantní funkce pro konstantní člen

  - 𝑓" (𝑋! ) = 𝑋!
    - lineární funkce pro lineární člen
  - 𝑓/ (𝑋! ) = 𝑋! "
    - kvadratická funkce pro kvadratický člen
  - 𝑌 = 𝛽! + 𝛽" ⋅ 𝑋! + 𝛽/ ⋅ 𝑋! "
    - tvar regresní funkce 𝑌 = 𝛽! ⋅ 𝑓! (𝑋! ) + 𝛽" ⋅ 𝑓" (𝑋! ) + 𝛽/ ⋅ 𝑓/ (𝑋! )
- regresní rovina
  - 𝑘=2
    - dvě nezávislé náhodné proměnné 𝑋! , 𝑋"
  - 𝑚=3
    - tři neznámé parametry 𝛽! , 𝛽" a 𝛽/ představující konstantní člen a lineární členy pro oba
      rozměry roviny
  - 𝑓! (𝑋! , 𝑋" ) = 1
    - konstantní funkce pro konstantní člen
  - 𝑓" (𝑋! , 𝑋" ) = 𝑋!
    - lineární funkce pro lineární člen v kontextu jednoho z rozměrů roviny
  - 𝑓/ ! , 𝑋" ) = 𝑋" (𝑋
    - lineární funkce pro lineární člen v kontextu druhého z rozměrů roviny
- obecně mohou být funkce 𝑓′ téměř libovolné, ovšem nesmí být závislé na neznámých parametrech 𝛽′

### Nelineární regresní model by mohl vypadat následovně

- 𝑌 = 𝛽! 𝛽" 𝑋! .#
  - porušena podmínka lineární závislosti mezi neznámými parametry a zvolenými funkcemi
- 𝑌 = 𝛽! + 𝛽" 𝑙𝑛 𝛽" ⋅ 𝑋!
  - jedna z funkcí je závislá na neznámém parametru 𝛽"

Symbolem 𝑓',) označme funkční hodnotu funkce 𝑓) pro realizaci 𝑥′' , tedy pro realizaci 𝑖. náhodného
výběru 𝑋′' , přičemž 1 ≤ 𝑖 ≤ 𝑛, kde 𝑛 je počet všech náhodných výběrů, a 1 ≤ 𝑗 ≤ 𝑚, kde 𝑚 je počet
neznámých parametrů. Matice plánu o rozměrech 𝑛 × 𝑚 je poté matice definovaná následovně:

### 𝐹= 𝑓!,! ⋯ 𝑓!,%

⋯ ⋯ ⋯ 𝑓(,! ⋯ 𝑓(,%

Jinými slovy, řádek odpovídá funkčním hodnotám všech funkcí pro jednu z realizací náhodného výběru,
zatímco sloupec reprezentuje funkční hodnoty jedné z funkcí napříč všemi realizacemi.

### V případě lineárního regresního modelu předpokládáme

- 𝐹 má hodnost (počet po různých dvojicích lineárně nezávislých sloupců) 𝑚 < 𝑛

  - pokud 𝑚 není hodnost matice, pak je některá z předem zvolených funkcí 𝑓! , 𝑓" , ⋯ , 𝑓%
    nadbytečná
  - pokud by platilo 𝑚 = 𝑛, pak máme přesně tolik neznámých parametrů, kolik existuje vstupních
    datových bodů, což by vedlo na jedno řešení dokonale aproximující vstupní data (regresní funkce
    by procházela všemi body)
  - pokud by platilo 𝑚 > 𝑛, pak by existovalo nekonečně mnoho řešení dokonale aproximujících vstupní
    data (všechny takové regresní funkce by procházely všemi body)
- náhodné veličiny 𝑌' popisující závislou proměnnou v jednotlivých náhodných výběrech mají střední
  hodnotu 𝐸(𝑌' ) = ∑% )+! 𝛽) ⋅ 𝑓) (𝑋′)
- náhodné veličiny 𝑌' mají všechny stejný rozptyl 𝐷(𝑌' ) = 𝜎 " > 0
- náhodné veličiny 𝑌' jsou po různých dvojicích nekorelované

### Regresní přímka

Regresní přímka je speciálním případem lineárního regresního modelu s regresní funkcí 𝑌 = 𝛽" ⋅ 𝑋 +
𝛽! . Vzhledem k existenci jediné nezávislé proměnné 𝑋! zavedeme 𝑋 = 𝑋! . V rámci regresní analýzy
tedy hledáme neznámé parametry 𝛽! , 𝛽" . Volíme parametry:
- 𝑘=1
  - jediná nezávislá náhodná proměnná 𝑋
- 𝑚=2
  - dva neznámé parametry 𝛽! a 𝛽" představující konstantní a lineární člen
- 𝑓! (𝑥) = 1
- 𝑓" (𝑥) = 𝑥

### Pracujeme s následujícími maticemi, vektory a hodnotami

- matice plánu 𝐹 o rozměrech 𝑛 × 2
  - 𝐹= 1 𝑥! 1 𝑥" ⋯ ⋯ 1 𝑥(
- matice 𝐻 = 𝐹 $ ⋅ 𝐹 o rozměrech 2 × 2
  - 𝐻= 𝑛 ∑('+! 𝑥' ∑('+! 𝑥' ∑('+! 𝑥' "
- vektor 𝑔 = 𝐹 $ 𝑦 o rozměrech 1 × 2
  - 𝑔= ∑('+! 𝑦' (

### O 𝑥' 𝑦'

'+!
- 𝑑𝑒𝑡(𝐻)
  - 𝑑𝑒𝑡(𝐻) = 𝑛 ⋅ ∑('+! 𝑥' " − (∑('+! 𝑥' )" ∑$ 1" '
- 𝑣!,! = "%& 234(6)

(
- 𝑣"," = 234(6) ! (⋅(191)'
- 𝑣 ∗ = ( + 234(6)

### Bodové odhady pro regresní přímku

### Bodově odhadujeme

- parametr 𝛽! jako hodnotu 𝑏!
  - 𝑏! = 𝑦 − 𝑏" ⋅ 𝑥
- parametr 𝛽" jako hodnotu 𝑏" !
  - 𝑏" = 234(6) ⋅ (𝑛 ⋅ ∑('+! 𝑥' 𝑦' − ∑('+! 𝑥' ⋅ ∑('+! 𝑦' )
- rozptyl 𝑠 " pomocí reziduálního součtu čtverců "
  - 𝑆 ∗ %'( = ∑('+! ,𝑦' − (𝑏! + 𝑏" 𝑥' )-
      - ∗
  - 𝑠 " = (9" ("$

- funkční hodnotu 𝑦: pro bod 𝑥:
  - 𝑦: = 𝑏! + 𝑥: ⋅ 𝑏"

Příklad. Mějme tabulku popisující 10 studentů skládajících zkoušku. První sloupec uvádí, kolik minut
strávil student přípravou, druhý sloupec popisuje počet dosažených bodů ze zkoušky (v rozsahu 0 −
100). Pokusme se údaje proložit regresní přímkou a bodově odhadnout odpovídající parametry. délka
přípravy [min] počet získaných bodů

50 38

80 85

20 31

110 70

130 71

40 29

40 50

70 53

140 94

10 18

### Počítáme hodnoty

- 𝑛 = 10

- ∑('+! 𝑥' = 690
- ∑('+! 𝑦' = 539
- ∑('+! 𝑥' 𝑦' = 46460
- ∑('+! 𝑥' " = 66100
- 𝑥 = 69
- 𝑦 = 53.9
- 𝑑𝑒𝑡(𝐻) = 𝑛 ⋅ ∑('+! 𝑥' " − (∑('+! 𝑥' )" = 10 ⋅ 66100 − 476100 = 184900 ! !:⋅;<;<:9<=:⋅>/=
- 𝑏" = 234(6) ⋅ (𝑛 ⋅ ∑('+! 𝑥' 𝑦' − ∑('+! 𝑥' ⋅ ∑('+! 𝑦' ) = !?;=:: = 0.5013
- 𝑏! = 𝑦 − 𝑏" ⋅ 𝑥 = 53.9 − 0.5013 ⋅ 69 = 19.3104 Bodově jsme odhadli regresní přímku jako 𝑦 = 𝑏! +
  𝑏" ⋅ 𝑥 = 19.3104 + 0.5013𝑥.

### Odhadněme počet bodů, jež obdrží student, který se na zkoušku učil

- 𝑥: = 100 minut
  - 𝑦: = 𝑏! + 𝑏" ⋅ 𝑥: = 19.3104 + 0.5013 ⋅ 𝑥: = 69.4404
  - student obdrží 69.4404 bodů
- 𝑥: = 1000 minut
  - 𝑦: = 𝑏! + 𝑏" ⋅ 𝑥: = 19.3104 + 0.5013 ⋅ 𝑥: = 520.6104
  - student obdrží 520.6104 bodů
  - nesmyslný výsledek
  - všimněme si, že regresní funkce smysluplně aproximuje především pro vstupy, které nejsou příliš
    vzdáleny bodům použitým k nalezení neznámých parametrů

### Intervalové odhady pro regresní přímku

Mějme spolehlivost 1 − 𝛼 pro 𝛼 ∈ [0, 1]. Dále ať 𝑡!9@/" (𝑛 − 𝑚) je (1 − 𝛼/2)-kvantil Studentova
rozdělení s 𝑛 − 𝑚 stupni volnosti a ať 𝑠 " , 𝑣!,! , 𝑣"," , 𝑏! , 𝑏" , 𝑦: jsou bodové odhady popsané
výše.

### Pak intervalově odhadujeme

- parametr 𝛽!
  - a𝑏! − 𝑡!9@/" (𝑛 − 𝑚) ⋅ 𝑠 ⋅ b𝑣!,! ; 𝑏! + 𝑡!9@/" (𝑛 − 𝑚) ⋅ 𝑠 ⋅ b𝑣!,! d
- parametr 𝛽"
  - a𝑏" − 𝑡!9@/" (𝑛 − 𝑚) ⋅ 𝑠 ⋅ b𝑣"," ; 𝑏" + 𝑡!9@/" (𝑛 − 𝑚) ⋅ 𝑠 ⋅ b𝑣"," d
- intervalový odhad pro individuální hodnotu 𝑦 pro bod 𝑥:
  - a𝑦: − 𝑡!9@/" (𝑛 − 𝑚) ⋅ 𝑠 ⋅ √𝑣 ∗ + 1; 𝑦: + 𝑡!9@/" (𝑛 − 𝑚) ⋅ 𝑠 ⋅ √𝑣 ∗ + 1 d

Příklad. Mějme tutéž tabulku popisující 10 studentů skládajících zkoušku jako v příkladu výše.
Intervalově odhadněme počet bodů, jaký obdrží student, který se na zkoušku učil 100 minut, a to na
hladině významnosti 𝛼 = 0.05.

### Počítáme hodnoty

- 𝑦:
  - 𝑦: = 69.4404
  - bodový odhad z předchozího příkladu "
- 𝑠
  - 𝑆 ∗ %'( = 1182.3688
      - ∗
  - 𝑠 " = (9" ("$ = 147.7961
- 𝑡!9@/" (𝑛 − 𝑚)
  - 𝑡!9@/" (𝑛 − 𝑚) = 𝑡:.=C> (8) = 2.306 ! (⋅(191)' ! !:⋅(!::9<=)'
- 𝑣∗ = + = + = 0.15197

### ( 234(6) !: !?;=

- a𝑦: − 𝑡!9@/" (𝑛 − 𝑚) ⋅ 𝑠 ⋅ √𝑣 ∗ + 1; 𝑦: + 𝑡!9@/" (𝑛 − 𝑚) ⋅ 𝑠 ⋅ √𝑣 ∗ + 1 d = a69.4404 − 2.306 ⋅
  12.1571 ⋅ √1.15197; 69.4404 + 2.306 ⋅ 12.1571 ⋅ √1.15197d = [39.3513; 99.5295]

Na hladině významnosti 𝛼 = 0.05 obdrží student učící se 100 minut počet bodů spadající do intervalu
[39.3513; 99.5295].

### Testy hypotéz pro regresní přímku

Mějme hladinu významnosti 𝛼 pro 𝛼 ∈ [0, 1]. Dále ať 𝐹!9@ (2, 𝑛 − 2) je (1 − 𝛼)-kvantil Fischerova-
Snedecorova rozdělení (F-test) pravděpodobnosti s 2 a 𝑛 − 2 stupni volnosti a ať 𝑏! , 𝑏" jsou bodové
odhady popsané výše. Pak testujeme:
- sdruženou hypotézu pro současné testování parametrů 𝛽! , 𝛽" na hodnoty 𝛽:! , 𝛽: "
  - nulová hypotéza 𝐻: : (𝛽! , 𝛽" ) = ,𝛽:! , 𝛽: " -

  - alternativní hypotéza 𝐻D : (𝛽! , 𝛽" ) ≠ ,𝛽:! , 𝛽: " - ! "
  - testové kritérion 𝑟= h𝑛,𝑏! − 𝛽:! - + 2(∑('+! 𝑥' ),𝑏! − 𝛽:! -,𝑏" − 𝛽: " - + "E ' " (∑('+! 𝑥' "
    ),𝑏" − 𝛽: " - i
  - doplněk kritického oboru 𝑊@ = [0, 𝐹!9@ (2, 𝑛 − 2)]

Příklad. Mějme tutéž tabulku popisující 10 studentů skládajících zkoušku jako v příkladu výše.
Testujeme na hladině významnosti 𝛼 = 0.05, zda pro parametry 𝛽! , 𝛽" platí 𝐻: : (𝛽! , 𝛽" ) =
(20,0.5).

### Počítáme

- testové kritérion 𝑟 ! "
  - 𝑟 = "E' h𝑛,𝑏! − 𝛽:! - + 2(∑('+! 𝑥' ),𝑏! − 𝛽:! -,𝑏" − 𝛽: " - + (∑('+! 𝑥' " ),𝑏" − " 𝛽: " - i !
  - 𝑟 = "=>.>="" (10 ⋅ 0.4755 + 2 ⋅ 690 ⋅ (−0.6896) ⋅ (0.0013) + 66100 ⋅ (0.0013)" )
  - 𝑟 = 0.0123
- doplněk kritického oboru 𝑊:.:> = [0,19.3710]
  - jelikož 0.0123 ∈ [0,19.3710], nezamítáme nulovou hypotézu, dle které (𝛽! , 𝛽" ) = (20,0.5)

### Diagnostika

V rámci diagnostiky regresní analýzy ověřujeme, zda jsou splněny předpoklady, na jejichž základě lze
výše uvedené postupy vhodně použít. Zabýváme se především:
- kritikou metody
  - oveřujeme, zda je možné použít metodu nejmenších čtverců k nalezení vhodné aproximační regresní
    křivky
  - testujeme normalitu, autokorelaci, stejný rozptyl náhodných výběrů
- kritikou modelu
  - ověřujeme, zda byl zvolen vhodný typ regresní funkce
  - testujeme existenci závislosti v datech, ověřujeme kvalitu modelu
  - test modelu
    - typicky předpokládáme, že model má tvar 𝑦 = 𝑦 + ∑('+! 𝛽' 𝑓' (𝑥), tedy vztahujeme se k
      aritmetickému průměru realizací závislé proměnné
    - testujeme pomocí sdruženého testu, zda za tohoto předpokladu jsou všechny parametry nulové,
      tedy pracujeme s nulovou hypotézou 𝐻: ∶ (𝛽! , ⋯ , 𝛽% ) = (0, 0, ⋯ , 0)
  - kvalita modelu ! ∗ "#$
    - počítáme koeficient vícenásobné korelace 𝑟 = #1 − $ ∑#%& ## ' $%⋅# '

    - druhou mocninou koeficentu vícenásobné korelace je koeficient determinace 𝑟 "
    - pokud je koeficient determinace blízký 1, pak nalezený model dobře vyhovuje naměřeným datům
- kritikou dat
  - ověřujeme, zda neexistuje datový bod, který příliš ovlivňuje podobu výsledné regresní funkce
  - takový datový bod může vzniknout kupříkladu chybou měření, pročež se můžeme rozhodnout jej
    zahodit

Pokud v textu najdete chybu, nebudete něčemu rozumět nebo budete mít dojem, že by bylo vhodné něco
doplnit, kontaktujte na discordu uživatele kocotom.
