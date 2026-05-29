# Selected Student SZZ Source: Pravděpodobnost a náhodné veličiny

- Current topic mapping: 32: Pravděpodobnost a náhodné veličiny
- Primary agent: szz-msp-statistics-stochastic
- Selected source: `context/shared/incoming/student-sources/avs_sui_upa_flp_msp_prl_tin-1.pdf`, PDF section(s) 47
- Replaced source: old student HTML split file `old-25--msp-pravdepodobnost-podminena-pravdepodobnost-nezavislost.md` from `SZZ – NISY.html`
- Selection result: PDF kept because it is more detailed for this mapped SZZ context (2595 words vs 603 words in the previous split).
- Scope note: this PDF comes from a different specialization, so use it as general/student context and prefer local course materials for specialization-specific wording.

## Selected Text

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
