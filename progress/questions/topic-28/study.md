# Topic 28 Study Guide

- Otázka: Zásobníkové automaty, přijímané jazyky a varianty
- Primary agent: SZZ TIN Theoretical CS
- Primary courses: TIN
- Support courses: FLP
- Generated from: studentské materiály + lokální mapy zdrojů v `context/`

## Zdrojové Odkazy

- Aktivní studentský soubor: [old-21--tin-zasobnikove-automaty-jazyky-prijimane-za-varianty-za.md](/#/topic/28?file=context%2Ftin-theoretical-cs%2Fincoming%2Fstudent-materials%2Fold-21--tin-zasobnikove-automaty-jazyky-prijimane-za-varianty-za.md)
- Původní studentský zdroj: [context/shared/incoming/student-sources/avs_sui_upa_flp_msp_prl_tin-1.pdf](/#/topic/28?file=context%2Fshared%2Fincoming%2Fstudent-sources%2Favs_sui_upa_flp_msp_prl_tin-1.pdf)
- Globální výběr studentských zdrojů: [student-source-selection.md](/#/topic/28?file=context%2Fshared%2Fincoming%2Fstudent-source-selection.md)
- Manifest studentských materiálů: [student-materials manifest](/#/topic/28?file=context%2Fshared%2Fincoming%2Fstudent-materials%2Fmanifest.md)

## Doplnění Z Lokálních Materiálů

- exact: Old pushdown automata question matches current topic 28.

### Lokální README Mapy

- Source map: [context/tin-theoretical-cs/incoming/slides/README.md](/#/topic/28?file=context%2Ftin-theoretical-cs%2Fincoming%2Fslides%2FREADME.md)

## Topic 28: Pushdown Automata and Context-Free Languages

- [tin-pr03-bj.pdf](/#/topic/28?file=context%2Ftin-theoretical-cs%2Fincoming%2Fslides%2Ftin-pr03-bj.pdf): context-free languages and pushdown-automata material.


## Studentská Kostra

### Studentská kostra: old-21

### 65. Zásobníkové automaty (jazyky přijímané ZA, varianty ZA).

### Zásobníkový automat

(Nedeterministický) zásobníkový automat je sedmice A = (Q, Σ, Γ, δ, s0, Z0, F), kde:

- Q je konečná, neprázdná množina stavů
- Σ je abeceda (konečná, neprázdná množina symbolů)
- Γ je zásobníková abeceda (konečná, neprázdná množina zásobníkových symbolů)
- δ : Q × (Σ ∪ {ε}) × Γ → 2Q × Γ* (v horním indexu je Q × Γ*) je přechodová funkce
- s0 ∈ Q je počáteční stav
- Z0 ∈ Γ je startující symbol zásobníku
- F ⊆ Q je množina koncových stavů

Zápisem Q × (Σ ∪ {ε}) × Γ → 2Q × Γ* rozumíme zobrazení z množiny Q × (Σ ∪ {ε}) × Γ do množiny 2Q ×
Γ*. Množina Q × (Σ ∪ {ε}) × Γ obsahuje trojice (q, a, z), kde q je nějaký stav, a je symbol abecedy,
nebo epsilon, z je zásobníkový symbol. 2Q × Γ* je množina množin obsahujících prvky (r, γ), kde r je
nějaký stav a γ je řetězec zásobníkových symbolů. Zobrazení δ nám tedy říká, co je možné provést za
předpokladu, že (r, γ) ∈ δ(q, a, z), tedy pokud se nacházíme v nějakém stavu q, pokud přečteme a ze
vstupu a pokud současně odebereme z ze zásobníku, je možné přejít do stavu r a na zásobník vložit
řetězec γ. V následujícím textu budeme uvažovat o tom, že při vložení řetězce γ na zásobník odpovídá
novému vrcholu zásobníku nejlevější symbol v γ.

Pozn.: Všimněme si, že v rámci provedení každého přechodu je nutné přečíst právě jeden symbol ze
zásobníku. Pokud žádný symbol přečíst nechceme (líbilo by se nám, kdyby po provedení přechodu zůstal
zásobník nezměněn), přesto musíme současný vrchol zásobníku odstranit. Je však možné jej v rámci
přechodu ihned na zásobník vrátit, takže se se zásobníkem efektivně nestane nic.

Pozn.: Přechodovou funkci je možné chápat i tak, že je vždy totální (je definovaná pro každý možný
stav, symbol abecedy (nebo ε) a zásobníkový symbol), ovšem v některých případech může vstup
zobrazovat na prázdnou množinu ∅, což znamená, že z daného stavu s daným symbolem a s daným
zásobníkovým symbolem nevede přechod do žádného stavu.

Zásobníkový automat znázorňujeme jako orientovaný graf s ohodnocením hran řetězci ve tvaru a, z/γ,
kde a ∈ Σ ∪ {ε} označuje symbol čtený ze vstupu, z ∈ Γ označuje symbol odebíraný ze zásobníku

a γ ∈ Γ* označuje řetězec zásobníkových symbolů vkládaných na zásobník. Zdvojený obvod uzlu označuje
koncový stav, šipka vedoucí do stavu odnikud označuje počáteční stav. Startujícím symbolem zásobníku
typicky popisujeme vstupní hranu počátečního stavu.

V níže uvedeném případě A = ({s0, q, f}, {a, b}, {a, b, Z}, δ, s0, Z0, {f}), neboli

- Q = {s0, q, f}
- Σ = {a, b}
- Γ = {a, b, Z}
- δ:
  - δ(s0, ε, Z) = {(f, Z)}
  - δ(s0, a, Z) = {(s0, aZ)}
  - δ(s0, a, a) = {(s0, aa)}
  - δ(s0, b, a) = {(q, ε)}
  - δ(q, b, a) = {(q, ε)}
  - δ(q, ε, Z) = {(f, ε)}
- Z0 = Z
- F = {f}

Ať A = (Q, Σ, Γ, δ, s0, Z0, F) je zásobníkový automat. Konfigurace zásobníkového automatu A je
trojice (q, w, γ) ∈ Q × Σ* × Γ*. Konfigurací rozumíme aktuální stav výpočtu zásobníkového automatu.
Prvek q ∈ Q značí stav, v němž se aktuálně nacházíme, w ∈ Σ* je dosud nepřečtená část vstupu a γ ∈
Γ* je obsah zásobníku.

Ať A = (Q, Σ, Γ, δ, s0, Z0, F) je zásobníkový automat. Přechodová relace mezi konfiguracemi je
relace na množině konfigurací ⊢ ⊆ (Q × Σ* × Γ*) × (Q × Σ* × Γ*) definovaná takto:

(q, aw, zγ) ⊢ (r, w, λγ) ⇔ q, r ∈ Q ∧ a ∈ Σ ∪ {ε} ∧ w ∈ Σ* ∧ z ∈ Γ ∧ γ, λ ∈ Γ* ∧ (r, λ) ∈ δ(q, a,
z),

tedy ze stavu q přejdeme do stavu r, ze vstupu přečteme symbol a a na zásobníku nahradíme jediný
zásobníkový symbol z za řetězec zásobníkových symbolů λ. Části w, γ zůstaly nedotčeny. Ve výše
uvedeném automatu například platí (s0, bb, aaZ) ⊢ (q, b, aZ).

K přechodové relaci ⊢ lze vytvořit její reflexivní a tranzitivní uzávěr ⊢*, což je ⊆-minimální
nadmnožina relace ⊢ taková, že je navíc reflexivní a tranzitivní. Jinak řečeno, do relace ⊢ přidáme
minimální nutný počet dvojic (minimální vzhledem k relaci ⊆) tak, aby po této změně byla reflexivní
i tranzitivní.

Ať A = (Q, Σ, Γ, δ, s0, Z0, F) je zásobníkový automat. Jazyk přijímaný automatem je množina

L(A) = {w ∈ Σ* | ∃f ∈ F : (s0, w, Z0) ⊢* (f, ε, γ)},

tedy slovo je automatem přijato tehdy, pokud je jeho čtení započato v počátečním stavu a je dočteno
v nějakém koncovém stavu. Obsah zásobníku po dočtení slova w je nám lhostejný.

### Ilustrujme přijetí slova aabb pomocí výše uvedeného automatu

(s0, aabb, Z) ⊢ (s0, abb, aZ) ⊢ (s0, bb, aaZ) ⊢ (q, b, aZ) ⊢ (q, ε, Z) ⊢ (f, ε, Z),

tedy

(s0, aabb, Z) ⊢* (f, ε, Z),

kde f je koncový stav, tedy slovo aabb je přijato automatem A.

Ať Σ je abeceda. Množina všech jazyků nad abecedou Σ je nespočetná množina 2Σ*. Množina všech
jazyků, které mohou být přijaty nedeterministickým zásobníkovým automatem pracujícím s abecedou Σ,
se nazývá množina bezkontextových jazyků ℒ2 ⊂ 2Σ*. Platí ℒ3 ⊂ ℒ2, neboť každý konečný automat je
možné realizovat pomocí zásobníkového automatu tak, že nebudeme se zásobníkem nijak pracovat (v
rámci každého přechodu z něj odstraníme startující symbol a ihned jej vrátíme na zásobník). Současně
existují jazyky, které jsou bezkontextové, ale nejsou regulární (např. {anbn | n >= 0}, což lze
ukázat kombinací důkazu neregularity pomocí Myhill-Nerodovy věty a důkazu bezkontextovosti pomocí
konstrukce zásobníkového automatu).

### Příklady bezkontextových jazyků nad abecedou Σ = {a, b}

- libovolný regulární jazyk
- {anbn | n >= 0}
- {wwR | w ∈ {a, b}*}

- {w ∈ {a, b}* | #a(w) = #b(w)}, {w ∈ {a, b}* | #a(w) ≠ #b(w)}, {w ∈ {a, b}* | #a(w) > #b(w)}
- co-{anbnan | n >= 0}

- co-{ww | w ∈ {a, b}*}
- Dyckovy jazyky (jazyky správného uzávorkování)

### Příklady jazyků nad abecedou Σ = {a, b}, které nejsou bezkontextové

- {anbnan | n >= 0}
- {ww | w ∈ {a, b}*}
- {<φ> | <φ> je kód splnitelné výrokové formule nad kódovu abecedou {a, b}}
- {<S> | <S> je kód Postova systému nad kódovou abecedou {a, b}, který nemá řešení}

### Varianty zásobníkových automatů

Klasická definice zásobníkového automatu se může lišit na základě akceptující podmínky. Ať A = (Q,
Σ, Γ, δ, s0, Z0, F) je zásobníkový automat. Definujeme:

- zásobníkový automat přijímající dosažením koncového stavu
  - L(A) = {w ∈ Σ* | ∃f ∈ F : (s0, w, Z0) ⊢* (f, ε, γ)}
  - řetězec je přijatý tehdy, pokud je dočtený v koncovém stavu
- zásobníkový automat přijímající vyprázdněním zásobníku
  - L(A) = {w ∈ Σ* | (s0, w, Z0) ⊢* (q, ε, ε)}
  - F=∅
  - řetězec je přijatý tehdy, pokud běh automatu na tomto řetězci vede k vyprázdnění zásobníku
- zásobníkový automat přijímající dosažením koncového stavu a vyprázdněním zásobníku
  - L(A) = {w ∈ Σ* | ∃f ∈ F : (s0, w, Z0) ⊢* (f, ε, ε)}
  - řetězec je přijatý tehdy, pokud běh automatu na tomto řetězci vede k vyprázdnění zásobníku a
    pokud je po dočtení řetězce dosažen koncový stav

Tyto tři výpočetní modely jsou ekvivalentní, tedy pro každý bezkontextový jazyk najdeme model
odpovídající každému z těchto tří typů automatů. Současně žádný z těchto modelů nemůže přijímat
jazyk, který není bezkontextový. Tyto modely jsou mezi sebou také vzájemně převoditelné.

Pozn.: Samozřejmě, pokud se na jeden konkrétní zásobníkový automat podíváme postupně z těchto tří
úhlů pohledu, může pokaždé přijímat jiný jazyk.

Rozšířený zásobníkový automat je sedmice A = (Q, Σ, Γ, δ, s0, Z0, F), kde:

- Q je konečná, neprázdná množina stavů
- Σ je abeceda (konečná, neprázdná množina symbolů)
- Γ je zásobníková abeceda (konečná, neprázdná množina zásobníkových symbolů)
- δ : Q × (Σ ∪ {ε}) × Γ* → 2Q × Γ* (v horním indexu je Q × Γ*) je přechodová funkce
- s0 ∈ Q je počáteční stav
- Z0 ∈ Γ je startující symbol zásobníku
- F ⊆ Q je množina koncových stavů

Jedinou změnou oproti klasickému nedeterministickému zásobníkovému automatu je definice přechodové
funkce, v níž povolujeme odstranění libovolného počtu zásobníkových symbolů z vrcholu zásobníku při
provedení přechodu. Je tedy rovněž možné při přechodu neodstranit ze zásobníku žádný symbol.

Modely nedeterministického zásobníkového automatu a rozšířeného zásobníkového automatu jsou
ekvivalentní, tedy jsou na sebe vzájemně převoditelné. Možnost odstraňovat ze zásobníku více symbolů
nepřidá modelu výpočetní sílu, ale umožňuje kompaktnější a přehlednější vyjádření.

Uvažujme o bezkontextovém jazyku L = {a3nb2mcmdn | m, n ∈ ℕ}. Ukažme, jak by bylo možné jej
modelovat pomocí zásobníkového automatu a pomocí rozšířeného zásobníkového automatu. Na prvním
obrázku je uveden obyčejný nedeterministický zásobníkový automat, na druhém ekvivalentní rozšířený
zásobníkový automat.

### Všimněme si následujícího

- Ušetřili jsme stavový prostor, neboť pro odstranění vyššího množství symbolů ze zásobníku nejsou
  potřeba žádné speciální stavy

- Použili jsme méně přechodů, neboť nemusíme uvažovat o všech možných symbolech, které mohou v daném
  okamžiku být na vrcholu zásobníku, stačí odebrat ε
- Zvýšili jsme čitelnost

Ať A = (Q, Σ, Γ, δ, s0, Z0, F) je zásobníkový automat. A je deterministický zásobníkový automat,
pokud ∀q ∈ Q : ∀z ∈ Γ platí alespoň jedna z následujících podmínek:

- (∀a ∈ Σ : |δ(q, a, z)| <= 1) ∧ (|δ(q, ε, z)| = 0)

- (∀a ∈ Σ : |δ(q, a, z)| = 0) ∧ (|δ(q, ε, z)| <= 1)

Neformálně řečeno, pokud je zásobníkový automat deterministický, pak platí všechny následující body

- Ze stavu q nevede více než jedna hrana, na níž je čten symbol a ∈ Σ ze vstupu a současně symbol z
  ze zásobníku
  - V následujícím automatu je tato podmínka porušena

- Ze stavu q mohou vést dvě hrany, na nichž je čten stejný symbol a ∈ Σ ze vstupu, pokud je na nich
  čten jiný symbol ze zásobníku
  - V následujícím automatu je tato vlastnost demonstrována

- Ze stavu q mohou vést dvě hrany, na nichž je čten stejný symbol ze zásobníku, pokud je na nich
  čten jiný symbol ze a ∈ Σ ze vstupu
  - V následujícím automatu je tato vlastnost demonstrována

- Ze stavu q nevede současně hrana, na níž je ze vstupu čteno ε a ze zásobníku je čteno z, a hrana,
  na níž je rovněž čteno z ze zásobníku, a ∈ Σ ze vstupu
  - V následujícím automatu je tato vlastnost porušena

- Ze stavu q nevede současně hrana, na níž je ze vstupu čteno ε a ze zásobníku je čteno z, a jiná
  hrana, na níž je rovněž čteno z ze zásobníku, ε ze vstupu
  - V následujícím automatu je tato vlastnost porušena

- Pokud ze stavu q vede hrana, na níž je čteno ε ze vstupu a z ze zásobníku, pak z tohoto stavu již
  nesmí vést žádná další hrana, která čte z ze zásobníku
  - V následujícím automatu je tato vlastnost porušena

Pozor. Na rozdíl od konečných automatů, deterministické zásobníkové automaty jsou slabší vyjadřovací
síly než nedeterminisické zásobníkové automaty. Každý deterministický zásobníkový automat je
triviálně nedeterministický, ale existují zásobníkové automaty, které není možné determinizovat.
Existují bezkontextové jazyky, které není možné přijmout deterministickým zásobníkovým automatem.

### Jazyky přijímané zásobníkovými automaty

Rozlišujeme dvě třídy jazyků, které přijímají různé varianty zásobníkových automatů.

- Třída ℒ2 (třída bezkontextových jazyků), přijímána:
  - nedeterministickými zásobníkovými automaty akceptujícími
    - dosažením koncového stavu
    - vyprázdněním zásobníku
    - současným dosažením koncového stavu a vyprázdněním zásobníku
  - rozšířenými zásobníkovými automaty
- Třída ℒDZA (třída deterministických bezkontextových jazyků), přijímána:
  - deterministickými zásobníkovými automaty

### Platí

### ℒ3 ⊂ ℒDZA ⊂ ℒ2

### Příklady deterministických bezkontextových jazyků nad abecedou Σ = {a, b}

- libovolný regulární jazyk
- {anbn | n >= 0}
- {w ∈ {a, b}* | #a(w) = #b(w)}

Příklady bezkontextových jazyků nad abecedou Σ = {a, b}, které nejsou deterministické:

- {wwR | w ∈ {a, b}* }
- co-{anbnan | n >= 0}
- co-{ww | w ∈ {a, b}*}

### Převod bezkontextových gramatik na zásobníkové automaty

Převod bezkontextových gramatik na zásobníkové automaty realizujeme pomocí analýzy shora dolů a
pomocí analýzy zdola nahoru.

Analýza shora dolů. Ať G = (N, Σ, P, S) je bezkontextová gramatika. Pomocí algoritmu analýzy shora
dolů vytvoříme ekvivalentní zásobníkový automat A = (Q, Σ, Γ, δ, s0, Z0, F) s jedním stavem, který
bude přijímat vyprázdněním zásobníku.

- Q = {s0}
- Γ=Σ∪N
- δ:
  - a ∈ Σ ⇒ δ(s0, a, a) = {(s0, ε)}
  - (A, α) ∈ P ⇒ (s0, α) ∈ δ(s0, ε, A)

  - žádné jiné přechody neexistují
- Z0 = S
- F=∅

Na začátku máme na zásobníku startující neterminál bezkontextové gramatiky. Pokud je na vrcholu
zásobníku neterminál A, je možné ho odebrat a nahradit pravou stranou nějakého pravidla, jehož levá
strana je právě A. Pokud je na vrcholu zásobníku terminál, je možné ho odstranit, pokud současně
přečteme tentýž terminál ze vstupu. Tento postup odpovídá posloupnosti nejlevějších derivací v dané
bezkontextové gramatice. Jakmile vyprázdníme zásobník, analyzovali jsme celé slovo, které je
přijato.

### Příklad

- G = ({S}, {a, b}, {(S, aSb), (S, bSa), (S, a), (S, b)}, S)
- A = ({s0}, {a, b}, {a, b, S}, δ, s0, S, ∅)
  - δ(s0, a, a) = {(s0, ε)}
  - δ(s0, b, b) = {(s0, ε)}
  - δ(s0, ε, S) = {(s0, aSb), (s0, bSa), (s0, a), (s0, b)}

- generování slova w = abbab gramatikou G
  - S ⇒ aSb ⇒ abSab ⇒ abbab
  - derivační strom je zobrazený níže

- analýza slova w = abbab automatem A
  - (s0, abbab, S) ⊢ (s0, abbab, aSb) ⊢ (s0, bbab, Sb) ⊢ (s0, bbab, bSab) ⊢ (s0, bab,

Sab) ⊢ (s0, bab, bab) ⊢ (s0, ab, ab) ⊢ (s0, b, b) ⊢ (s0, ε, ε)
  - průběh analýzy je možné snadno vyčíst z derivačního stromu

    - pokud je na vrcholu zásobníku neterminál, použijeme příslušné pravidlo dle derivačního stromu
    - pokud je na vrcholu zásobníku terminál, přečteme odpovídající symbol ze vstupu

Analýza zdola nahoru. Ať G = (N, Σ, P, S), kde # ∉ N, Σ, je bezkontextová gramatika. Pomocí
algoritmu analýzy zdola nahoru vytvoříme ekvivalentní rozšířený zásobníkový automat A = (Q, Σ, Γ, δ,
s0, Z0, F) s dvěma stavy, který bude přijímat dosažením koncového stavu. V kontextu tohoto algoritmu
budeme výjimečně předpokládat, že vrchol zásobníku je vpravo.

- Q = {s0, r}
- Γ = Σ ∪ N ∪ {#}
- δ:
  - posunovací pravidla: a ∈ Σ ⇒ δ(s0, a, ε) = {(s0, a)}

  - redukční pravidla: (A, α) ∈ P ⇒ (s0, A) ∈ δ(s0, ε, α)
  - ukončující pravidlo: δ(s0, ε, #S) = {(r, ε)}
  - žádné jiné přechody neexistují
- Z0 = #
- F = {r}

Na začátku máme na zásobníku speciální symbol #. Pokud je na vrcholu zásobníku pravá strana nějakého
pravidla (A, α), je možné ji celou odebrat (používáme rozšířený zásobníkový automat) a nahradit za
levou stranu tohoto pravidla. Toto je takzvané redukční pravidlo. Je rovněž možné symbol ze vstupu
umístit na zásobník, aniž bychom z něj cokoliv odstranili. Jde o takzvané posunovací pravidlo. Pokud
se na vrcholu zásobníku objeví #S, je možné tento řetězec odstranit a přejít do koncového stavu.
Toto je ukončující pravidlo. Pokud se řetězec #S objeví na vrcholu zásobníku, jistě jde o obsah
celého zásobníku, neboť # je startující symbol zásobníku, který už nikdy na zásobník neumístíme.
Současně je zřejmé, že jsme celý vstup redukovali na pouhý startující neterminál.

### Příklad

- G = ({S}, {a, b}, {(S, aSb), (S, bSa), (S, a), (S, b)}, S)
- A = ({s0, r}, {a, b}, {a, b, S, #}, δ, s0, #, {r})
  - δ(s0, a, ε) = {(s0, a)}
  - δ(s0, b, ε) = {(s0, b)}
  - δ(s0, ε, a) = {(s0, S)}
  - δ(s0, ε, b) = {(s0, S)}
  - δ(s0, ε, aSb) = {(s0, S)}
  - δ(s0, ε, bSa) = {(s0, S)}
  - δ(s0, ε, #S) = {(r, ε)}
- generování slova w = abbab gramatikou G

  - S ⇒ aSb ⇒ abSab ⇒ abbab
  - derivační strom je zobrazený níže

- analýza slova w = abbab automatem A
  - (s0, abbab, #) ⊢ (s0, bbab, #a) ⊢ (s0, bab, #ab) ⊢ (s0, ab, #abb) ⊢ (s0, ab, #abS) ⊢ (s0, b,
    #abSa) ⊢ (s0, b, #aS) ⊢ (s0, ε, #aSb) ⊢ (s0, ε, #S) ⊢ (r, ε, ε)
  - průběh analýzy je snadné vyčíst z derivačního stromu

    - symboly přidáváme na zásobník zleva doprava dle derivačního stromu, jak je naznačeno na prvním
      obrázku
    - jakmile na zásobník umístíme symbol vstupu takovým způsobem, že pomocí něj a dříve přidaných
      symbolů jde dle derivačního stromu provést redukce, tedy nahrazení celé části stromové úrovně
      se společným rodičem za neterminál, provedeme ji, jak na naznačeno na druhém obrázku a na
      třetím obrázku
    - tzn. neprovádíme redukci například ihned po umístění prvního symbolu b na zásobník, neboť
      symboly S a a na stejné úrovni derivačního stromu se stejným rodičem ještě na zásobníku nejsou
      (nemůžeme tedy správně aplikovat pravidlo).

Pokud v textu najdete chybu, nebudete něčemu rozumět nebo budete mít dojem, že by bylo vhodné něco
doplnit, kontaktujte na discordu uživatele kocotom.
