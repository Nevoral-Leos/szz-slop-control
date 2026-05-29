# Topic 32 Study Guide

- Otázka: Pravděpodobnost a náhodné veličiny
- Primary agent: SZZ MSP Statistics Stochastic
- Primary courses: MSP
- Support courses: SUI
- Generated from: studentské materiály + lokální mapy zdrojů v `context/`

## Zdrojové Odkazy

- Aktivní studentský soubor: [old-25--msp-pravdepodobnost-podminena-pravdepodobnost-nezavislost.md](/#/topic/32?file=context%2Fmsp-statistics-stochastic%2Fincoming%2Fstudent-materials%2Fold-25--msp-pravdepodobnost-podminena-pravdepodobnost-nezavislost.md)
- Původní studentský zdroj: [context/shared/incoming/student-sources/avs_sui_upa_flp_msp_prl_tin-1.pdf](/#/topic/32?file=context%2Fshared%2Fincoming%2Fstudent-sources%2Favs_sui_upa_flp_msp_prl_tin-1.pdf)
- Aktivní studentský soubor: [old-26--msp-nahodna-promenna-typy-nahodne-promenne-funkcni-a-ciselne-charakteristiky-vyz.md](/#/topic/32?file=context%2Fmsp-statistics-stochastic%2Fincoming%2Fstudent-materials%2Fold-26--msp-nahodna-promenna-typy-nahodne-promenne-funkcni-a-ciselne-charakteristiky-vyz.md)
- Původní studentský zdroj: [context/shared/incoming/student-sources/avs_sui_upa_flp_msp_prl_tin-1.pdf](/#/topic/32?file=context%2Fshared%2Fincoming%2Fstudent-sources%2Favs_sui_upa_flp_msp_prl_tin-1.pdf)
- Globální výběr studentských zdrojů: [student-source-selection.md](/#/topic/32?file=context%2Fshared%2Fincoming%2Fstudent-source-selection.md)
- Manifest studentských materiálů: [student-materials manifest](/#/topic/32?file=context%2Fshared%2Fincoming%2Fstudent-materials%2Fmanifest.md)

## Doplnění Z Lokálních Materiálů

- partial: Old probability/conditional probability/independence question covers the probability part of current topic 32.
- partial: Old random-variable/distributions question covers the random-variable part of current topic 32.

### Lokální README Mapy

- Source map: [context/msp-statistics-stochastic/incoming/slides/README.md](/#/topic/32?file=context%2Fmsp-statistics-stochastic%2Fincoming%2Fslides%2FREADME.md)

## Topic 32: Probability and Random Variables

- Use the early probability/statistical-inference parts of the MSP lecture sequence as needed.
- [Markov chains.pdf](/#/topic/32?file=context%2Fmsp-statistics-stochastic%2Fincoming%2Fslides%2FMarkov%20chains.pdf): probabilistic-model recap and Markov-property examples.
- [Randomised Algorithms.pdf](/#/topic/32?file=context%2Fmsp-statistics-stochastic%2Fincoming%2Fslides%2FRandomised%20Algorithms.pdf): probability in algorithmic reasoning.


## Studentská Kostra

### Studentská kostra: old-25

### 47. Pravděpodobnost, podmíněná pravděpodobnost, nezávislost.

### Odkaz na video: SZZ: Pravděpodobnost

Video pokrývá témata: Pravděpodobnost. Základní prostor. Jevové pole. Pravděpodobnostní prostor.
Jistý jev, nemožný jev, opačný jev, průnik jevů, sjednocení jevů. Podmíněná pravděpodobnost.
Nezávislé jevy. Úplná pravděpodobnost. Bayesův vzorec.

### Axiomatická definice pravděpodobnosti

Ať Ω ≠ ∅ je konečná a neprázdná, nebo spočetně nekonečná množina výsledků náhodného pokusu. Množinu
Ω nazveme základním prostorem.

### Základní prostor tedy může být například

- Ω = {1, 2, 3, 4, 5, 6}
  - při hodu šestistěnnou kostkou
- Ω = {H, T}
  - při hodu mincí
- Ω = {🔴🔴, 🔴⚫, ⚫🔴, ⚫⚫}
  - při losování dvou karet s ohledem na barvu karty
- Ω = {♥, ♦, ♠, ♣}
  - při losování jedné karty s ohledem na typ karty
- Ω = {H}*{T}
  - Při opakovaném házení mincí do té doby, dokud nepadne ocas

Ať Ω je základní prostor a 𝕊 ⊆ 2Ω je systém podmnožin základního prostoru, kde:

- Ω∈𝕊
  - tedy do systému 𝕊 musí patřit základní prostor
- A∈𝕊⇒Ω\A∈𝕊
  - tedy systém 𝕊 musí být uzavřen na doplněk
- (∀k ∈ ℕ : Ak ∈ 𝕊) ⇒∪! "$% 𝐴" ∈ 𝕊
  - tedy systém 𝕊 musí být uzavřen na spočetné sjednocení (nikoliv pouze na konečné sjednocení)
  - z uzavřenosti na spočetně nekonečné sjednocení plyne uzavřenost na konečné sjednocení, ale z
    uzavřenosti na konečné sjednocení neplyne uzavřenost na spočetné sjednocení

Potom systém 𝕊 nazveme množinovou σ-algebrou (sigma algebrou). Dvojice (Ω, 𝕊) je jevové pole. Pokud
A ∈ 𝕊, pak A je náhodný jev. Náhodný jev je tedy nějaká množina výsledků pokusu.

Alternativně lze říct, že σ-algebra je algebra s nosičem odpovídajícím nějaké podtřídě 2Ω s nulární
operací Ω, s unární operací doplňku vzhledem k Ω a s operací spočetně nekonečného sjednocení.

- Ω = {😳, 👉, 👈}, 𝕊 = {∅, {😳}, {👉, 👈}, {😳, 👉, 👈}}
  - 𝕊 je σ-algebrou, neboť systém 𝕊 obsahuje Ω a je uzavřen na doplněk i na spočetné sjednocení
- Ω = Σ*, 𝕊 = ℒ3
  - 𝕊 není σ-algebrou. Třída regulárních jazyků sice obsahuje Σ* a je uzavřena na doplněk, ale není
    uzavřena na spočetně nekonečné sjednocení

Ať (Ω, 𝕊) je jevové pole. Zobrazení P : 𝕊 → ℝ nazveme pravděpodobností, pokud

- P(Ω) = 1
  - pravděpodobnost jevu daného celým základním prostorem Ω je 1
- ∀A ∈ 𝕊 : P(A) >= 0
  - pravděpodobnost každého jevu je nezáporná
- (∀i, j ∈ ℕ : Ai, Aj ∈ 𝕊 ∧ (i ≠ j ⇒ Ai ∩ Aj = ∅)) ⇒ 𝑃(∪! "$% 𝐴" ) = ∑! "$% 𝑃(𝐴" )
  - pravděpodobnost sjednocení spočetně mnoha po různých dvojicích disjunktních jevů odpovídá součtu
    pravděpodobností těchto jevů

### Ostatní typické vlastnosti pravděpodobnosti přímo vyplývají z uvedených podmínek

- Jelikož Ω = Ω ∪ (∪! "$& ∅) a tedy P(Ω) = P(Ω) ∪ 𝑃(∪! "$% ∅) = 1 + ∑! "$% 𝑃(∅) = 1, pak jistě P(∅)
  = 0
- Pravděpodobnost sjednocení spočetně mnoha jevů jsme zavedli pro disjunktní jevy, proto jistě ∀A ∈
  𝕊 : P(A) + P(Ω \ A) = P(Ω) = 1, tedy P(Ω \ A) = 1 - P(A)
- Ať A ∈ 𝕊. Jelikož každý jev je nějakou podmnožinou Ω (A ⊆ Ω), dále jelikož P(A) + P(Ω \ A) = P(Ω)
  a pravděpodobnost je vždy nezáporná, pak P(A) <= 1

Trojice (Ω, 𝕊, P) se nazývá pravděpodobnostní prostor.

### Ať (Ω, 𝕊, P) je pravděpodobnostní prostor. Definujeme

- jistý jev
  - základní prostor Ω je současně jevem, tedy Ω ∈ 𝕊, který se nazývá také jistý jev
  - platí P(Ω) = 1

  - při provedení pokusu jev Ω jistě nastane, neboť výsledkem pokusu musí být některý prvek jevu Ω
    (všechny možné výsledky pokusu jsou součástí jevu Ω)
- nemožný jev
  - doplněk základního prostoru Ω \ Ω = ∅ je současně jevem, tedy ∅ ∈ 𝕊, který se nazývá také
    nemožný jev
  - platí P(∅) = 0
  - při provedení pokusu jev ∅ zcela jistě nenastane, neboť výsledkem pokusu musí být některý prvek
    základního prostoru Ω, ale žádný takový prvek nepatří do jevu ∅
- opačný jev
  - ať A ∈ 𝕊 je jev. Opačný jev k jevu A značíme Ā, tento jev odpovídá jevu Ω \ A
  - k jevu Ā dojde právě tehdy, pokud nedojde k jevu A
  - platí P(A) = 1 - P(Ω \ A)
  - pokud A ∈ 𝕊, pak z definice jevového pole rovněž vždy platí, že Ā ∈ 𝕊
- průnik jevů
  - ať A, B ∈ 𝕊 jsou jevy. Průnik jevů A, B značíme A ∩ B
  - průnik jevů popisuje jev, při němž dojde současně k jevu A i k jevu B
  - pokud platí, že A, B ∈ 𝕊, pak rovněž vždy A ∩ B ∈ 𝕊, což vyplývá z uzavřenosti 𝕊 na doplněk, na
    spočetné sjednocení a z de Morganových zákonů
  - platí A ∩ B = Ω \ ((Ω \ A) ∪ (Ω \ B))
  - pokud A ∩ B = ∅, pak řekneme, že jevy A, B, jsou neslučitelné, tedy nemohou nikdy nastat
    současně
- sjednocení jevů
  - ať A, B ∈ 𝕊 jsou jevy. Sjednocení jevů A, B značíme A ∪ B
  - sjednocení jevů popisuje jev, při němž dojde k jevu A nebo k jevu B
  - pokud platí, že A, B ∈ 𝕊, pak rovněž vždy A ∪ B ∈ 𝕊, což vyplývá z uzavřenosti 𝕊 na spočetné
    sjednocení
  - platí P(A ∪ B) = P(A) + P(B) - P(A ∩ B)
  - pokud jsou jevy A, B neslučitelné, pak P(A ∪ B) = P(A) + P(B)

Příklad. Losujeme kartu z balíčku karet, v němž jsou rovnoměrně zastoupeny typy ♥, ♦, ♠, ♣. Rovněž
hodíme nepoctivou mincí, na níž padne hlava (H) dvakrát méně často než ocas (T). Pro tento pokus
můžeme zavést pravděpodobnostní prostor (Ω, 𝕊, P), kde

- Ω = {♥H, ♦H, ♠H, ♣H, ♥T, ♦T, ♠T, ♣T}
- 𝕊 = 2Ω
- P({♥H}) = P({♦H}) = P({♠H}) = P({♣H}) = 1/12
- P({♥T}) = P({♦T}) = P({♠T}) = P({♣T}) = 1/6

### Můžeme mluvit například o následujících jevech

- jev A : V rámci pokusu vylosujeme červenou kartu
  - A = {♥H, ♦H, ♥T, ♦T} ∈ 𝕊
  - všimněme si, že jev je nějaká množina výsledků pokusu
  - P(A) = 1/2
    - toto plyne z definice zobrazení P
    - zavedli jsme P({♥H}) = P({♦H}) = 1/12, P({♥T}) = P({♦T}) = 1/6
    - jevy {♥H}, {♦H}, {♥T}, {♦T} jsou po různých dvojicích disjunktní
    - Můžeme využít vztahu 𝑃(∪! "$% 𝐴" ) = ∑! "$% 𝑃(𝐴" ) ♥ ♦ ♥ ♦ ♥ ♦
    - 𝑃({ 𝐻, 𝐻, 𝑇, 𝑇}) = 𝑃({ 𝐻}) + 𝑃({ 𝐻}) + +𝑃({ ♥ 𝑇}) + ♦ 𝑇}) = + + + =

### 𝑃({

& & & & & &' &' ( ( '
- jev B : V rámci pokusu na minci padne ocas
  - B = {♥T, ♦T, ♠T, ♣T}
  - P(B) = 2/3
- jev C : V rámci pokusu vylosujeme kartu typu kříže (♣)
  - C = {♣H, ♣T}
  - P(C) = 1/4
- jev Ω \ C : V rámci pokusu nevylosujeme kartu typu kříže (♣)
  - opačný jev v jevu C
  - Ω \ C = {♥H, ♦H, ♠H, ♥T, ♦T, ♠T}
  - P(Ω \ C) = 1 - P(C) = 3/4
- jev A ∩ C : V rámci pokusu vylosujeme červenou kartu a současně vylosujeme kartu typu kříže (♣)
  - průnik jevů A, C
  - A∩C=∅
  - P(A ∩ C) = 0
  - jevy A, C jsou neslučitelné
- jev A ∪ C : V rámci pokusu vylosujeme červenou kartu nebo kartu typu kříže (♣)
  - sjednocení jevů A, C
  - A ∪ C = {♥H, ♦H, ♥T, ♦T, ♣H, ♣T}
  - jelikož A, C jsou neslučitelné, pak P(A ∪ C) = P(A) + P(C) = 3/4
- jev B ∩ C : V rámci pokusu padne na minci ocas a současně vylosujeme kartu typu kříže (♣)
  - průnik jevů B, C
  - B ∩ C = {♣T}

  - P(B ∩ C) = 1/6
  - jevy B, C nejsou neslučitelné
- jev B ∪ C : V rámci pokusu padne na minci ocas nebo vylosujeme kartu typu kříže (♣)

  - sjednocení jevů B, C
  - B ∪ C = {♥T, ♦T, ♠T, ♣T, ♣H}
  - P(B ∪ C) = P(B) + P(C) - P(B ∩ C) = 2/3 + 1/4 - 1/6 = 3/4

Pozn.: Nemusíme samozřejmě definovat 𝕊 = 2Ω, axiomatická definice pravděpodobnosti povoluje množinu
jevů, která je podtřídou 2Ω, je však třeba splnit podmínky z definice. Pokud nás zajímají pouze výše
uvedené jevy B, C, můžeme klidně zahrnout do množiny jevů pouze je a další jevy, které budou jejich
přítomností vynuceny, tedy Ω, ∅, Ω \ B, Ω \ C, B ∪ C, Ω \ (B ∪ C) a další (v tomto případě 16 jevů).

### Podmíněná pravděpodobnost

Ať (Ω, 𝕊, P) je pravděpodobnostní prostor, A, B ∈ 𝕊 jsou jevy. Pravděpodobnost, že nastane jev B za
předpokladu, že nastal jev A, nazýváme podmíněnou pravděpodobností a značíme P(B|A). Zkráceně lze
číst jako pravděpodobnost B dáno A.

Podívejme se na několik případů, které mohou nastat při vyhodnocování pravděpodobnosti P(B|A):

- B=A
  - v rámci podmíněné pravděpodobnosti P(B|A) víme, že jistě nastal jev A
  - jelikož A = B a omezili jsme základní prostor na jev A, pak B je jistý jev, tedy

### P(B|A) = 1

- B⊂A
  - v rámci podmíněné pravděpodobnosti P(B|A) víme, že jistě nastal jev A
  - zkoumáme-li za této podmínky pravděpodobnost jevu B, nevztahujeme jej teď k celému základnímu
    prostoru Ω (k množině Ω všech možných výsledků pokusu), ale pouze k jevu A, tedy k nějaké
    omezenější množině možných výsledků pokusu (pokud A ≠ Ω)

  - v tomto případě tedy P(B|A) = P(B)/P(A)
  - všimněme si, že P(B)/P(A) >= P(B), tedy tato podmíněná pravděpodobnost je díky omezení
    základního prostoru na A vyšší než pravděpodobnost P(B) vztahovaná k celému základnímu prostoru

- B∩A=∅
  - v rámci podmíněné pravděpodobnosti P(B|A) víme, že jistě nastal jev A
  - současně víme, že jevy A, B jsou v tomto případě disjunktní
  - pokud tedy víme, že jistě nastal jev A, pak není možné, aby za této podmínky nastal jev B
  - v tomto případě tedy P(B|A) = 0

- B∩A≠∅
  - v rámci podmíněné pravděpodobnosti P(B|A) víme, že jistě nastal jev A
  - při zkoumání pravděpodobnosti P(B|A) tedy můžeme omezit základní prostor z celé množiny Ω na
    množinu A
  - výsledky pokusu, které patří do jevu B, ale nepatří do jevu A, nemohly nastat
  - výsledky pokusu, které patří do jevu B a současně patří do jevu A, mohly nastat

  - platí tedy P(B|A) = P(A∩B)/P(A), neboť výrazem P(A∩B) se omezíme pouze na výsledky pokusu, které
    současně spadají do jevu A i do jevu B, a výrazem P(A) omezíme základní prostor

- obecně )(+ ∩ -)
  - poslední předvedený vztah platí obecně, pokud P(A) > 0, tedy 𝑃(𝐵|𝐴) = )(+)

Ať (Ω, 𝕊, P) je pravděpodobnostní prostor, A, B ∈ 𝕊 jsou jevy, přičemž ani jeden z nich není
nemožným jevem. Řekneme, že jevy A, B jsou nezávislé, pokud P(A|B) = P(A) a P(B|A) = P(B), tedy
pravděpodobnost jevu A nijak nezávisí na tom, zda nastal jev B a pravděpodobnost jevu B nijak
nezávisí na tom, zda nastal jev A. Pokud je některý z jevů A, B nemožný, pak jevy A, B rovněž
označíme za nezávislé.

Pokud A, B jsou nezávislé jevy, pak P(A ∩ B) = P(A) · P(B).

Příklad. Vraťme se k příkladu s losováním jedné karty a s jedním hodem nepoctivou mincí nad
pravděpodobnostním prostorem (Ω, 𝕊, P), kde

- Ω = {♥H, ♦H, ♠H, ♣H, ♥T, ♦T, ♠T, ♣T}
- 𝕊 = 2Ω
- P({♥H}) = P({♦H}) = P({♠H}) = P({♣H}) = 1/12
- P({♥T}) = P({♦T}) = P({♠T}) = P({♣T}) = ⅙

### Výsledky si lze znázornit tabulkou

### Nyní můžeme spočítat P(B|A)

- pravděpodobnost, že byla tažena karta typu kříže (♣) za předpokladu, že byla tažena karta typu
  kříže (♣)
  - jev A : byla tažena karta typu kříže
    - A = {♣H, ♣T}
  - jev B : byla tažena karta typu kříže
    - B = {♣H, ♣T}
  - základní prostor je při výpočtu P(B|A) omezen na A = {♣H, ♣T} )(+ ∩ -) )(+)
  - 𝑃(𝐵|𝐴) = = =1 )(+) )(+)

  - fialově je naznačeno, jak jsme omezili základní prostor a současně výsledky pokusu spadající do
    jevu B

- Pravděpodobnost, že byla tažena karta typu kříže (♣) za předpokladu, že byla tažena černá karta
  - jev A : byla tažena černá karta
    - A = {♣H, ♣T, ♠H, ♠T}
  - jev B : byla tažena karta typu kříže
    - B = {♣H, ♣T}
  - základní prostor je při výpočtu P(B|A) omezen na A = {♣H, ♣T, ♠H, ♠T} )(+ ∩ -) )(-) &
  - 𝑃(𝐵|𝐴) = = = )(+) )(+) '

  - modře je naznačeno, jak je omezen základní prostor, červeně jsou naznačeny možné výsledky dle
    jevu B

- Pravděpodobnost, že byla tažena červená karta za předpokladu, že na minci padl ocas
  - jev A : na minci padl ocas
    - {♥T, ♦T, ♠T, ♣T}
  - jev B : byla tažena červená karta
    - {♥H, ♦H, ♥T, ♦T}
  - základní prostor je při výpočtu P(B|A) omezen na A = {♥T, ♦T, ♠T, ♣T} ♥ ♦ ! !(# ∩ &) !({ ), )})
    " ,
  - 𝑃(𝐵|𝐴) = !(#) = !(#) = # =- "

  - modře je naznačeno, jak je omezen základní prostor, červeně jsou naznačeny možné výsledky dle
    jevu B
  - všimněme si, že jevy A, B jsou nezávislé
    - pravděpodobnost, že byla tažena červená karta, nijak nezávisí na tom, zda na minci padl ocas
    - P(A) = 2/3
    - P(B) = 1/2
    - P(B|A) = P(B) = 1/2

- Pravděpodobnost, že byla tažena červená karta za předpokladu, že byla tažena karta typu kříže (♣)
  - jev A : byla tažena karta typu kříže
    - {♣H, ♣T}
  - jev B : byla tažena červená karta
    - {♥H, ♦H, ♥T, ♦T}

  - základní prostor je při výpočtu P(B|A) omezen na A = {♣H, ♣T} )(+ ∩ -) )(∅)
  - 𝑃(𝐵|𝐴) = )(+) = )(+) = 0

  - modře je naznačeno, jak je omezen základní prostor, červeně jsou naznačeny možné výsledky dle
    jevu B

)(+ ∩ -) Uvedený vztah 𝑃(𝐵|𝐴) = )(+) nelze vždy smysluplně použít, neboť mnohdy je výpočet
pravděpodobnosti P(A ∩ B) komplikovanější než výpočet podmíněné pravděpodobnosti P(B|A), pročež se
často setkáme s tímto vzorcem ve tvaru:

### 𝑃(𝐴 ∩ 𝐵) = 𝑃(𝐴) ⋅ 𝑃(𝐵|𝐴)

### 𝑃(𝐴 ∩ 𝐵) = 𝑃(𝐵) ⋅ 𝑃(𝐴|𝐵)

### Úplná pravděpodobnost, Bayesův vzorec

Ať (Ω, 𝕊, P) je pravděpodobnostní prostor. Mějme n po dvojicích disjunktních jevů H1, H2, H3, …, Hn
∈ 𝕊, kde ∪0" $ & 𝐻" = 𝛺 a ∀1 ≤ 𝑘 ≤ 𝑛 ∶ 𝑃(𝐻" ) > 0, tedy systém ∪0" $ & {𝐻" } je rozkladem základního
prostoru Ω.

### Potom ∀𝐴 ∈ 𝕊 platí

0

𝑃(𝐴) = E 𝑃(𝐻" ) ⋅ 𝑃(𝐴 | 𝐻" ) " $& = 𝑃(𝐻& ) ⋅ 𝑃(𝐴 | 𝐻& ) + 𝑃(𝐻' ) ⋅ 𝑃(𝐴 | 𝐻' ) + ⋯ + 𝑃(𝐻0 ) ⋅ 𝑃(𝐴 |
𝐻0 )

čemuž říkáme věta o úplné pravděpodobnosti.

Příklad. Vraťme se opět k příkladu s losováním jedné karty a s jedním hodem nepoctivou mincí nad
pravděpodobnostním prostorem (Ω, 𝕊, P), kde

- Ω = {♥H, ♦H, ♠H, ♣H, ♥T, ♦T, ♠T, ♣T}
- 𝕊 = 2Ω
- P({♥H}) = P({♦H}) = P({♠H}) = P({♣H}) = 1/12
- P({♥T}) = P({♦T}) = P({♠T}) = P({♣T}) = 1/6

### Zaveďme následující jevy

- ♥ = {♥H, ♥T}
- ♦ = {♦H, ♦T}
- ♠ = {♠H, ♠T}
- ♣ = {♣H, ♣T}
- H = {♥H, ♦H, ♠H, ♣H}
- T = {♥T, ♦T, ♠T, ♣T}

jak je znázorněno na obrázku:

Spočtěme nyní pravděpodobnost P(T) pomocí úplné pravděpodobnosti. ♥ ♥ ♦ ♦ ♠ ♠ ♣ ♣ 𝑃(𝑇) = 𝑃( ) ⋅ 𝑃(𝑇|
) + 𝑃( ) ⋅ 𝑃(𝑇| ) + 𝑃( ) ⋅ 𝑃(𝑇| ) + 𝑃( ) ⋅ 𝑃(𝑇| ) 1 2 1 2 1 2 1 2 2 𝑃(𝑇) = ⋅ + ⋅ + ⋅ + ⋅ = 4 3 4 3 4
3 4 3 3

### Podívejme se na význam jednotlivých členů

♥ ♥ ♥
- 𝑃( ) ⋅ 𝑃(𝑇| ) = 𝑃( ∩ 𝑇) ♥
  - pravděpodobnost, že současně nastane jev a jev 𝑇

♦ ♦ ♦ ♦
- 𝑃( ) ⋅ 𝑃(𝑇| ) = 𝑃( ∩ 𝑇)
  - pravděpodobnost, že současně nastane jev a jev 𝑇

- ♠ ) ⋅ 𝑃(𝑇|

### 𝑃( ♠ ) = 𝑃(

♠ ∩ 𝑇)
  - pravděpodobnost, že současně nastane ♠ jev a jev 𝑇

- ♣ ♣ ♣ 𝑃( ) ⋅ 𝑃(𝑇| ) = 𝑃( ∩ 𝑇) ♣
  - pravděpodobnost, že současně nastane jev a jev 𝑇

♥ ♦ ♠ ♣
- podstatné je, že jevy ∩ 𝑇, ∩ 𝑇, ∩ 𝑇, ∩ 𝑇 jsou po různých dvojicích neslučitelné ♥ ♦ ♠ ♣
- zkusme♥ tedy jevy ♦ ∩ 𝑇, ∩ ♠ 𝑇, ∩ 𝑇, ♣ ∩ 𝑇♥ sjednotit: ♦ ♠ ♣
  - ( ∩ 𝑇) ∪ ( ∩ 𝑇) ∪ ( ∩ 𝑇) ∪ ( ∩ 𝑇) = ( ∪ ∪ ∪ )∩ 𝑇=𝛺 ∩

### 𝑇 =𝑇

  - 𝑃(𝛺) ⋅ 𝑃(𝑇|𝛺) = 𝑃(𝛺 ∩ 𝑇) = 𝑃(𝑇)
- ve výsledku provádíme průnik základního prostoru s jevem T, počítáme pouze P(T)

Ať (Ω, 𝕊, P) je pravděpodobnostní prostor. Mějme n po dvojicích disjunktních jevů H1, H2, H3, …, Hn
∈ 𝕊, kde ∪0" $ & 𝐻" = 𝛺 a ∀1 ≤ 𝑘 ≤ 𝑛 ∶ 𝑃(𝐻" ) > 0, tedy systém ∪0" $ & {𝐻" } je rozkladem základního
prostoru Ω. Ať 1 ≤ 𝑗 ≤ 𝑛 a ať A ∈ 𝕊 je jev, kde P(A) > 0. Připomeňme vzorce

P(A ∩ Hj) = P(A) · P(Hj | A) P(A ∩ Hj) = P(Hj) · P(A | Hj)

### Z uvedeného plyne

P(A) · P(Hj | A) = P(Hj) · P(A | Hj) tedy

### 𝑃"𝐻$ & ⋅ 𝑃"𝐴|𝐻$ &

### 𝑃"𝐻$ |𝐴& =

### 𝑃(𝐴)

### 𝑃"𝐻$ & ⋅ 𝑃"𝐴|𝐻$ &

= 𝑃(𝐻% ) ⋅ 𝑃(𝐴|𝐻% ) + 𝑃(𝐻& ) ⋅ 𝑃(𝐴|𝐻& ) + ⋯ + 𝑃(𝐻' ) ⋅ 𝑃(𝐴|𝐻' )

### 𝑃"𝐻$ & ⋅ 𝑃"𝐴|𝐻$ &

= ' ∑( * % 𝑃(𝐻( ) ⋅ 𝑃(𝐴|𝐻( ) pokud P(A) > 0. Tomuto vzorci se říká Bayesův vzorec. Bayesův vzorec
spojuje větu o úplné pravděpodobnosti a vzorec pro výpočet průniku dvou jevů.

### Ve zjednodušeném Bayesově vzorci

### 𝑃"𝐻$ & ⋅ 𝑃"𝐴|𝐻$ &

### 𝑃"𝐻$ |𝐴& =

### 𝑃(𝐴)

### Často nazýváme jednotlivé členy následovně

- 𝑃K𝐻1 |𝐴L
  - aposteriorní pravděpodobnost (pravděpodobnost po provedení experimentu)
- 𝑃K𝐻1 L
  - apriorní pravděpodobnost
- 𝑃K𝐴|𝐻1 L
  - věrohodnost (likelihood)
- 𝑃(𝐴)
  - evidence

V našem příkladu s kartami a mincí můžeme tedy spočítat například ♣ ♣ 𝑃(𝑇) ♣ ⋅ 𝑃( |𝑇)

### 𝑃(𝑇| ) =

### 𝑃( )

Pokud v textu najdete chybu, nebudete něčemu rozumět nebo budete mít dojem, že by bylo vhodné něco
doplnit, kontaktujte na discordu uživatele kocotom.

### Studentská kostra: old-26

### 48. Náhodná proměnná, typy náhodné proměnné, funkční a číselné charakteristiky, významná rozdělení pravděpodobnosti.

Odkaz na video: SZZ: Náhodné veličiny, významná rozdělení pravděpodobnosti

Video pokrývá témata: Náhodné věličiny. Pravděpodobnostní prostor (opakování). Náhodná veličina.
Diskrétní náhodná veličina. Číselné charakteristiky diskrétních náhodných veličin. Významná
diskrétní rozdělení pravděpodobnosti. Alternativní rozdělení pravděpodobnosti. Binomické rozdělení
pravděpodobnosti. Geometrické rozdělení pravděpodobnosti. Hypergeometrické rozdělení
pravděpodobnosti. Poissonovo rozdělení pravděpodobnosti. Spojité náhodné veličiny. Číselné
charakteristiky spojitých náhodných veličin. Významná spojitá rozdělení pravděpodobnosti. Rovnoměrné
rozdělení pravděpodobnosti. Exponenciální rozdělení pravděpodobnosti. Normální rozdělení
pravděpodobnosti. Standardizované normální rozdělení pravděpodobnosti.

### Náhodná proměnná/veličina

Ať (Ω, 𝕊, P) je pravděpodobnostní prostor. Zobrazení X : Ω →ℝ je náhodná veličina na
pravděpodobnostním prostoru (Ω, 𝕊, P), pokud ∀x ∈ ℝ : {ω ∈ Ω | X(ω) <= x} ∈ 𝕊. Jinak řečeno, náhodná
veličina odpovídá nějakému náhodnému pokusu, jehož výsledek dokážeme ohodnotit pomocí reálného
čísla. Následně nás bude zajímat pravděpodobnost, že náhodná veličina nabývá nějaké konkrétní
hodnoty, případně že náhodná veličina nabývá hodnoty z nějakého intervalu.

### Dále definujeme

- [X = x] ≜ {ω ∈ Ω | X(ω) = x}
  - množina všech výsledků náhodného pokusu, kterým náhodná veličina přiřazuje ohodnocení x
- [X < x] ≜ {ω ∈ Ω | X(ω) < x}
  - množina všech výsledků náhodného pokusu, kterým náhodná veličina přiřazuje ohodnocení menší než
    x
- analogicky [X <= x], [X > x], [X >= x], [x < X < y], [x <= X < y], [x < X <= y], [x <= X <= y]
- P(X = x) ≜ P([X = x])
  - pravděpodobnost, že náhodná veličina nabývá hodnoty x
  - syntaktický cukr pro omezení počtu závorek
- P(X < x) ≜ P([X < x])
  - pravděpodobnost, že náhodná veličina nabývá hodnoty menší než x
  - syntaktický cukr pro omezení počtu závorek
- analogicky P(X <= x), P(X > x), P(X >= x), P(x < X < y), P(x <=X < y), P(x < X <= y), P(x <= X <=
  y)

Příklad. Losujeme náhodně dvě karty z balíčku. Po vylosování první karty vrátíme tuto kartu do
balíčku a balíček před dalším výběrem zamícháme. Každá karta může mít červenou (srdce, káry), nebo
černou (piky, kříže) barvu. Základní prostor Ω = {🔴🔴, 🔴⚫, ⚫🔴, ⚫⚫} značí možné výsledky pokusu. 𝕊 =
2Ω, ∀ω ∈ Ω : P({ω}) = 1/4. Mějme náhodnou veličinu X nad pravděpodobnostním prostorem (Ω, 𝕊, P),
která udává, kolikrát byla vytažena červená karta, tedy

X(⚫⚫) = 0, X(🔴⚫) = 1, X(⚫🔴) = 1, X(🔴🔴) = 2.

### Zřejmě

- P(X = 0) = P({ω ∈ Ω | X(ω) = 0}) = P({⚫⚫}) = 1/4
- P(X = 1) = P({ω ∈ Ω | X(ω) = 1}) = P({🔴⚫, ⚫🔴}) = P({🔴⚫}) + P({⚫🔴}) = 1/2
- P(X = 2) = 1/4
- P(X = 3) = 0
- P(X <= 0) = 1/4
- P(X <= 1) = 3/4
- P(X <= 2) = 1
- P(X <= 3) = 1

### Diskrétní náhodná veličina

Ať (Ω, 𝕊, P) je pravděpodobnostní prostor a ať X je náhodná veličina nad tímto pravděpodobnostním
prostorem. X je diskrétní náhodná veličina, pokud je její obor hodnot konečná, nebo spočetně
nekonečná množina. Náhodná veličina X představená v předchozím příkladu je diskrétní náhodná
veličina.

Ať X je diskrétní náhodná veličina nad pravděpodobnostním prostorem (Ω, 𝕊, P) s oborem hodnot A, p :
ℝ → <0, 1> je zobrazení. Zobrazení p je pravděpodobnostní funkcí, pokud

- ∀x ∈ A : p(x) = P(X = x)
- ∀x ∈ ℝ \ A : p(x) = 0

Pravděpodobnostní funkce tedy pro argument x stanovuje, jaká je pravděpodobnost, že diskrétní
náhodná veličina nabývá právě hodnoty x. Pro každou pravděpodobnostní funkci musí platit Σx∈A p(x) =
1.

Ať X je diskrétní náhodná veličina nad pravděpodobnostním prostorem (Ω, 𝕊, P), F : ℝ → <0, 1> je
zobrazení. Zobrazení F je distribuční funkcí, pokud

- ∀x ∈ ℝ : F(x) = P(X <= x)

Distribuční funkce tedy pro argument x stanovuje, jaká je pravděpodobnost, že diskrétní náhodná
veličina nabývá hodnoty x nebo nižší. Pro každou distribuční funkci musí platit limx → -∞

F(x) = 0, limx → ∞ F(x) = 1.

Příklad. Mějme základní prostor Ω = {1, 2, 3, 4, 5, 6, 7, 8, 9, 10}, systém 𝕊 = 2Ω a pravděpodobnost
určenou jako ∀ω ∈ Ω : P({ω}) = 1/10. Nad pravděpodobnostním prostorem (Ω,

𝕊, P) zaveďme diskrétní náhodnou veličinu X, která udává, kolik dělitelů má daný prvek základního
prostoru:

X(1) = 1, X(2) = 2, X(3) = 2, X(4) = 3, X(5) = 2, X(6) = 4, X(7) = 2, X(8) = 4, X(9) = 3, X(10) = 4.

Pravděpodobnostní funkce p udává, jaká je pravděpodobnost, že vybrané číslo má právě x dělitelů.

- p(0) = 0
- p(1) = 1/10
- p(2) = 4/10
- p(3) = 2/10
- p(4) = 3/10
- p(5) = 0

### Pravděpodobnostní funkce graficky (nevykreslené hodnoty jsou zobrazovány na nulu)

Distribuční funkce F udává, jaká je pravděpodobnost, že vybrané číslo má právě x dělitelů nebo méně.

- F(0) = 0
- F(1) = p(1) = 1/10
- F(2) = p(1) + p(2) = 5/10
- F(3) = p(1) + p(2) + p(3) = 7/10
- F(4) = p(1) + p(2) + p(3) + p(4) = 1
- F(5) = 1

### Část distribuční funkce graficky

### Charakteristiky diskrétních náhodných veličin

Ať (Ω, 𝕊, P) je pravděpodobnostní prostor a ať X je diskrétní náhodná veličina nad tímto
pravděpodobnostním prostorem.

Střední hodnota. Střední hodnota EX diskrétní náhodné veličiny X odpovídá očekávané hodnotě, kterou
by diskrétní náhodná veličina nejpravděpodobněji mohla nabývat vzhledem k povaze náhodné veličiny X.
Jde o analogii aritmetického průměru ve statistice. Řekněme, že diskrétní náhodná veličina X nabývá
nenulových hodnot pro elementy a ∈ A. Pak definujeme:

### 𝐸𝑋 = ) (𝑎 ⋅ 𝑝(𝑎))

!∈$

### Pro střední hodnoty EX, EY diskrétních náhodných veličin X, Y platí

- E(X + Y) = EX + EY
- E(X - Y) = EX - EY
- E(cX) = c · EX
- a, b, c ∈ ℝ ⇒ E(a + bX + cY) = a + bEX + cEY
- pokud jsou X, Y nezávislé, pak E(XY) = EX + EY

Rozptyl. Rozptyl DX diskrétní náhodné veličiny X popisuje, jak moc je pravděpodobnost rozptýlena
kolem střední hodnoty EX. Platí

DX = E(X - EX)2

tedy pokud diskrétní náhodná veličina X nabývá nenulových hodnot pro elementy a ∈ A, definujeme

𝐷𝑋 = ) (𝑎 − 𝐸𝑋)% ⋅ 𝑝(𝑎) = −(𝐸𝑋)% + ) (𝑎% ⋅ 𝑝(𝑎)) !∈$ !∈$

### Pro rozptyly DX, DY diskrétních náhodných veličin X, Y platí

- DX, DY > 0
- a ∈ ℝ ⇒ D(a + X) = DX

- a ∈ ℝ ⇒ D(aX) = a2DX

- a, b ∈ ℝ ⇒ D(a + bX) = b2DX
- pokud jsou X, Y nezávislé, pak D(X + Y) = DX + DY
- pokud jsou X, Y nezávislé, pak D(X - Y) = DX + DY

### Významná diskrétní rozdělení pravděpodobnosti

Ať (Ω, 𝕊, P) je pravděpodobnostní prostor a ať X je diskrétní náhodná veličina nad tímto
pravděpodobnostním prostorem.

### Alternativní rozdělení pravděpodobnosti

Náhodná veličina X je náhodná veličina s alternativním rozdělením pravděpodobnosti s parametrem p ∈
<0, 1>, což je psáno jako X ~ A(p), pokud

- p(0) = 1 - p
- p(1) = p

Alternativní rozdělení pravděpodobnosti popisuje počet úspěchů u jednoho provádění pokusu, u nějž
nastane úspěch s pravděpodobností p a neúspěch s pravděpodobností 1 - p. Jiný výsledek pokusu není
možný.

Pro střední hodnotu a rozptyl náhodné veličiny X s alternativním rozdělením pravděpodobnosti platí:

- EX = p
- DX = p(1-p)

Příklad. Hodíme jedenkrát poctivou kostkou. Základní prostor Ω = {1, 2, 3, 4, 5, 6} značí možné
výsledky pokusu. 𝕊 = 2Ω, ∀ω ∈ Ω : P({ω}) = 1/6. Mějme náhodnou veličinu X nad pravděpodobnostním
prostorem (Ω, 𝕊, P), která udává, zda na kostce padlo liché prvočíslo (úspěch) nebo jiné číslo
(neúspěch).

### Zřejmě

- [X = 0] = {1, 2, 4, 6}
- [X = 1] = {3, 5}
- P(X = 0) = 2/3
- P(X = 1) = 1/3

Náhodná veličina X je náhodnou veličinou s alternativním rozdělením pravděpodobnosti X ~ A(1/3).
Pravděpodobnostní funkce je tedy následující:

- p(0) = 2/3
- p(1) = 1/3
- nulová pro ostatní vstupy

### Pravděpodobnostní funkce p(x) graficky

### Distribuční funkce F(x) graficky

### Binomické rozdělení pravděpodobnosti

Náhodná veličina X je náhodná veličina s binomickým rozdělením pravděpodobnosti s parametry n ∈ ℕ, p
∈ <0, 1>, což je psáno jako X ~ Bi(n, p) pokud

&
- ∀k ∈ ℕ : 0 <= k <= n ⇒ 𝑝(𝑘) = ⋅ 𝑝' ⋅ (1 − 𝑝)&(' '

Binomické rozdělení pravděpodobnosti popisuje počet úspěchů u opakovaného provádění pokusu, přičemž
pokusů je provedeno n a jsou na sobě nezávislé. Pravděpodobnost úspěchu každého pokusu se rovná p.
Jiný výsledek pokusu než úspěch/neúspěch není možný. P(X = k) tedy popisuje pravděpodobnost, že
úspěšných bylo právě k provedení pokusu, ostatní pokusy byly neúspěšné. Ve vzorci pravděpodobnostní
funkce binomického rozdělení se objevuje kombinační číslo z toho důvodu, že pokud z n pokusů je
úspěšných právě k, existuje obecně více způsobů, jak něčeho takového dosáhnout (více různých pořadí
úspěchů a neúspěchů při provádění pokusů).

Pro střední hodnotu a rozptyl náhodné veličiny X s binomickým rozdělením pravděpodobnosti platí:

- EX = np
- DX = np(1-p)

Příklad. Hodíme čtyřikrát poctivou mincí, na níž může padnout hlava, nebo ocas. Základní prostor Ω =
{H, T}4. 𝕊 = 2Ω, ∀ω ∈ Ω : P({ω}) = 1/16. Mějme náhodnou veličinu X nad pravděpodobnostním prostorem
(Ω, 𝕊, P), která udává, kolikrát na minci padl ocas.

### Zřejmě

- [X = 0] = {(H, H, H, H)}
- [X = 1] = {(H, H, H, T), (H, H, T, H), (H, T, H, H), (T, H, H, H)}
- …
- P(X = 0) = 1/16
- P(X = 1) = 1/4
- …

Náhodná veličina X je náhodnou veličinou s binomickým rozdělením pravděpodobnosti X ~ Bi(4, 1/2),
neboť provádíme 4 pokusy a pravděpodobnost úspěchu (na poctivé minci padne ocas) je 1/2.
Pravděpodobnostní funkce je tedy následující:

) + * + )(* +
- p(0) = * ⋅ 4%5 ⋅ 4%5 = +, ) + + + )(+ +
- p(1) = + ⋅ 4%5 ⋅ 4%5 = ) ) + % + )(% -
- p(2) = % ⋅ 4%5 ⋅ 4%5 = . ) + - + )(- +
- p(3) = - ⋅ 4%5 ⋅ 4%5 = ) ) + ) + )() +
- p(4) = ) ⋅ 4%5 ⋅ 4%5 = +,
- nulová pro ostatní vstupy

### Pravděpodobnostní funkce p(x) graficky

### Distribuční funkce F(x) graficky

### Diskrétní rovnoměrné rozložení pravděpodobnosti

Náhodná veličina X je náhodná veličina s diskrétním rovnoměrným rozdělením pravděpodobnosti s
parametry a, b ∈ ℕ, kde a <= b, což je psáno jako X ~ Ro(a, b) pokud

- ∀k ∈ ℕ : a <= k <= b ⇒ p(k) = 1/(b - a + 1)

Rovnoměrné rozdělení pravděpodobnosti jednoduše přiřazuje všem přirozeným číslům mezi a a b stejnou
pravděpodobnost.

Pro střední hodnotu a rozptyl náhodné veličiny X s diskrétním rovnoměrným rozdělením
pravděpodobnosti platí:

!/0
- EX = % (0 ( ! / +)! ( +
- DX = +%

Příklad. Hodíme jedenkrát poctivou kostkou. Základní prostor Ω = {1, 2, 3, 4, 5, 6} značí možné
výsledky pokusu. 𝕊 = 2Ω, ∀ω ∈ Ω : P({ω}) = 1/6. Mějme náhodnou veličinu X nad pravděpodobnostním
prostorem (Ω, 𝕊, P), která udává výsledek hodu.

### Zřejmě

- [X = 1] = {1}
- [X = 2] = {2}
- …
- P(X = 1) = 1/6
- P(X = 2) = 1/6
- …

Náhodná veličina X je náhodnou veličinou s diskrétním rovnoměrným rozdělením pravděpodobnosti X ~
Ro(1, 6). Pravděpodobnostní funkce je tedy následující:

- ∀k ∈ Ω : p(k) = 1/6
- nulová pro ostatní vstupy

### Pravděpodobnostní funkce p(x) graficky

### Distribuční funkce F(x) graficky

### Geometrické rozdělení pravděpodobnosti

Náhodná veličina X je náhodná veličina s geometrickým rozdělením pravděpodobnosti s parametrem p ∈
<0, 1>, což je psáno jako X ~ Ge(p) pokud

- ∀k ∈ ℕ+ : p(k) = p · (1-p)k-1

Geometrické rozdělení pravděpodobnosti popisuje počet opakovaného provádění nezávislého pokusu,
který je prováděn tak dlouho, dokud pokus neskončí úspěchem. Pravděpodobnost úspěchu každého pokusu
se rovná p. Jiný výsledek pokusu než úspěch/neúspěch není možný. P(X = k) tedy popisuje
pravděpodobnost, že k. pokus byl úspěšný a všechny předchozí pokusy byly neúspěšné.

Zřejmě F(k) = 1 - (1 - p)k, což lze odvodit pomocí součtu konečně mnoha členů geometrické
posloupnosti.

Geometrické rozdělení pravděpodobnosti se někdy definuje i pro nulu, v takovém případě
- p(k) = p · (1-p)k
- F(k) = 1 - (1 - p)k+1

Pro střední hodnotu a rozptyl náhodné veličiny X s geometrickým rozdělením pravděpodobnosti platí:

+
- EX = 3 +(3
- DX = 3!

Příklad. Házíme poctivou mincí tak dlouho, dokud nepadne ocas. Výsledek jednoho hodu je hlava (H),
nebo ocas (T). Základní prostor popišme regulárním výrazem Ω = {H}*{T}. 𝕊 = 2Ω, ∀ω ∈ Ω : P({ω}) =
2-|ω|. Mějme náhodnou veličinu X nad pravděpodobnostním prostorem (Ω, 𝕊, P), která udává, kolikrát
pokusů bylo třeba provést, než na minci padl ocas.

### Zřejmě

- [X = 1] = {T}
- [X = 2] = {HT}

- [X = 3] = {HHT}
- [X = 4] = {HHHT}
- …
- P(X = 1) = P({T}) = 1/2
- P(X = 2) = P({HT}) = 1/4
- P(X = 3) = P({HHT}) = 1/8
- P(X = 4) = P({HHHT}) = 1/16
- …

Náhodná veličina X je náhodnou veličinou s geometrickým rozdělením pravděpodobnosti X ~ Ge(1/2).
Pravděpodobnostní funkce je tedy následující:

- ∀k ∈ ℕ+ : p(k) = (1/2) · (1/2)k-1 = (1/2)k
- nulová pro ostatní vstupy

### Část pravděpodobnostní funkce p(x) tedy vypadá takto

### Část distribuční funkce F(x) tedy vypadá takto

Geometrické rozdělení pravděpodobnosti je jediné diskrétní rozdělení pravděpodobnosti, které má
vlastnost bezpaměťovosti, jež je významná v Markovských procesech:

P(X > m + n | X > m) = P(X > n)

Zřejmě P(X > m + n | X > m) = P(X > m + n ∧ X > m)/P(X > m) = P(X > m + n)/P(X > m), tedy vlastnost
bezpaměťovosti lze zapsat jako

P(X > m + n) = P(X > n)P(X > m) (1 - F(m + n)) = (1 - F(n))(1 - F(m))

Ať X ~ Ge(p) je náhodná veličina nad nějakým pravděpodobnostním prostorem (Ω, 𝕊, P). Aby geometrické
rozdělení pravděpodobnosti bylo bezpaměťové, muselo by tedy platit

(1 - (1 - (1 - p)m+n)) = (1 - (1 - (1 - p)n))(1 - (1 - (1 - p)m)) (1 - p)m+n = (1 - p)n(1 - p)m

což zřejmě platí, tedy geometrické rozdělení pravděpodobnosti je bezpaměťové.

### Hypergeometrické rozdělení pravděpodobnosti

Náhodná veličina X je náhodná veličina s hypergeometrickým rozdělením pravděpodobnosti s parametry
N, M, n ∈ ℕ, kde M, n <= N což je psáno jako X ~ Hg(N, M, n) pokud

### 𝑀⋅𝑁−𝑀

- ∀max{0, n - (N - M)} <= k <= min{n, M} : p(k) = 𝑘 𝑁 𝑛−𝑘 𝑛

V kontextu hypergeometrického rozdělení pravděpodobnosti má parametr N význam počtu elementů v
nějakém souboru, parametr M značí počet těchto elementů, které mají nějakou sledovanou vlastnost a n
počet výběrů z daného souboru, přičemž po provedení výběru element nevracíme zpět do souboru. To je
rozdíl oproti binomickému rozdělení, které by se dalo vysvětlit obdobně, avšak s tím rozdílem, že po
provedení pokusu bychom element vrátili zpět do souboru (mohl by být vybrán i v dalším pokusu). V
případě hypergeometrického rozdělení tedy existuje určitá závislost mezi jednotlivými provedeními
pokusu.

Diskrétní náhodná veličina s hypergeometrickým rozdělením pravděpodobnosti popisuje, kolik vybraných
elementů z daného souboru má danou sledovanou vlastnost.

Je třeba zavést podmínky M <= N, neboť počet elementů s danou vlastností může být nanejvýš roven
počtu elementů v souboru, n <= N, neboť nanejvýš můžeme ze souboru vybrat N elementů, protože
vybraný element již nevracíme zpět mezi ostatní.

Pravděpodobnostní funkce je definovaná pro k splňující max{0, n - (N - M)} <= k <= min{n, M}, aby
byla jednotlivá kombinační čísla korektní.

Pro střední hodnotu a rozptyl náhodné veličiny X s hypergeometrickým rozdělením pravděpodobnosti
platí:

4
- EX = 𝑛 ⋅ 5 4 4 5(&
- DX = 𝑛 ⋅ ⋅ 41 − 5⋅ 5 5 5(+

Příklad. Máme deset karet, mezi nimiž jsou čtyři esa (A1, A2, A3, A4). Zbytek karet má jiné
ohodnocení (7, 8, 9, J, Q, K). Vybíráme bez vracení do balíčku tři karty. Mějme náhodnou veličinu X
nad pravděpodobnostním prostorem (Ω, 𝕊, P), která udává, kolik z vybraných karet odpovídá esu.

### Zřejmě

- [X = 0] = {789, 78J, 78Q, 78K, …}
- [X = 1] = {A178, A179, A17J, A17Q, …}
- [X = 2] = {A1A27, A1A28, A1A29, A1A2J, …}
- [X = 3] = {A1A2A3, A1A2A4, A1A3A2, A1A3A4, …}

Náhodná veličina X je náhodnou veličinou s hypergeometrickým rozdělením pravděpodobnosti X ~ Hg(10,
4, 3), neboť vybíráme z 10 karet (N = 10), pouze 4 karty mají sledovanou vlastnost (M = 4) a
vybíráme právě 3 karty bez vracení (n = 3). Pravděpodobnostní funkce je tedy následující:

4⋅ 6
- ∀0 <= k <= 3 : p(k) = 𝑘 10 3−𝑘 3
- nulová pro ostatní vstupy

### Tedy

4⋅6 1
- p(0) = 0103 = 6 3 4⋅6
- p(1) = 1102 = 12 3 4⋅6 3
- p(2) = 2101 = 10 3 4⋅6 1
- p(3) = 3100 = 30 3

### Pravděpodobnostní funkce p(x) tedy vypadá takto

### Distribuční funkce F(x) tedy vypadá takto

### Poissonovo rozdělení pravděpodobnosti

Náhodná veličina X je náhodná veličina s Poissonovým rozdělením pravděpodobnosti s parametrem λ > 0,
což je psáno jako X ~ Po(λ) pokud

6"
- ∀k ∈ ℕ : p(k) = '! ⋅ 𝑒 (6

Poissonovo rozdělení pravděpodobnosti popisuje počet událostí za jednotku času, pokud je dán
průměrný počet událostí λ za jednotku času. Jde o takové události, které

- nastávají izolovaně (nemůže nastat ve stejný okamžik táž událost vícekrát)
- nastávají nezávisle na sobě (jeden výskyt události neovlivňuje další výskyty události)
- pravděpodobnost výskytu události v nějakém intervalu (t, t+h) závisí na šířce intervalu h, nikoliv
  na umístění intervalu v rámci časové osy t

Procesu splňujícímu tyto podmínky se říká Poissonovský proces.

Poissonovo rozdělení lze vztahovat k libovolné časové jednotce, parametr λ je vztažený vůči ní. Toto
rozdělení je možné použít i pro jiné veličiny, než je čas, například pro vzdálenost.

Pro střední hodnotu a rozptyl náhodné veličiny X s Poissonovým rozdělením pravděpodobnosti platí
překvapující vztahy:

- EX = λ
- DX = λ

Příklad. V nemocnici se narodí průměrně tři miminka za den. Narození miminek považujeme za
Poissonovský proces. Mějme náhodnou veličinu X nad pravděpodobnostním prostorem (Ω, 𝕊, P), která
udává, kolik miminek se v porodnici narodilo za den.

### Zřejmě

      - #
- P(X = 0) = p(0) = *! ⋅ 𝑒 (- = 0.0498
      - $
- P(X = 1) = p(1) = +! ⋅ 𝑒 (- = 0.1494

      - !
- P(X = 2) = p(2) = %! ⋅ 𝑒 (- = 0.2240
      - %
- P(X = 3) = p(3) = -! ⋅ 𝑒 (- = 0.2240
      - &
- P(X = 4) = p(4) = )! ⋅ 𝑒 (- = 0.1680
- …
      - !#
- P(X = 20) = p(20) = %*! ⋅ 𝑒 (- = 7.1354 · 10-11
- …

Existuje tedy nenulová pravděpodobnost pro narození libovolného počtu miminek během dne.

Náhodná veličina X je náhodnou veličinou s Poissonovým rozdělením pravděpodobnosti X ~ Po(3). Jako
jednotku jsme zvolili den. Pravděpodobnostní funkce je tedy následující:

      - "
- ∀k ∈ ℕ : p(k) = ⋅ 𝑒 (- '!
- nulová pro ostatní vstupy

### Část pravděpodobnostní funkce p(x) tedy vypadá takto

### Část distribuční funkce F(x) tedy vypadá takto

### Spojitá náhodná veličina

Ať (Ω, 𝕊, P) je pravděpodobnostní prostor a ať X je náhodná veličina nad tímto pravděpodobnostním
prostorem. X je spojitá náhodná veličina, pokud existuje reálné zobrazení f : ℝ → ℝ takové, že

- ∀x ∈ ℝ : f(x) >= 0

  - tedy funkce je v každém bodě nezáporná 0
- ∀a, b ∈ ℝ ∪ {∞, -∞} : a < b ⇒ P(a < X < b) = ∫! 𝑓(𝑥) 𝑑𝑥
  - tedy pravděpodobnost, že náhodná veličina nabývá hodnoty na nějakém intervalu, je dána určitým
    Newtonovým integrálem funkce f přes tento interval

Funkci f nazeveme funkcí hustoty rozdělení pravděpodobnosti. U diskrétní náhodné veličiny musel být
součet všech nenulových obrazů pravděpodobnostní funkce roven 1. Zde se potýkáme se spojitým oborem
hodnot, tedy musí platit

0 𝑙𝑖𝑚 ∫ 𝑓(𝑥) 𝑑𝑥 = 1, ! →(9,0→9 !

tedy určitý integrál funkce f(x) přes celou reálnou osu musí být roven 1.

Při vyhodnocování pravděpodobnosti, že spojitá náhodná veličina nabývá hodnoty na nějakém intervalu
(a, b), <a, b), (a, b>, <a, b> jsou otevřené a uzavřené intervaly zaměnitelné. Stejně tak jsou
zaměnitelné ostré a neostré relace uspořádání <, >, <=, >= , tedy

P(a < X < b) = P(a <= X < b) = P(a < X <= b) = P(a <= X <= b)

pro a < b.

U spojité náhodné veličiny typicky vyjadřujeme pravděpodobnost, že veličina nabývá nějaké hodnoty na
intervalu. Pravděpodobnost, že spojitá náhodná veličina nabývá jedné konkrétní hodnoty, je vždy
nulová:

! P(X = a) = P(a <= X <= a) = ∫! 𝑓(𝑥) 𝑑𝑥 = F(a) - F(a) = 0,

kde F(x) je primitivní k f(x).

Ať (Ω, 𝕊, P) je pravděpodobnostní prostor a ať X je spojitá náhodná veličina nad tímto
pravděpodobnostním prostorem. Podobně jako u diskrétních náhodných veličin definujeme (kumulativní)
distribuční funkci spojité náhodné veličiny X F(x) jako

F(x) = P(X <= x),

tedy pravděpodobnost, že spojitá náhodná veličina X nabývá hodnoty nižší než X. Tu definujeme pomocí
integrálu:

! F(a) = P(X <= a) = P(-∞ < X < a) = ∫(9 𝑓(𝑥) 𝑑𝑥

Jinak řečeno, integrujeme funkci hustoty rozdělení pravděpodobnosti přes reálnou osu od -∞ až do
bodu a.

### Pro distribuční funkci platí

- F’(x) = f(x)
  - tedy hustota rozdělení pravděpodobnosti spojité náhodné veličiny je derivací distribuční funkce
- limx →-∞ F(x) = 0
- limx →∞ F(x) = 1
- F(x) je neklesající funkce
- P(X <= a) = F(a)
- P(X >= a) = 1 - F(a)
- P(a < X < b) = P(X < b) - P(X < a) = F(b) - F(a)

### Charakteristiky spojitých náhodných veličin

Ať (Ω, 𝕊, P) je pravděpodobnostní prostor a ať X je spojitá náhodná veličina nad tímto
pravděpodobnostním prostorem. Zatímco u diskrétních náhodných veličin se střední hodnota a rozptyl
počítaly pomocí sumy, v případě spojitých náhodných veličin využijeme integraci

### Střední hodnota. Definujeme střední hodnotu EX

9 𝐸𝑋 = A 𝑥 ⋅ 𝑓(𝑥) 𝑑𝑥 (9

### Rozptyl. Definujeme rozptyl DX

9 9 % 𝐷𝑋 = A (𝑥 − 𝐸𝑋) ⋅ 𝑓(𝑥) 𝑑𝑥 = A 𝑥 % ⋅ 𝑓(𝑥) 𝑑𝑥 − (𝐸𝑋)% (9 (9

### Významná spojitá rozdělení pravděpodobnosti

Ať (Ω, 𝕊, P) je pravděpodobnostní prostor a ať X je spojitá náhodná veličina nad tímto
pravděpodobnostním prostorem.

### Spojité rovnoměrné (uniformní) rozložení pravděpodobnosti

Spojitá náhodná veličina X je náhodná veličina se spojitým rovnoměrným rozdělením pravděpodobnosti s
parametry a, b ∈ ℝ, kde a < b, což je psáno jako X ~ Uni(a, b) pokud

+
- ∀x ∈ ℝ : a <= x <= b ⇒ f(x) = 0 ( !
- jinak je hodnota hustoty rozdělení pravděpodobnosti nulová

Jde o takovou spojitou náhodnou veličinu, kde je hustota rozdělení pravděpodobnosti na intervalu <a,
b> konstantní a všude jinde je nulová. To znamená, že pokud <a1, b1>, <a2, b2>

jsou dva podintervaly intervalu <a, b> takové, že b1 - a1 = b2 - a2, pak P(a1 < X < b1) = P(a2 < X <
b2), tedy pravděpodobnost, že spojitá náhodná veličina nabývá hodnoty z prvního intervalu je stejná,
jako že nabývá hodnoty z druhého intervalu.

### Distribuční funkci F(x) lze vyjádřit ∀x ∈ ℝ jako

- x < a ⇒ F(x) = 0 ;(!
- a <= x < b ⇒ F(x) = 0 ( !

- b <= x ⇒ F(x) = 1

Pro střední hodnotu a rozptyl náhodné veličiny X se spojitým rovnoměrným rozdělením pravděpodobnosti
platí:

!/0
- EX = % (0 ( !)!
- DX = +%

Příklad. Starožitné kukačky se dopustí jediného mohutného zakukání každých 15 minut. Štěně vběhne do
starožitnictví v náhodný okamžik a vyplašené uteče, jakmile kukačky zakukají. Mějme náhodnou
veličinu X nad pravděpodobnostním prostorem (Ω, 𝕊, P), která udává dobu čekání na zakukání kukaček.

Náhodná veličina X je spojitou náhodnou veličinou se spojitým rovnoměrným (uniformním) rozdělením
pravděpodobnosti X ~ Uni(0, 15).

### Platí ∀x ∈ ℝ

- x < 0 ⇒ f(x) = 0

- 0 <= x <= 15 ⇒ f(x) = 1/15
- x > 15 ⇒ f(x) = 0

- x < 0 ⇒ F(x) = 0
- 0 <= x <= 15 ⇒ F(x) = x/15
- x > 15 ⇒ F(x) = 1

### Můžeme spočítat například

- pravděpodobnost, že štěně stráví ve starožitnictví méně než 2 minuty

  - P(X <= 2) = F(2) = 2/15
- pravděpodobnost, že štěně stráví ve starožitnictví více než 10 minut
  - P(X >= 10) = 1 - P(X <= 10) = 1 - F(10) = 1/3
- pravděpodobnost, že štěně stráví ve starožitnictví méně než 8, ale více než 5 minut
  - P(5 <= X <= 8) = F(8) - F(5) = 8/15 - 5/15 = 1/5
- pravděpodobnost, že štěně ve starožitnictví stráví přesně 2 minuty
  - P(2 <= X <= 2) = F(2) - F(2) = 0
- pravděpodobnost, že štěně ve starožitnictví stráví čas mezi 2 minutami a 2 minutami a 1 sekundou
  - P(2 <= X <= 2 + 1/60) = F(2 + 1/60) - F(2) = 1/900

### Část funkce hustoty rozdělení pravděpodobnosti f(x) tedy vypadá takto

### Část distribuční funkce F(x) tedy vypadá takto

### Exponenciální rozdělení pravděpodobnosti

Spojitá náhodná veličina X je náhodná veličina s exponenciálním rozdělením pravděpodobnosti s
parametrem λ > 0, což je psáno jako X ~ Exp(λ) pokud ∀x ∈ ℝ:

- x < 0 ⇒ f(x) = 0
- x >= 0 ⇒ f(x) = λe-λx

Jde o takovou spojitou náhodnou veličinu, kde parametr λ popisuje průměrný počet událostí za
jednotku času, přičemž události splňují vlastnost Poissonova procesu:

- nastávají izolovaně (nemůže nastat ve stejný okamžik táž událost vícekrát)
- nastávají nezávisle na sobě (jeden výskyt události neovlivňuje další výskyty události)
- pravděpodobnost výskytu události v nějakém intervalu (t, t+h) závisí na šířce intervalu h, nikoliv
  na umístění intervalu v rámci časové osy t

Spojitá náhodná veličina X s exponenciálním rozdělením pravděpodobnosti tedy popisuje, jaká je
pravděpodobnost, že doba mezi dvěma událostmi, které se odehrají po sobě, bude z nějakého intervalu
<a, b>.

Toto rozdělení je svázáno s diskrétním Poissonovým rozdělením pravděpodobnosti. Zatímco Poissonovo
rozdělení popisuje počet událostí za jednotku času, exponenciální rozdělení popisuje dobu čekání
mezi dvěma takovými událostmi. V případě Poissonova rozdělení i v případě exponenciálního rozdělení
je parametr λ průměrný počet událostí za jednotku času.

### Distribuční funkci F(x) lze vyjádřit ∀x ∈ ℝ jako

- x < 0 ⇒ F(x) = 0
- x >= 0 ⇒ F(x) = 1 - e-λx

Pro střední hodnotu a rozptyl náhodné veličiny X s exponenciálním rozdělením pravděpodobnosti platí:

+
- EX = 6 +
- DX = 6!

Exponenciální rozdělení se někdy obecněji definuje jako rozdělení se dvěma parametry X ~ Exp(λ, a),
kde nový parametr a >= 0 vyjadřuje spodní hranici doby mezi dvěma událostmi, tedy doba mezi dvěma
událostmi v takovém případě nemůže být z intervalu <0, a) pro a > 0. Jde o posunuté exponenciální
rozdělení. V takovém případě ∀x ∈ ℝ:

- x < a ⇒ f(x) = 0

- x >= a ⇒ f(x) = λe-λ(x-a)

- x < a ⇒ F(x) = 0
- x >= a ⇒ F(x) = 1 - e-λ(x-a)

Příklad. Jednosměrkou projíždí automobily. Průjezd těchto automobilů považujeme za Poissonovský
proces. Průměrná doba mezi průjezdem dvou automobilů jednosměrkou činí 12 minut. Mějme náhodnou
veličinu X nad pravděpodobnostním prostorem (Ω, 𝕊, P), která udává, jaká doba uběhne mezi průjezdem
dvou automobilů jednosměrkou.

Náhodná veličina X je spojitou náhodnou veličinou s exponenciálním rozdělením pravděpodobnosti

X ~ Exp(1/12), neboť pracujeme s minutami jakožto s jednotkou. Událost nastává průměrně po 12
minutách, tedy za 1 minutu průměrně nastane 1/12 události průjezdu automobilu jednosměrkou.

Pozn.: Můžeme samozřejmě vybrat jinou jednotku, například hodiny. Poté pracujeme s náhodnou
veličinou s exponenciálním rozdělením pravděpodobnosti Y ~ Exp(5), neboť za hodinu průměrně nastane
těchto událostí 5. Při práci s hustotou rozdělení pravděpodobnosti a s distribuční funkcí poté
musíme myslet na to, jaké jednotky jsme zvolili, a dosazovat do těchto funkcí argumenty převedené na
tuto jednotku.

### Platí ∀x ∈ ℝ

- x < 0 ⇒ f(x) = 0 $ +
- 0 <= x ⇒ f(x) = ⋅ 𝑒 ($!⋅; +%

- x < 0 ⇒ F(x) = 0 $
- 0 <= x ⇒ F(x) = 1 − 𝑒 ($!⋅;

Pro každý neprázdný interval na kladné poloose reálných čísel tedy existuje nenulová
pravděpodobnost, že doba mezi průjezdem dvou automobilů jednosměrkou bude právě v tomto intervalu.

### Můžeme spočítat například

- pravděpodobnost, že dva automobily po sobě projedou za méně než 12 minut
  - P(X < 12) = F(12) = 1 - e-(1/12) · 12 = 1 - 1/e = 0.63212
- pravděpodobnost, že dva automobily po sobě projedou za více než 12 minut
  - P(X > 12) = 1 - F(12) = e-(1/12) · 12 = 1/e = 0.36788
- pravděpodobnost, že dva automobily po sobě projedou v intervalu mezi 1 a 2 minutami
  - P(1 < X < 2) = F(2) - F(1) = 0.07356
- pravděpodobnost, že dva automobily po sobě projedou v intervalu mezi 11 a 12 minutami
  - P(11 < X < 12) = F(12) - F(11) = 0.03197
- pravděpodobnost, že dva automobily po sobě projedou v intervalu mezi 111 a 112 minutami
  - P(111 < X < 112) = F(112) - F(111) = 0.00000768

V případě spojité náhodné veličiny Y ~ Exp(5), kde jako jednotku používáme hodiny, bychom některé
předchozí výpočty vyjádřili takto:

- pravděpodobnost, že dva automobily po sobě projedou za méně než 12 minut

  - 12 minut je 1/5 hodiny
  - P(Y < 1/5) = F(1/5) = 1 - e-(5) · 1/5 = 1 - 1/e = 0.63212
- pravděpodobnost, že dva automobily po sobě projedou v intervalu mezi 1 a 2 minutami
  - 1 minuta je 1/60 hodiny, 2 minuty jsou 1/30 hodiny
  - P(1/60 < Y < 1/30) = F(1/30) - F(1/60) = (1 - e-(5) · 1/30) - (1 - e-(5) · 1/60) = e-(5) · 1/60
    - e- (5) · 1/30 = 0.07356

Výsledky jsou stejné jako v případě spojité náhodné veličiny X.

### Část funkce hustoty rozdělení pravděpodobnosti f(x) tedy vypadá takto

### Část distribuční funkce F(x) tedy vypadá takto

Exponenciální rozdělení pravděpodobnosti je jediné spojité rozdělení pravděpodobnosti, které má
vlastnost bezpaměťovosti, jež je významná v Markovských procesech: P(X > m + n | X > m) = P(X > n)
Na základě vlastnosti memorylessness platí následující: (k = m, t = n)

### Potom tedy můžeme psát

P(X > m + n) = P(X > n)P(X > m) (1 - F(m + n)) = (1 - F(n))(1 - F(m))

Ať X ~ Exp(λ) je náhodná veličina nad nějakým pravděpodobnostním prostorem (Ω, 𝕊, P). Aby
exponenciální rozdělení pravděpodobnosti bylo bezpaměťové, muselo by tedy platit

(1 - (1 - e-λ(m + n))) = (1 - (1 - e-λn))(1 - (1 - e-λm)) e-λ(m + n) = e-λne-λm

což zřejmě platí, tedy exponenciální rozdělení pravděpodobnosti je bezpaměťové.

### Normální (Gaussovo) rozdělení pravděpodobnosti

Spojitá náhodná veličina X je náhodná veličina s normálním rozdělením pravděpodobnosti s parametry
µ, σ2 ∈ ℝ, σ2 > 0, což je psáno jako X ~ N(µ, σ2) pokud ∀x ∈ ℝ:

'()'*)! +
- 𝑓(𝑥) = ! ⋅ 𝑒 !⋅-! √%⋅>⋅?

Jde o nejvýznamnější rozdělení pravděpodobnosti, které popisuje velké množství reálných jevů. Pomocí
něj lze také za určitých okolností poměrně přesně aproximovat různá další rozdělení
pravděpodobnosti.

Distribuční funkce normálního rozdělení je vyšší transcendentní funkce, tedy není možné ji vyjádřit
pomocí konečně mnoha složení elementárních funkcí. Hodnoty distribuční funkce normálního rozdělení
se aproximují pomocí numerických metod.

Parametru µ se říká střední hodnota normálního rozdělení a určuje bod, kde f(x) dosahuje maxima.
Parametr σ2 je rozptylem normálního rozdělení a vyjadřuje, jak moc jsou vysoké hodnoty funkce
hustoty rozdělení pravděpodobnosti rozptýleny kolem střední hodnoty.

Pro střední hodnotu a rozptyl náhodné veličiny X s normálním rozdělením pravděpodobnosti tedy platí:

- EX = µ
- DX = σ2

V tomto případě jsou střední hodnota a rozptyl přímo parametry rozdělení.

Pravidlo tří σ (tří sigma). Ať X je spojitá náhodná veličina s normálním rozdělením pravděpodobnosti
X ~ N(µ, σ2). Pravidlo tří sigma říká, že pravděpodobnost, že náhodná veličina X nabývá hodnoty z
intervalu

- <µ-σ, µ+σ> je asi 68,27 %
- <µ-2σ, µ+2σ> je asi 95,45 %
- <µ-3σ, µ+3σ> je asi 99,73 %

Příklad. Mějme tři spojité náhodné veličiny X ~ N(2, 4), Y ~ N(2, 16), Z ~ N(2, 1). Grafy hustoty
rozdělení pravděpodobnosti těchto spojitých náhodných veličin jsou zčásti vyobrazeny na následujícím
obrázku (X je vyznačeno modře, Y zeleně, Z fialově):

Je zřejmé, že v bodě [2, f(2)] nabývají všechny funkce maxima, neboť všechny tyto veličiny mají
střední hodnotu 2. Nižší rozptyl značí vyšší kumulaci pravděpodobnosti u střední hodnoty a naopak.

Následující graf ukazuje část numericky spočítané distribuční funkce těchto spojitých náhodných
veličin:

### Standardizované normální rozdělení pravděpodobnosti

Standardizované normální rozdělení pravděpodobnosti je rozdělení U ~ N(0, 1), tedy odpovídá spojité
náhodné veličině s normálním rozdělením pravděpodobnosti, kde µ = 0, σ2 = 1. Distribuční funkce
spojité náhodné veličiny se standardizovaným normálním rozdělením pravděpodobnosti se značí Φ(x) a
hodnoty této funkce se nacházejí v statistických tabulkách.

Pro střední hodnotu a rozptyl náhodné veličiny X se standardizovaným normálním rozdělením
pravděpodobnosti platí:

- EX = 0
- DX = 1

Motivací za standardizovaným normálním rozdělením pravděpodobnosti je fakt, že každá spojitá náhodná
veličina s normálním rozdělením pravděpodobnosti je převoditelná na spojitou náhodnou veličinu se
standardizovaným normálním rozdělením pravděpodobnosti. Při běžných výpočtech je tedy možné každou
veličinu X ~ N(µ, σ2) převést na U ~ N(0, 1) a hodnoty distribuční funkce Φ(x) vyčíst z tabulek.

Ať U ~ N(0, 1) je spojitá náhodná veličina se standardizovaným normálním rozdělením pravděpodobnosti
a ať X ~ N(µ, σ2) je spojitá náhodná veličina s normálním rozdělením pravděpodobnosti. Pak platí:

### 𝑋 − 𝜇

### 𝑈 = 𝜎

𝑏 − 𝜇 𝑏 − 𝜇 𝑃(𝑋 < 𝑏) = 𝑃 H𝑈 < I = 𝛷H I 𝜎 𝜎 𝑎 − 𝜇 𝑎 − 𝜇 𝑃(𝑋 > 𝑎) = 𝑃 4𝑈 > 5 = 1 − 𝛷4 5 𝜎 𝜎 𝑎 − 𝜇 𝑏 −
𝜇 𝑏 − 𝜇 𝑎 − 𝜇 𝑃(𝑎 < 𝑋 < 𝑏) = 𝑃 H < 𝑈 < I = 𝛷H I−𝛷4 5 𝜎 𝜎 𝜎 𝜎

Na následujícím obrázku lze vidět část grafu funkce hustoty rozdělení pravděpodobnosti f(x)
standardizovaného normálního rozdělení pravděpodobnosti U ~ N(0, 1). Všimněme si pravidla tří sigma
(intervaly <-1, 1>, <-2, 2>, <-3, 3>):

Na následujícím obrázku lze vidět část grafu distribuční funkce F(x) standardizovaného normálního
rozdělení pravděpodobnosti U ~ N(0, 1):

### Některé další méně obvyklé číselné charakteristiky

Ať (Ω, 𝕊, P) je pravděpodobnostní prostor a ať X je náhodná veličina nad tímto pravděpodobnostním
prostorem.

Šikmost. Šikmost náhodné veličiny X je číselná charakteristika a3(X), která popisuje míru nesymetrie
náhodné veličiny. Pokud jsou hodnoty náhodné veličiny symetricky rozprostřeny kolem střední hodnoty,
pak je šikmost náhodné veličiny nulová. Kladné hodnoty šikmosti vyjadřují, že vpravo od střední
hodnoty se vyskytují odlehlejší hodnoty (pravý ocásek), u záporné hodnoty šikmosti platí totéž pro
hodnoty vlevo od střední hodnoty (levý ocásek).

### Šikmost lze vypočítat jako

### 𝐸[𝑋 − 𝐸(𝑋)]- 𝑎- (𝑋) =

### N(𝐷𝑋)-

Pro spojitou náhodnou veličinu X ~ N(µ, σ2) s normálním rozdělením pravděpodobnosti vždy platí, že
její koeficient šikmosti je nulový, neboť funkce hustoty rozdělení pravděpodobnosti je symetrická
kolem střední hodnoty.

𝐸[𝑋 − 𝐸(𝑋)]- 𝐸[𝑋 − 𝜇]- 𝐸[𝜎𝑈]- 𝜎 - 𝐸[𝑈]- 𝑎- (𝑋) = = = = = 𝐸[𝑈]- = 0 N(𝐷𝑋)- 𝜎- 𝜎- 𝜎-

Pro spojitou náhodnou veličinu s exponenciálním rozdělením pravděpodobnosti X ~ Exp(λ) například
platí, že a3(X) = 2, tedy koeficient šikmosti je stále stejný nehledě na parametr λ. Na grafu funkce
hustoty rozdělení pravděpodobnosti spojité náhodné veličiny X ~ Exp(1) lze vidět, že vpravo od
střední hodnoty (vyznačeno červeně) se nachází odlehlejší hodnoty:

Špičatost. Špičatost náhodné veličiny X je číselná charakteristika a4(X) (někdy též Kurt(X) z
řeckého kurtosis), která popisuje koncentraci hodnot blízko průměru a dále od něj, není to však
totéž jako rozptyl. Špičatost se používá pro porovnávání rozdělení pravděpodobnosti s normálním
rozdělením, které má špičatost 3.

### 𝐸[𝑋 − 𝐸(𝑋)]) 𝑎) (𝑋) =

(𝐷𝑋)%

Obecný moment. K-tý obecný moment náhodné veličiny X je číselná charakteristika µ’k definovaná jako

µ’k = E[Xk],

pokud daná střední hodnota existuje.

Centrální moment. K-tý centrální moment náhodné veličiny X je číselná charakteristika µk definovaná
jako

µk = E[X - E[X]]k,

pokud daná střední hodnota existuje. Všimněme si, že rozptyl je druhým centrálním momentem náhodné
veličiny, šikmost je třetím centrálním momentem děleným (DX)3/2 a špičatost je čtvrtým centrálním
momentem děleným (DX)2.

Pokud v textu najdete chybu, nebudete něčemu rozumět nebo budete mít dojem, že by bylo vhodné něco
doplnit, kontaktujte na discordu uživatele kocotom.
