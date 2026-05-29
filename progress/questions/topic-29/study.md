# Topic 29 Study Guide

- Otázka: Turingovy stroje, přijímané jazyky, varianty a lineárně omezené automaty
- Primary agent: SZZ TIN Theoretical CS
- Primary courses: TIN
- Support courses: FLP
- Generated from: studentské materiály + lokální mapy zdrojů v `context/`

## Zdrojové Odkazy

- Aktivní studentský soubor: [old-22--tin-turingovy-stroje-jazyky-prijimane-ts-varianty-ts-linearne-omezene-automaty-v.md](/#/topic/29?file=context%2Ftin-theoretical-cs%2Fincoming%2Fstudent-materials%2Fold-22--tin-turingovy-stroje-jazyky-prijimane-ts-varianty-ts-linearne-omezene-automaty-v.md)
- Původní studentský zdroj: [context/shared/incoming/student-sources/avs_sui_upa_flp_msp_prl_tin-1.pdf](/#/topic/29?file=context%2Fshared%2Fincoming%2Fstudent-sources%2Favs_sui_upa_flp_msp_prl_tin-1.pdf)
- Globální výběr studentských zdrojů: [student-source-selection.md](/#/topic/29?file=context%2Fshared%2Fincoming%2Fstudent-source-selection.md)
- Manifest studentských materiálů: [student-materials manifest](/#/topic/29?file=context%2Fshared%2Fincoming%2Fstudent-materials%2Fmanifest.md)

## Doplnění Z Lokálních Materiálů

- exact: Old Turing-machine variants/question maps to current topic 29.

### Lokální README Mapy

- Source map: [context/tin-theoretical-cs/incoming/slides/README.md](/#/topic/29?file=context%2Ftin-theoretical-cs%2Fincoming%2Fslides%2FREADME.md)

## Topic 29: Turing Machines and Linear-Bounded Automata

- [tin-pr04-ts.pdf](/#/topic/29?file=context%2Ftin-theoretical-cs%2Fincoming%2Fslides%2Ftin-pr04-ts.pdf): Turing machines and their variants.


## Studentská Kostra

### Studentská kostra: old-22

### 66. Turingovy stroje (jazyky přijímané TS, varianty TS, lineárně omezené automaty, vyčíslitelné funkce).

Odkaz na video: SZZ: Turingovy stroje a vyčíslitelné funkce

Video pokrývá následující témata: Deterministický Turingův stroj. Nedeterministický Turingův stroj.
Úplný Turingův stroj. k-páskový Turingův stroj. Lineárně omezený automat. Jazyky přijímané
Turingovými stroji. Převod nedeterministického Turingova stroje na deterministický Turingův stroj.
Převod k-páskového Turingova stroje na jednopáskový Turingův stroj. Vyčíslitelné funkce. Počáteční
funkce. Technika kombinace. Technika kompozice. Technika primitivní rekurze. Primitivně rekurzivní
funkce. µ-rekurzivní funkce. Technika minimalizace. Parciálně rekurzivní funkce. Hierarchie funkcí.

### Deterministický Turingův stroj

Deterministický Turingův stroj je šestice M = (Q, Σ, Γ, δ, q0, qf), kde

- Q je konečná, neprázdná množina stavů
- Σ je vstupní abeceda (konečná, neprázdná množina symbolů), přičemž Δ ∉ Σ
- Γ je pásková abeceda (konečná, neprázdná množina symbolů), přičemž Σ ⊂ Γ ∧ Δ ∈ Γ ∧

### L, R ∉ Γ

- δ : (Q \ {qf}) × Γ → Q × (Γ ∪ {L, R}) je parciální přechodová funkce
- q0 ∈ Q je počáteční stav
- qf ∈ Q je koncový stav

Turingův stroj je výpočetní model, který podobně jako konečný automat slouží jako akceptor nějaké
třídy jazyků. Lze rovněž využít pro vyčíslení funkce. Skládá se ze stavového prostoru, k němuž máme
k dispozici nekonečnou paměť ve formě pásky, po níž je možné se libovolně pohybovat.

Turingův stroj zakreslíme grafově podobně jako konečný automat. Rozdíl je v tom, že využíváme právě
jeden koncový stav a že přechody jsou ohodnoceny jiným způsobem. Zápis a/b poblíž přechodu, kde a, b
∈ Γ, značí, že pod hlavou stroje očekáváme symbol a, který bude po vykonání přechodu přepsán na b.
Místo symbolu b se může v rámci přechodu vyskytovat jeden ze symbolů L, R, což značí vykonání kroku
doleva/doprava na pásce (v tomto pořadí).

Na následujícím obrázku je vyobrazen Turingův stroj M = (Q, Σ, Γ, δ, q0, qf), kde

- Q = {q0, q1, qf}
- Σ = {a, b}
- Γ = {a, b, Δ}
- δ(q0, Δ) = (q1, R), δ(q1, a) = (q1, R), δ(q1, b) = (qf, b)

Ať M = (Q, Σ, Γ, δ, q0, qf) je Turingův stroj. Konfigurace Turingova stroje je trojice

(q, γΔω, n) ∈ Q × {γΔω | γ ∈ Γ*} × ℕ,

tedy stav výpočtu stroje, kde q značí stav, v němž se stroj momentálně nachází, γ je konečná
předpona páskových symbolů (konečný prefix pásky) následovaná nekonečnou posloupností symbolů Δ a n
je pozice čtecí hlavy na pásce.

Ať M = (Q, Σ, Γ, δ, q0, qf) je Turingův stroj. Krok výpočtu Turingova stroje je nejmenší binární
relace mezi konfiguracemi ⊢ ⊆ (Q × {γΔω | γ ∈ Γ*} × ℕ) × (Q × {γΔω | γ ∈ Γ*} × ℕ), taková, že

∀q, r ∈ Q : ∀n ∈ ℕ : ∀α ∈ Γn : ∀β, λ ∈ Γ : ∀γ ∈ Γω :

- δ(q, β) = (r, R) ⇒ (q, αβγ, n) ⊢ (r, αβγ, n + 1) [krok doprava na pásce]

- (δ(q, β) = (r, L) ∧ n > 0) ⇒ (q, αβγ, n) ⊢ (r, αβγ, n - 1) [krok doleva na pásce]
- δ(q, β) = (r, λ) ⇒ (q, αβγ, n) ⊢ (r, αλγ, n) [přepsání symbolu na pásce]

Jinak řečeno, pásku si rozdělíme na tři části α, β, γ, přičemž část α má délku n symbolů, část β
obsahuje jediný symbol a část γ je nekonečná. Hlava stroje je na pozici n, tedy stroj má pod hlavou
právě symbol β (pásku indexujeme od nuly). Pokud je stroj ve stavu q a δ(q, β) = (r, R), pak se
přesuneme do stavu r, páska zůstane nezměněná a n zvýšíme o 1, tedy hlava se posune doprava. Pokud
je stroj ve stavu q, hlava není na indexu 0 (nejlevější buňka pásky) a δ(q, β) = (r, L), pak se
přesuneme do stavu r, páska zůstane nezměněná a n snížíme o 1, tedy hlava se posune doleva. Pokud je
stroj ve stavu q a δ(q, β) = (r, λ), pak se přesuneme do stavu n, symbol β pod hlavou změníme na
symbol λ a neposuneme nikam hlavu stroje.

Pozn.: Říkáme, že ⊢ je nejmenší binární relace splňující výše uvedené podmínky z toho důvodu, že
jednotlivé podmínky jsou uvedeny ve tvaru implikace. Pokud je levá strana některé

implikace splněna, pak dané dvě konfigurace jsou nutně v relaci ⊢. Pokud ovšem pro některé dvě
konfigurace neplatí ani jedna z uvedených podmínek na levé straně implikace, není zřejmé, zda v
relaci být mají, nebo ne. Výše uvedené podmínky tedy definují nekonečně mnoho různých relací ⊢. My z
nich vybíráme tu nejmenší (vzhledem k relaci ⊆), neboť to je taková relace ⊢, která obsahuje právě
ty dvojice konfigurací splňující výše uvedené podmínky a žádné jiné. Slovo nejmenší nebylo nutné
uvádět u definici přechodové relace konečného/zásobníkového automatu, neboť v jeho případě jsme
relaci ⊢ definovali pomocí ekvivalence.

Ať M = (Q, Σ, Γ, δ, q0, qf) je Turingův stroj. Mějme posloupnost konfigurací v relaci kroku výpočtu
κ1 ⊢ κ2 ⊢

κ3 ⊢… Tato posloupnost může být:
- nekonečná, Turingův stroj cyklí
- konečná, Turingův stroj zastaví
  - abnormálně
    - pro poslední konfiguraci (q, αβγ, n), kde |α| = n, |β| = 1, není definováno δ(q, β), tedy
      stroj se zasekne, neboť nemůže provést žádný přechod a současně stav q není koncový
    - poslední konfigurace je (q, βγ, 0), kde |β| = 1, q není koncový stav a δ(q, β) = (r, L) pro
      nějaký stav r, tedy stroj se zasekne, neboť se nemůže z první pozice posunout doleva
  - normálně
    - poslední konfigurace je (qf, γΔω, n), kde qf je koncový stav

Ať M = (Q, Σ, Γ, δ, q0, qf) je Turingův stroj. Jazyk přijímaný Turingovým strojem je množina

L(M) = {w ∈ Σ* | (q0, ΔwΔω, 0) ⊢* (qf, γ, n)},

tedy množina takových řetězců, pro které platí, že pokud je umístíme na pásku (za jeden symbol Δ, na
nějž umístíme hlavu stroje) a zbytek pásky bude obsahovat pouze symboly Δ, pak v konečném počtu
kroků výpočtu dospějeme do koncového stavu, přičemž obsah pásky a pozice hlavy stroje budou
libovolné. Pokud stroj na nějakém řetězci zastaví abnormálně, nebo cyklí, daný řetězec nepřijímá.

### Varianty Turingových strojů

### Nedeterministický Turingův stroj

Nedeterministický Turingův stroj je šestice M = (Q, Σ, Γ, δ, q0, qf), kde

- Q je konečná, neprázdná množina stavů
- Σ je vstupní abeceda (konečná, neprázdná množina symbolů), přičemž Δ ∉ Σ

- Γ je pásková abeceda (konečná, neprázdná množina symbolů), přičemž Σ ⊂ Γ ∧ Δ ∈ Γ ∧

### L, R ∉ Γ

- δ : (Q \ {qf}) × Γ → 2Q × (Γ ∪ {L, R}) je parciální přechodová funkce
- q0 ∈ Q je počáteční stav
- qf ∈ Q je koncový stav

Na rozdíl od deterministického Turingova stroje se může stát, že z jednoho stavu vycházejí dva různé
přechody, které vyžadují pod hlavou stroje stejný symbol. Za těchto okolností není zřejmé, který z
těchto přechodů se má vykonat, vzniká zde možnost nedeterministické volby. Pro běh stroje nad jedním
slovem zde tedy může existovat mnoho různých výpočetních větví.

Definice konfigurace, kroku výpočtu a jazyku přijímaného strojem zůstávají stejné. Pokud má tedy
nějaký řetězec být strojem akceptován, je dostačující, aby alespoň jedna z výpočetních větví vedla
do akceptujícího stavu.

V případě níže uvedeného Turingova stroje je nedeterminismus přítomný ve stavu q1, kde není
jednoznačně zřejmé, který z přechodů vykonat, pokud se pod hlavou stroje nachází symbol a.

k-páskový deterministický Turingův stroj k-páskový deterministický Turingův stroj je (5+k)-tice M =
(Q, Σ, Γ1, Γ2, …, Γk, δ, q0, qf), kde

- Q je konečná, neprázdná množina stavů
- Σ je vstupní abeceda (konečná, neprázdná množina symbolů), přičemž Δ ∉ Σ
- Γ1, Γ2, … Γk, jsou páskové abecedy (konečné, neprázdné množiny symbolů), přičemž Σ ⊂ Γ1, Γ2, … Γk
  ∧ Δ ∈ Γ1, Γ2, … Γk ∧ L, R ∉ Γ1, Γ2, … Γk

- δ : (Q \ {qf}) × Γ1 × Γ2 × … × Γk → Q × (Γ1 ∪ {L, R} ) × (Γ2 ∪ {L, R}) × … × (Γk ∪ {L, R}) je
  parciální přechodová funkce
- q0 ∈ Q je počáteční stav
- qf ∈ Q je koncový stav

Na rozdíl od jednopáskového deterministického Turingova stroje má k-páskový stroj k dispozici k
pásek, příčemž každá z nich může mít vlastní páskovou abecedu. Při výpočtu lze s výhodou využít více
pásek tak, že na každé pásce se uchovávají jiná data vyprodukovaná při výpočtu. Přechod je definován
výchozím a cílovým stavem a odpovídajícími symboly pod každou hlavou

stroje na všech páskách. Při provedení přechodu dojde také k odpovídající páskové operaci na každé z
pásek.

Při zahájení běhu je vstup uložen na první pásce obvyklým způsobem, ostatní pásky jsou prázdné.

Vícepáskový Turingův stroj tedy umožňuje zpřehlednit a zrychlit výpočet. Je však třeba si uvědomit,
že počet pásek je v rámci jednoho stroje vždy konstantní, tzn. nijak se nemění v závislosti na
vstupu.

Očekávatelným způsobem lze definovat k-páskový nedeterministický Turingův stroj.

### Úplný Turingův stroj

Ať M = (Q, Σ, Γ, δ, q0, qf) je Turingův stroj. Stroj M nazveme úplným Turingovým strojem, pokud pro
každý svůj vstup vždy zastaví. Stroj tedy vždy v konečném počtu kroků výpočtu přejde do
akceptujícího stavu, nebo zastaví abnormálním způsobem. Nikdy se však nestane, že by se zacyklil.

### Lineárně omezený (ohraničený) automat

Ať M = (Q, Σ, Γ, δ, q0, qf) je Turingův stroj. Stroj M nazveme lineárně omezeným (ohraničeným)
automatem (LOA), pokud v rámci svého běhu nikdy neopustí tu část pásky, na níž je zapsán jeho vstup.
Stroj může využívat konstantní počet pásek, ovšem i u každé z nich může využít pouze takovou jejich
část, které odpovídá délce vstupního slova.

Alternativně lze lineárně omezený automat definovat jako Turingův stroj, který využívá maximálně
takový počet buněk pásky, který je dán nějakou lineární funkcí f(|w|), kde |w| je délka vstupního
slova Turingova stroje. Tyto definice jsou ekvivalentní, neboť konstantní počet pásek k uvedený v
první definici lze chápat jako lineární člen této funkce f(|w|) = k · |w|.

### Transfromace variant Turingových strojů

1-páskový TS → k-páskový TS. Každý jednopáskový Turingův stroj je triviálně k-páskový. Není třeba
provádět žádný převod.

DTS → NTS. Každý deterministický Turingův stroj je triviálně nedeterministický. Není třeba provádět
žádný převod.

LOA →DLOA. K 17. červnu 2023 není známo, zda je možné každý nedeterministický lineárně omezený
automat převést na ekvivalentní deterministický lineárně omezený automat.

úplný TS → LOA. Nedeterministický lineárně omezený automat je slabší model než úplný Turingův stroj,
tedy není možné každý úplný Turingův stroj převést na lineárně omezený automat.

obecný TS → úplný TS. Úplný Turingův stroj je slabší model než obecný Turingův stroj, tedy není
možné každý obecný Turingův stroj převést na úplný Turingův stroj.

NTS →DTS. Každý nedeterministický Turingův stroj je možné převést na ekvivalentní deterministický
Turingův stroj. Ukažme, jak by takový stroj pracoval. Postup je následující:

- Je zadán NTS M = (Q, Σ, Γ, δ, q0, qf) s k přechody a jeho vstup w ∈ Σ*
- Očíslujeme všechny přechody stroje M čísly z množiny {1, 2, …, k}
- Postupně generujeme veškeré posloupnosti čísel z množiny {1, 2, …, k} v lexikografickém pořadí,
  tzn. začneme posloupnostmi délky 1, dále pokračujeme posloupnostmi délky 2 apod.
- Pro každou vygenerovanou posloupnost otestujeme, zda by NTS s daným vstupem při provedení dané
  posloupnosti přechodů dospěl do koncového stavu. Pokud by nebylo možné některý přechod provést,
  nebo pokud by byly všechny přechody dané aktuální posloupností provedeny, ale nevedly by do
  koncového stavu, přejdeme k další posloupnosti
- Pokud by některá posloupnost přechodů vedla do koncového stavu, DTS akceptuje
- Takto DTS akceptuje tentýž jazyk jako NTS M, přičemž je deterministický, neboť přistupuje k
  procesu systematicky. Stroj ovšem cyklí na všech řetězcích, které nepřijímá.

Demonstrujme si tento postup na následujícím Turingově stroji se vstupem w = aab. Očíslujeme
jednotlivé přechody. A generujeme posloupnosti 1, 2, 3, 4, 5, 11, 12, 13, 14, …

…, 12345. Posloupnost 12345 odpovídá akceptujícímu běhu, tedy deterministický stroj akceptuje.

(q0, ΔaabΔω, 0)⊢(q1, ΔaabΔω, 1)⊢(q1, ΔaabΔω, 2)⊢(q2, ΔabbΔω, 2)⊢(q2, ΔabbΔω, 1)⊢(qf, ΔΔbbΔω, 1)

k-páskový TS → 1-páskový TS. Každý k-páskový Turingův stroj lze převést na ekvivalentní jednopáskový
Turingův stroj. Podstatou tohoto převodu je transformace páskové abecedy. Ať M = (Q, Σ, Γ1, Γ2, …,
Γk, δ, q0, qf) je k-páskový Turingův stroj. Z původních páskových abeced Γ1, Γ2, …, Γk vytvoříme
jednu novou páskovou abecedu Γ = Γ1 × {0, 1} × Γ2 × {0, 1} × … × Γk × {0, 1} jakožto množinu 2k-tic,
které jsou složeny ze znaků původních abeced a z příznaků 0 a 1, které udávají, zda na daném políčku
k-páskového stroje byla odpovídající hlava stroje.

Pokud budeme chtít vykonat krok na tomto odpovídajícím jednopáskovém stroji, bude třeba projít celou
pásku složenou z 2k-tic, abychom v rámci stavového řízení uchovali informaci o pozici hlav a symbolů
pod hlavami. Díky tomu lze vyhodnotit, jaký přechod vykonat. Druhým průchodem pásky aktualizujeme
jednotlivé 2k-tice, čímž provedeme přechod. Pro jeden krok původního stroje je tedy třeba několikrát
projít pásku ekvivalentního jednopáskového stroje.

### Jazyky přijímané Turingovými stroji

### Jednotlivé typy Turingových strojů přijímají následující třídy jazyků

- lineárně omezené automaty
  - třída kontextových jazyků ℒ1
- úplné Turingovy stroje
  - třída rekurzivních jazyků ℒREC
- obecné Turingovy stroje
  - třída rekurzivně vyčíslitelných jazyků ℒRE = ℒ0

### Platí

ℒ1 ⊂ ℒREC ⊂ ℒRE.

### Vyčíslitelné funkce

Uvažujme o funkcích typu f : ℕn → ℕm, tedy o funkcích pracujících s vektory přirozených čísel (a1,
a2, … ak) = ā. Každá taková funkce může spadat do jedné z následujících skupin:
- totální funkce
  - ∀(a1, a2, … an) ∈ ℕn : ∃(b1, b2, … bm) ∈ ℕm : f(a1, a2, … an) = (b1, b2, … bm)
- striktně parciální funkce
  - ∃(a1, a2, … an) ∈ ℕn : f(a1, a2, … an) není definováno

### Počáteční funkce

Počáteční funkce jsou základní, nejjednodušší vyčíslitelné funkce, z nichž bude možné vystavět další
funkce.
- nulová funkce
  - ξ : ℕ0 →ℕ1, kde ξ() = 0
  - funkce, která nepřijímá žádný argument a vrací konstantu 0. Konstantní funkce
  - ξ() = 0
- funkce následníka
  - σ : ℕ1 →ℕ1, kde σ(a) = a + 1
  - funkce, která přijímá jako argument jedno číslo (vektor čísel o délce 1) a vrátí přirozené číslo
    o 1 vyšší
  - σ(18) = 19
- projekce
  - πkn : ℕn →ℕ1, kde πkn(a1, a2, … ak, … an) = ak
  - funkce, která přijímá vektor čísel o délce n a vrací číslo na pozici k (indexováno od 1 do n)
  - π24(10, 100, 1000, 10000) = 100

### Metody pro vytváření složitějších funkcí

Počáteční funkce je možné kombinovat do složitějších funkcí pomocí operací kompozice a kombinace,
primitivní rekurze a minimalizace.
- kombinace
  - mějme dvě funkce f : ℕk →ℕm, g : ℕk →ℕn, kombinace je funkce typu × : ℕk →ℕm+n, která kombinuje
    funkce f, g
  - f × g (a1, a2, …, ak) = (f(a1, a2, …, ak), g(a1, a2, …, ak))
  - kombinace přijímá na vstup vektor délky k, aplikuje na něj funkce f i g a vrátí vektor výsledků
    obou těchto funkcí
  - π11 × σ (18) = (π11(18), σ(18)) = (18, 19)
- kompozice
  - mějme dvě funkce f : ℕk →ℕm, g : ℕm →ℕn, kompozice je funkce typu ○ : ℕk →ℕn, která skládá
    funkce f, g
  - g ○ f (a1, a2, …, ak) = g(f(a1, a2, …, ak))
  - kompozice na vstup přijímá vektor délky k, aplikuje na něj funkci f a na výsledek aplikuje
    funkci g
  - σ ○ σ ○ σ ○ σ ○ σ ○ σ ○ σ ○ ξ() = 7
  - π23 ○ ((σ ○ ξ()) × (σ ○ σ ○ ξ()) × (σ ○ σ ○ σ ○ σ ○ σ ○ ξ()) = π23(1, 2, 5) = 2
  - σ ○ σ ○ σ ○ π24 (10, 100, 1000, 10000) = σ ○ σ ○ σ(100) = σ ○ σ(101) = σ(102) = 103
  - (v tomto posledním příkladu by vektor (10, 100, 1000, 10000) bylo možné rovněž definovat pomocí
    kompozice a kombinace, ovšem šlo by o velmi dlouhý zápis)
- primitivní rekurze
  - mějme dvě funkce g : ℕk →ℕm, h : ℕk+m+1 →ℕm, pomocí techniky primitivní rekurze

lze vytvořit funkci f : ℕk+1 →ℕm
  - f(ā, 0) = g(ā)
  - f(ā, y + 1) = h(ā, y, f(ā, y))
  - každou primitivní rekurzi lze převést na while cyklus s konečným, konstantním počtem provedení
    smyčky
  - poslední argument odpovídá počtu cyklů, které budou ještě provedeny, přičemž při každém dalším
    volání funkce f se tento argument snižuje, dokud nedosáhne 0
  - v poslední iteraci dojde pouze k vyhodnocení funkce g, která už nezávisí na dalším vyhodnocení
    funkce f
  - příkladem je funkce sčítání dvou čísel s přičtením kostanty 2, tzn. f : y = a + b +

### 2, definovaná takto

    - f(a, 0) = σ ○ σ(a)
    - f(a, x + 1) = σ ○ f(a, x)
    - tzn. g(a) = σ ○ σ(a), h(a, x, f(a, x)) = σ ○ f(a, x)
    - f(2, 2) = σ ○ f(2, 1) = σ ○ σ ○ f(2, 0) = σ ○ σ ○ σ ○ σ(2) = 6, což odpovídá 2+2+2=6
- minimalizace

  - mějme funkci g : ℕk+1 →ℕ, pomocí techniky minimalizace lze vytvořit funkci f : ℕk →ℕ
  - tyto funkce mohou být parciální
  - f(ā) = y, přičemž y je minimální přirozené číslo, které splňuje g(ā, y) = 0, kde navíc ∀z ∈ ℕ :
    z < y a g(ā, z) je definováno
  - minimalizace odpovídá while cyklu s předem nedefinovaným počtem provedení smyčky
  - pro nalezení f(ā) je totiž třeba vyhodnotit g(ā, 0), g(ā, 1), g(ā, 2),… dokud nebude nalezeno
    vhodné y, kde g(ā, y) = 0
  - pokud funkce g není definovaná pro některé g(ā, z), přičemž dosud nebylo nalezeno vhodné y, f(ā)
    je rovněž nedefinováno
  - vyhodnocujeme-li g(ā, 0), g(ā, 1), g(ā, 2),... donekonečna, přičemž pro žádné y neplatí, že g(ā,
    y) = 0, ale všechny g(ā, z) jsou definované, pak toto odpovídá nekonečnému cyklení while cyklu

### Primitivně rekurzivní funkce

Primitivně rekurzivní funkce jsou takové totální funkce, které je možné obdržet z počátečních funkcí
konečnou aplikací:
- kombinace
- kompozice
- primitivní rekurze

µ-rekurzivní funkce Jde o všechny totální funkce, které jsou vyčíslitelné. Každá primitivně
rekurzivní funkce je µ- rekurzivní, ale existují µ-rekurzivní funkce, které nejsou primitivně
rekurzivní. Příkladem je Ackermanova funkce definovaná jako A(0, y) = y + 1 A(x + 1, 0) = A(x, 1)
A(x + 1, y + 1) = A(x, A(x + 1, y)).

### Parciálně rekurzivní funkce

Jde o všechny (tedy nejen totální) funkce, které je možné získat z počátečních funkcí aplikací:
- kombinace
- kompozice
- primitivní rekurze
- minimalizace

Parciálně rekurzivní funkce mají výpočetní sílu Turingových strojů, tedy každou parciálně rekurzivní
funkci je možné vyčíslit pomocí nějakého Turingova stroje a každý Turingův stroj provádí výpočet
odpovídající nějaké parciálně rekurzivní funkci.

Pokud v textu najdete chybu, nebudete něčemu rozumět nebo budete mít dojem, že by bylo vhodné něco
doplnit, kontaktujte na discordu uživatele kocotom.
