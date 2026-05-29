# Selected Student SZZ Source: Testování statistických hypotéz, chyby I. a II. druhu, síla testu a základní testy

- Current topic mapping: 34: Testování statistických hypotéz, chyby I. a II. druhu, síla testu a základní testy
- Primary agent: szz-msp-statistics-stochastic
- Selected source: `context/shared/incoming/student-sources/avs_sui_upa_flp_msp_prl_tin-1.pdf`, PDF section(s) 50
- Replaced source: old student HTML split file `old-28--msp-vicevyberove-testy-testy-o-rozdeleni-testy-dobre-shody.md` from `SZZ – NISY.html`
- Selection result: PDF kept because it is more detailed for this mapped SZZ context (6015 words vs 701 words in the previous split).
- Scope note: this PDF comes from a different specialization, so use it as general/student context and prefer local course materials for specialization-specific wording.

## Selected Text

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
