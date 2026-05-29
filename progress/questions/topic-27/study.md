# Topic 27 Study Guide

- Otázka: Konečné automaty, přijímané jazyky, varianty, Myhill-Nerodova věta a regulární výrazy
- Primary agent: SZZ TIN Theoretical CS
- Primary courses: TIN
- Support courses: žádné
- Generated from: studentské materiály + lokální mapy zdrojů v `context/`

## Zdrojové Odkazy

- Aktivní studentský soubor: [old-19--tin-konecne-automaty-jazyky-prijimane-ka-varianty-ka-minimalizace-ka-myhill-nero.md](/#/topic/27?file=context%2Ftin-theoretical-cs%2Fincoming%2Fstudent-materials%2Fold-19--tin-konecne-automaty-jazyky-prijimane-ka-varianty-ka-minimalizace-ka-myhill-nero.md)
- Původní studentský zdroj: [context/shared/incoming/student-sources/avs_sui_upa_flp_msp_prl_tin-1.pdf](/#/topic/27?file=context%2Fshared%2Fincoming%2Fstudent-sources%2Favs_sui_upa_flp_msp_prl_tin-1.pdf)
- Aktivní studentský soubor: [old-20--tin-regularni-mnoziny-regularni-vyrazy-a-rovnice-nad-regularnimi-vyrazy.md](/#/topic/27?file=context%2Ftin-theoretical-cs%2Fincoming%2Fstudent-materials%2Fold-20--tin-regularni-mnoziny-regularni-vyrazy-a-rovnice-nad-regularnimi-vyrazy.md)
- Původní studentský zdroj: [context/shared/incoming/student-sources/avs_sui_upa_flp_msp_prl_tin-1.pdf](/#/topic/27?file=context%2Fshared%2Fincoming%2Fstudent-sources%2Favs_sui_upa_flp_msp_prl_tin-1.pdf)
- Globální výběr studentských zdrojů: [student-source-selection.md](/#/topic/27?file=context%2Fshared%2Fincoming%2Fstudent-source-selection.md)
- Manifest studentských materiálů: [student-materials manifest](/#/topic/27?file=context%2Fshared%2Fincoming%2Fstudent-materials%2Fmanifest.md)

## Doplnění Z Lokálních Materiálů

- partial: Old finite automata question covers part of current topic 27.
- partial: Old regular expressions/equations question covers the regex part of current topic 27.

### Lokální README Mapy

- Source map: [context/tin-theoretical-cs/incoming/slides/README.md](/#/topic/27?file=context%2Ftin-theoretical-cs%2Fincoming%2Fslides%2FREADME.md)

## Topic 27: Finite Automata, Myhill-Nerode, Regular Expressions

- [tin-pr01-rj1.pdf](/#/topic/27?file=context%2Ftin-theoretical-cs%2Fincoming%2Fslides%2Ftin-pr01-rj1.pdf): regular languages and finite automata basics.
- [tin-pr02-rj2.pdf](/#/topic/27?file=context%2Ftin-theoretical-cs%2Fincoming%2Fslides%2Ftin-pr02-rj2.pdf): DFA minimization and Myhill-Nerode-style reasoning.
- [tin-pr08-regexy.pdf](/#/topic/27?file=context%2Ftin-theoretical-cs%2Fincoming%2Fslides%2Ftin-pr08-regexy.pdf): regular-expression matching, automata connection, and algorithmic/security consequences.


## Studentská Kostra

### Studentská kostra: old-19

### 63. Konečné automaty (jazyky přijímané KA, varianty KA, minimalizace KA, Myhill-Nerodova věta).

### Konečný automat

Nedeterministický konečný automat (NKA) je pětice A = (Q, Σ, δ, s0, F), kde:
- Q je konečná, neprázdná množina stavů
- Σ je abeceda (konečná, neprázdná množina symbolů)
- δ : Q × Σ → 2Q je přechodová funkce
- s0 ∈ Q je počáteční stav
- F ⊆ Q je množina koncových stavů

Zápisem Q × Σ → 2Q rozumíme zobrazení z množiny Q × Σ do množiny 2Q. Množina Q × Σ obsahuje dvojice
(q, a), kde q je nějaký stav a a je symbol abecedy. Pokud zobrazení δ dostane na vstup takovou
dvojici (q, a), pro kterou je δ definováno, zobrazí jej na prvek množiny 2Q, tedy na nějakou
podmnožinu množiny Q. Jinak řečeno, zobrazení δ nám říká, do kterých stavů je možné přejít ze stavu
q při přečtení symbolu a.

Pozn.: Přechodovou funkci je možné chápat i tak, že je vždy totální (je definovaná pro každý možný
stav a symbol abecedy), ovšem v některých případech může vstup zobrazovat na prázdnou množinu ∅, což
znamená, že z daného stavu s daným symbolem nevede přechod do žádného stavu.

Pozn.: Mnohdy se definuje i celá (neprázdná) množina počátečních stavů, přičemž při běhu automatu je
počáteční stav nedeterministicky zvolen.

Konečný automat znázorňujeme jako orientovaný graf s ohodnocením hran symboly z množiny Σ. Zdvojený
obvod uzlu označuje koncový stav, šipka vedoucí do stavu odnikud označuje počáteční stav.

V níže uvedeném případě A = ({s0, q, f}, {a, b}, {((s0, a), {q, f}), ((q, b), {f}), ((f, a), {f}),
((f, b), {s0})}, s0, {f}), neboli
- Q = {s0, q, f}
- Σ = {a, b}
- δ(s0, a) = {q, f}, δ(q, b) = {f}, δ(f, a) = {f}, δ(f, b) = {s0}
- F = {f}

Ať A = (Q, Σ, δ, s0, F) je konečný automat. Konfigurace konečného automatu je dvojice (q, w) ∈ Q ×
Σ*. Konfigurací rozumíme aktuální stav výpočtu konečného automatu, kde q označuje stav, v němž se
momentálně v běhu automatu nacházíme, a w je dosud nepřečtená část vstupu.

Ať A = (Q, Σ, δ, s0, F) je konečný automat. Přechodová relace ⊢ ⊆ (Q × Σ*) × (Q × Σ*) (⊢ se nazývá
turniket) je binární relací na množině konfigurací definovaná následovně: (q, aw) ⊢ (r, w) ⇔q, r ∈ Q
∧ a ∈ Σ ∧ w ∈ Σ* ∧ r ∈ δ(q, a), tedy ze stavu q přejdeme do stavu r, přičemž ze vstupu přečteme
symbol a, což ovšem můžeme udělat jen za předpokladu, že takový přechod automat umožňuje. Ve výše
uvedeném automatu například platí (s0, abbaa) ⊢ (q, bbaa), neboť pokud se nacházíme ve stavu s0 a
přečteme symbol a, lze přejít do stavu q.

K přechodové relaci lze vytvořit její reflexivní a tranzitivní uzávěr ⊢*, což je ⊆-minimální
nadmnožina relace ⊢ taková, že je navíc reflexivní a tranzitivní. Jinak řečeno, do relace ⊢ přidáme
minimální nutný počet dvojic (minimální vzhledem k relaci ⊆) tak, aby po této změně byla reflexivní
i tranzitivní.

Ať A = (Q, Σ, δ, s0, F) je konečný automat. Jazyk přijímaný automatem je množina L(A) = {w ∈ Σ* | ∃f
∈ F : (s0, w) ⊢* (f, ε)}, tedy slovo je automatem přijato tehdy, pokud je jeho čtení započato v
počátečním stavu a dokončeno v některém z koncových stavů automatu. Ilustrujme přijetí slova abbaa
výše uvedeným automatem: (s0, abbaa) ⊢ (q, bbaa) ⊢ (f, baa) ⊢ (s0, aa) ⊢ (f, a) ⊢ (f, ε), tedy (s0,
abbaa) ⊢* (f, ε).

Ať Σ je abeceda. Množina všech jazyků nad abecedou Σ je nespočetná množina 2Σ*. Množina všech
jazyků, které mohou být přijaty konečným automatem pracujícím s abecedou Σ, se nazývá množina
regulárních jazyků ℒ3 ⊂ 2Σ*.

### Příklady regulárních jazyků nad abecedou Σ = {a, b}

- ∅, Σ* = {a, b}*
- {ε}, {a}, {b}, {a, b}, případně libovolný konečný jazyk
- {an | n >= 0}

- {w ∈ {a, b}* | #a(w) mod 2 = #b(w) mod 3 }
- {w ∈ {a, b}* | #a(w) = #b(w) ∧ |w| < 10}

### Příklady jazyků nad abecedou Σ = {a, b}, které nejsou regulární

- {anbn | n >= 0}
- {w ∈ {a, b}* | #a(w) = #b(w) ∧ |w| > 10}

- {ww | w ∈ {a, b}*}
- {<S> | <S> je kód Postova systému nad kódovou abecedou {a, b}, který nemá řešení}

### Varianty konečných automatů

Deterministický konečný automat (DKA) je pětice A = (Q, Σ, δ, s0, F), kde
- Q je konečná, neprázdná množina stavů
- Σ je abeceda (konečná, neprázdná množina symbolů)
- δ : Q × Σ → 2Q je přechodová funkce, kde ∀q ∈ Q : ∀a ∈ Σ : |δ(q, a)| <= 1

- s0 ∈ Q je počáteční stav
- F ⊆ Q je množina koncových stavů

V případě deterministického konečného automatu je z daného stavu s daným symbolem možné přejít
maximálně do jednoho dalšího stavu. Každý deterministický konečný automat je triviálně
nedeterministický.

Pozn.: Přechodovou funkci zde pro jednoduchost chápeme jako totální (je definovaná pro každý možný
stav a symbol abecedy), přičemž v některých případech zobrazuje do jednoprvkové množiny, jindy do
prázdné množiny.

Rozšířený konečný automat (RKA) je pětice A = (Q, Σ, δ, s0, F), kde
- Q je konečná, neprázdná množina stavů
- Σ je abeceda (konečná, neprázdná množina symbolů)
- δ : Q × (Σ ∪ {ε}) → 2Q je přechodová funkce
- s0 ∈ Q je počáteční stav
- F ⊆ Q je množina koncových stavů

V případě rozšířeného konečného je možné vytvářet takzvané ε-přechody, při jejichž použití není
přečten žádný symbol ze vstupu (přechod potom značí pouhou změnu stavu v aktuální konfiguraci).
Každý nedeterminisický konečný automat je triviálně rozšířený.

Úplně definovaný (úplný) deterministický konečný automat (ÚDKA) je pětice A = (Q, Σ, δ, s0, F), kde
A je deterministický automat s totální přechodovou funkcí, přičemž ∀q ∈ Q : ∀a ∈ Σ :

|δ(q, a)| = 1, tedy každá dvojice (q, a), kde q je stav a a je symbol abecedy, je zobrazena na
množinu obsahující právě jeden stav. Nemůže se tedy stát, že by v některém stavu nebylo možné s
některým symbolem provést přechod.

Ať A = (Q, Σ, δ, s0, F) je úplný deterministický konečný automat a q, r ∈ Q jsou dva stavy. Řekneme,
že řetězec w ∈ Σ* rozlišuje stavy q, r ⇔ (q, w) ⊢* (f1, ε) ∧ (r, w) ⊢* (f2, ε) ∧ (f1 ∈ F ⊕ f2 ∈ F)
(‘⊕’ značí exkluzivní OR, tedy XOR), tedy po dočtení řetězce w ze stavů q, r se právě v jednom
případě ocitneme v koncovém stavu.

V níže uvedeném automatu stavy s0, q rozlišuje řetězec b, neboť (s0, b) ⊢* (q, ε), kde q je
nekoncový stav, a (q, b) ⊢* (f, ε), kde f je koncový stav.

Ať A = (Q, Σ, δ, s0, F) je úplný deterministický konečný automat a q, r ∈ Q jsou dva stavy. Stavy q,
r jsou k-nerozlišitelné (psáno q ≡k r), pokud ∀w ∈ Σ* : |w| <= k ⇒ w nerozlišuje stavy q, r.
Neexistuje tedy žádný řetězec délky k nebo kratší, který by rozlišoval stavy q, r. Stavy q, r jsou
nerozlišitelné tehdy, pokud platí, že ∀k ∈ ℕ : q ≡k r, tedy stavy jsou k-nerozlišitelné pro
libovolné přirozené k. Jinak řečeno, stavy q, r jsou nerozlišitelné tehdy, pokud by se shodovaly
jazyky automatu A v případě, že by stav q byl počáteční a v případě, že by stav r byl počáteční.

Ať A = (Q, Σ, δ, s0, F) je konečný automat. Stav q ∈ Q je nedosažitelný (nedostupný), pokud ∀w ∈ Σ*
: ¬((s0, w) ⊢* (q, ε)), tedy do stavu q není možné dospět žádnou konečnou sekvencí přechodů z
počátečního stavu.

Ať A = (Q, Σ, δ, s0, F) je úplný deterministický konečný automat. Automat A je redukovaný
(minimální), pokud žádný jeho stav není nedosažitelný a pro žádné dva různé stavy neplatí, že by
byly nerozlišitelné. Ke každému regulárnímu jazyku existuje právě jeden redukovaný ÚDKA (až na
pojmenování stavů).

Na následujícím obrázku vlevo je znázorněn automat A, který není redukovaný, neboť stavy q1, q2 jsou
nerozlišitelné. Vpravo vidíme ekvivalentní automat (přijímající stejný jazyk), který je redukovaný

### Transformace variant konečných automatů

Představili jsme si modely NKA, DKA, RKA, ÚDKA, redukovaný ÚDKA. Všechny tyto modely mají stejnou
vyjadřovací sílu, tedy všechny přijímají právě třídu regulárních jazyků ℒ3. Jednotlivé modely je
možné na sebe vzájemně převádět. Představíme si několik převodů. Všechny ostatní vyplynou z
tranzitivity.

Převod NKA na RKA. Každý nedeterministický konečný automat je triviálně rozšířený, je jeho
speciálním případem. Nepoužívá v sobě epsilon přechody, ale plně vyhovuje definici rozšířeného
konečného automatu. Není tedy třeba provádět žádný převod.

Převod DKA na NKA. Každý deterministický konečný automat je triviálně nedeterministický, je jeho
speciálním případem. Nepoužívá v sobě nedeterminismus, ale plně vyhovuje definici
nedeterministického konečného automatu. Není tedy třeba provádět žádný převod.

Převod ÚDKA na DKA. Každý úplný deterministický konečný automat je triviálně deterministický, je
jeho speciálním případem. Není tedy třeba provádět žádný převod.

Převod redukovaného ÚDKA na ÚDKA. Každý redukovaný úplný deterministický konečný automat je
triviálně úplný deterministický, je jeho speciálním případem. Není tedy třeba provádět žádný převod.

Převod NKA na DKA: Determinizace. Ať A = (Q, Σ, δ, s0, F) je NKA. Jelikož z jednoho stavu může být
možné při čtení symbolu přejít do několika různých stavů, lze změnit stavový prostor automatu tím
způsobem, že tyto cílové stavy jako celek budou představovat jediný stav nového automatu, aby bylo
dosaženo determinismu. Původní stavový prostor Q lze tedy změnit na jeho potenční množinu 2Q.

Převod proběhne následovně. Z NKA A = (Q, Σ, δ, s0, F) konstruujeme DKA A’ = (Q’, Σ, δ’, s0’, F’).
Postupně budujeme stavový prostor Q’. Každý stav automatu A’ bude nějakou podmnožinou množiny Q.
- s0’ = {s0}
- pokud q’ je již vytvořený stav automatu A’, pak definujeme ∀a ∈ Σ : δ’(q, a) = ∪[r ∈ q] δ(r, a)

- q ∈ F’ ⇔q ∈ Q’ ∧ q ∩ F ≠ ∅, tedy stav označíme jako koncový tehdy, pokud je jeho průnik s množinou
  koncových stavů původního automatu neprázdný

Mějme nedeterministický konečný automat uvedený na obrázku. Proveďme jeho determinizaci.

Použijeme tabulkovou metodu, kdy postupně budujeme prostor dosažitelných stavů. Šipka doleva
znázorňuje počáteční stav, šipka doprava koncový stav. a b

→{1} {1, 2} ∅

{1, 2} {1, 2} {3}

←{3} {1} {1, 2}

∅ ∅ ∅

Převod RKA na ÚDKA. Ať A = (Q, Σ, δ, s0, F) je RKA, q ∈ Q. Definujeme zobrazení ε-uzávěr : Q →2Q:
ε-uzávěr(q) = {r ∈ Q | ∃w ∈ Σ* : (q, w) ⊢* (r, w)}

ε-uzávěr pro stav q je množina stavů, které jsou z q dosažitelné bez přečtení symbolu. Do ε- uzávěru
stavu q tedy patří samotný stav q a všechny stavy, které jsou z q dosažitelné pomocí ε- přechodů.
Zobecníme ε-uzávěry i pro množiny jako sjednocení ε-uzávěrů pro jednotlivé prvky vstupní množiny.

Převod proběhne následovně. Z RKA A = (Q, Σ, δ, s0, F) konstrujeme ÚDKA A’ = (Q’, Σ, δ’, s0’, F’).
Postupně budujeme stavový prostor Q’. Každý stav automatu A’ bude nějakou podmnožinou množiny Q.
- s0’ = ε-uzávěr(s0)
- pokud q’ je již vytvořený stav automatu A’, pak definujeme ∀a ∈ Σ : δ’(q, a) = ε- uzávěr(δ(q, a)),
  přičemž ε-uzávěr(δ(q, a)) je nový stav, pokud dosud neexistuje. Každý stav zde odpovídá nějaké
  množině stavů původního automatu A
- q ∈ F’ ⇔q ∈ Q’ ∧ q ∩ F ≠ ∅, tedy stav označíme jako koncový tehdy, pokud je jeho průnik s množinou
  koncových stavů původního automatu neprázdný

Mějme automat uvedený na obrázku.

### Vypočtěme ε-uzávěry stavů

- ε-uzávěr(1) = {1, 2}
- ε-uzávěr(2) = {2}
- ε-uzávěr(3) = {1, 2, 3}

Jelikož stav 1 byl počáteční, bude v novém automatu počáteční stav {1, 2}.
- δ’({1, 2}, a) = ε-uzávěr({1, 3}) = {1, 2, 3}
- δ’({1, 2}, b) = ε-uzávěr({3}) = {1, 2, 3}
- δ’({1, 2, 3}, a) = ε-uzávěr({1, 2, 3}) = {1, 2, 3}
- δ’({1, 2, 3}, b) = ε-uzávěr({1, 2, 3}) = {1, 2, 3}

Nový stav {1, 2, 3} je koncový, neboť stav 3 byl koncový v původním automatu.

Převod DKA na ÚDKA. Při převodu deterministického konečného automatu A na ekvivalentní (přijímající
stejný jazyk) úplně definovaný konečný automat A’ stačí vytvořit nový nekoncový stav (takzvaný SINK
stav, odtok). Pokud pro některý stav q a některý symbol a je v automatu A hodnota δ(q, a) = ∅, pak v
automatu A’ zavedeme δ(q, a) = {SINK}. Podobně δ(SINK, a) = {SINK} pro každý symbol a. Na obrázku
vlevo je uveden deterministický konečný automat A s abecedou {a, b, c} a k němu ekvivalentní úplný
deterministický konečný automat A’.

Převod ÚDKA na redukovaný ÚDKA: Minimalizace. Ať A = (Q, Σ, δ, s0, F) je ÚDKA. Po odstranění
nedostupných stavů postupně počítáme relace k-nerozlišitelnosti pro zvyšující se k od 0 výše.
Ekvivalenční třídy relace představují kandidáty na stavy nového automatu. Jakmile se relace v dalším
kroku nezmění, byly nalezeny stavy redukovaného automatu.

Uvažujme o uvedeném automatu.

Relaci 0-nerozlišitelnosti lze vypočíst jednoduše, neboť dva stavy jsou 0-nerozlišitelné tehdy,
pokud jsou oba koncové, nebo oba nekoncové. Vytvoříme ekvivalenční třídy I = {1, 2, 4} a II = {3}
relace ≡0. Následně pro všechny stavy a pro všechny symboly vypíšeme, do které ekvivalenční třídy
bychom dospěli, pokud bychom z jednotlivých stavů provedli krok při čtení daného symbolu. To je
uvedeno v tabulce níže.

≡0 stav a b c

→I 1 I I I

2 I II I

4 I II I

←II 3 I I I

Vidíme, že řádky pro stavy 1 a 2 se liší. To znamená, že ačkoliv jsou tyto stavy 0-nerozlišitelné,
nejsou 1-nerozlišitelné, neboť je rozlišuje řetězec b. Při výpočtu relace 1-nerozlišitelnosti tedy
rozštěpíme existující třídy tak, aby se ve stejné třídě nacházely stavy, které byly 0-nerozlišitelné
a současně měly v uvedené tabulce stejně ohodnocené řádky. Vznikne tak nová relace ≡1 s
ekvivalenčními třídami I = {1}, II = {2, 4}, III = {3}.

≡1 stav a b c

→I 1 II II I

### II 2 I III II

4 I III II

←III 3 II II I

Jelikož se v rámci každé ekvivalenční třídy shodují ohodnocení řádků, našli jsme stavy redukovaného
automatu dané těmito ekvivalenčními třídami. Následující obrázek odpovídá redukovanému automatu. Lze
snadno nahlédnout, že jsme sloučili stavy 2 a 4, které v původním automatu byly nerozlišitelné.

### Myhill-Nerodova věta

Ať A = (Q, Σ, δ, s0, F) je ÚDKA a q ∈ Q je stav. Jazyk přístupových řetězců stavu q je množina
L-1(q) = {w ∈ Σ* | (s0, w) ⊢* (q, ε)}, tedy množina všech řetězců, které by byly dočteny ve stavu q,
pokud by byly čteny z počátečního stavu s0. Jinak řečeno, L-1(q) by byl jazyk automatu A, pokud by q
byl jediný koncový stav. Uvažujme o následujícím automatu.

### Jazyky přístupových řetězců jednotlivých stavů jsou následující

- L-1(s0) = {ε}
- L-1(q1) = {a}
- L-1(q2) = {b}
- L-1(f) = {aa, bb} · {a, b}*
- L-1(SINK) = {ab, ba} · {a, b}*

Jelikož je automat úplný, leží každý řetězec z množiny Σ* v některé z výše uvedených množin. Jelikož
je automat deterministický, jsou tyto množiny po různých dvojicích disjunktní. To ale znamená, že
systém množin {L-1(s0), L-1(q1), L-1(q2), L-1(f), L-1(SINK)} = {{ε}, {a}, {b}, {aa, bb}·{a, b}*,
{ab, ba}·{a, b}*} je rozkladem množiny Σ*. Připomeňme, že ke každému rozkladu množiny přísluší
nějaké relace ekvivalence na této množině.

Ať A = (Q, Σ, δ, s0, F) je ÚDKA. Relaci ~ ⊆ Σ* × Σ* nazveme pravou kongruencí, pokud současně
- ~ je relace ekvivalence
- ∀u, v, w ∈ Σ* : u ~ v ⇒ uw ~ vw
- (∀u, v ∈ Σ* : ∀ a ∈ Σ : u ~ v ⇒ ua ~ va, což je ekvivalentní s předchozím bodem)

Lze říci, že dva řetězce jsou v relaci pravé kongruence, pokud po jejich dočtení skončíme ve stejném
stavu automatu. Pokud jsou dva řetězce v relaci ~, pak budou v relaci i tehdy, pokud za ně připojíme
libovolnou příponu. To odpovídá intuitivnímu chápání konečného automatu. Pokud dva řetězce dočteme
ve stejném stavu, bude jakýkoliv další běh automatu probíhat v obou případech identicky, budeme
pokračovat stejnou cestou nehledě na to, jakou další příponu přečteme. Relace pravé kongruence tedy
vždy popisuje nějaký úplný deterministický konečný automat, pokud má příslušný rozklad konečný počet
tříd.

Jelikož je relace ~ ekvivalencí na množině Σ*, je zřejmé, že existuje rozklad Σ*\ ~, který je roven
systému množin přístupových řetězců jednotlivých stavů automatu představenému výše.

Ať A = (Q, Σ, δ, s0, F) je ÚDKA. Relaci ~L ⊆ Σ* × Σ* nazveme prefixovou ekvivalencí, pokud současně
- ~L je relace ekvivalence
- ∀u, v ∈ Σ* : u ~L v ⇔ (∀w ∈ Σ* : uw ∈ L ⇔ vw ∈ L)

Aby byly dva řetězce v relaci prefixové ekvivalence, musí být dočteny ve stejném stavu automatu,
tedy prefixová ekvivalence je speciálním případem pravé kongruence. Definice si však vynucuje, aby
žádné dva stavy tohoto automatu nebyly nerozlišitelné. Pokud by to tomu totiž došlo, platila by
podmínka (∀w ∈ Σ* : uw ∈ L ⇔ vw ∈ L), ovšem řetězce u, v by nebyly v relaci pravé kongruence.
Prefixová ekvivalence je tedy speciálním případem pravé kongruence popisující redukovaný automat pro
jazyk L, pokud má příslušný rozklad konečný počet tříd. To znamená, že relace prefixové ekvivalence
je největší pravou kongruencí vzhledem k relaci ⊆.

Myhill-Nerodova věta je tvrzení o regulárních jazycích, které dává do souvislosti konečné automaty,
relace pravé kongruence a relace prefixové ekvivalence. Její znění je následující:
- Následující tři tvrzení jsou ekvivalentní:
  - Pro jazyk L existuje DKA, který ho přijímá
  - L je sjednocením některých tříd rozkladu Σ* dle relace pravé kongruence ~ s konečným indexem
    (konečným počtem tříd rozkladu Σ*/~)
  - Relace prefixové ekvivalence ~L má konečný index (konečný počet tříd rozkladu

### Σ*/~L)

Myhill-Nerodovu větu je možné použít pro důkaz regularity, nebo neregularity jazyka L. Chceme-li
dokázat, že jazyk L je regulární, najdeme relaci pravé kongruence ~ s konečným indexem takovou, že L
je sjednocením některých tříd rozkladu Σ*/~. Chceme-li dokázat, že jazyk L není regulární, ukážeme,
že relace ~L má nekonečný index, tedy automat, který by L popisoval, by musel mít nekonečný počet
stavů, což odporuje definici konečného automatu. Jelikož je prefixová ekvivalence největší pravou
kongruencí, i všechny pravé kongruence ~, kde L je sjednocením některých tříd rozkladu Σ*/~, by měly
nekonečný index. Z toho plyne, že neexistuje konečný automat, který L přijímá, tedy L není
regulární.

Ukázka důkazu neregularity pomocí Myhill-Nerodovy věty.
- Ukažme, že jazyk L = {anbn | n >= 0} není regulární
  - Pro spor předpokládejme, že L je regulární
  - Z Myhill-Nerodovy věty plyne, že relace prefixové ekvivalence ~L má konečný index, tedy můžeme
    si být jisti, že je roven nějakému přirozenému číslu n, neboli ∃n ∈ ℕ : | Σ*/~L | = n
  - Vyberme n+1 slov z množiny Σ* : ε, a, …, an
  - Zaveďme parametry i, j ∈ ℕ, kde 0 <= i <= n ∧ 0 <= j <= n ∧ i ≠ j, abychom se obecně mohli
    odkazovat ke dvěma různým slovům ai, aj z našeho výběru slov
  - Myhill-Nerodova věta říká, že ∀u, v ∈ Σ* : u ~L v ⇔ (∀w ∈ Σ* : uw ∈ L ⇔ vw ∈ L), tedy aby
    řetězce ai, aj byly v relaci ~L, muselo by platit ∀w ∈ Σ* : aiw ∈ L ⇔ ajw ∈ L. Zkusme najít
    řetězec w, který by tuto podmínku porušil

  - Zvolme w = bi, potom aibi ∈ L, ale ajbi ∉ L, neboť jsme zavedli i ≠ j, slova ai, aj tedy nejsou
    v relaci ~L
  - To ale znamená, že žádná dvě různá slova z našeho výběru ε, a, …, an nemohou být v relaci ~L,
    neboť jsme se pomocí parametrů i, j odkazovali k libovolným dvěma různým slovům z tohoto výběru
  - Pokud nejsou žádná dvě různá slova ε, a, …, an v relaci ~L, nemohou být ve stejné třídě rozkladu
    Σ*/~L, tedy těchto tříd musí být určitě nejméně n+1, neboť v našem výběru je n+1 slov
  - My jsme ale v úvodu řekli, že tříd rozkladu Σ*/~L je přesně n, což je spor. Ukázalo se, že pro
    každé přirozené číslo n platí, že počet tříd tohoto rozkladu je vyšší než n, tedy je nekonečný
  - Spor vychází z předpokladu, že L je regulární jazyk, tudíž L není regulární

Ukázka důkazu regularity pomocí Myhill-Nerodovy věty.
- Ukažme, že jazyk L = {w ∈ {a, b}+ | #a(w) mod 2 = 0} je regulární
  - Sestrojíme relaci pravé kongruence ~ takovou, že L bude sjednocením některých tříd rozkladu Σ*/~
    a relace ~ bude mít konečný index
  - ∀u, v ∈ Σ* : u ~ v ⇔ (#a(u) mod 2 = #a(v) mod 2 = 0 ∧ u ≠ ε ∧ v ≠ ε ) ∨ (#a(u) mod 2 = #a(v) mod
    2 = 1) ∨ (u = v = ε)
  - Rozklad Σ*\~ = {{ε}, {w ∈ {a, b}+ | #a(w) mod 2 = 0}, {w ∈ {a, b}+ | #a(w) mod 2 = 1}}, tedy
    sjednocením některých tříd tohoto rozkladu s konečným indexem získáme jazyk L
  - L je tedy regulární

### Pumping lemma pro regulární jazyky

Pumping lemma pro regulární jazyky je tvrzení, které popisuje vlastnost, která musí platit pro každý
regulární jazyk. Pokud tedy pro nějaký jazyk tato vlastnost neplatí, určitě není regulární. Tímto
způsobem je možné dokazovat neregularitu jazyka.

Intuice. Mějme DKA na obrázku.

Tento automat obsahuje cyklus, díky čemuž dokáže i pomocí konečného stavového prostoru přijímat
nekonečný jazyk. Pokud automat přijímá nějaký řetězec, jehož délka je vyšší než počet stavů
automatu, pak je jasné, že při tomto akceptujícím běhu bylo nutné některý stav navštívit vícekrát
(projít cyklem).

Uvažujme o přijetí slova w = abaaac. Jelikož |w| = 6, ale automat má pouze 4 stavy, jistě musí při
akceptujícím běhu slova w být navštíven cyklus: (s0, abaaac) ⊢ (q, baaac) ⊢ (r, aaac) ⊢ (q, aac) ⊢
(r, ac) ⊢ (q, c) ⊢ (f, ε)

Pokud bychom z tohoto akceptujícího běhu daný cyklus vypustili, pak by takto přečtené slovo určitě
bylo také přijato: (s0, aaac) ⊢ (q, aac) ⊢ (r, ac) ⊢ (q, c) ⊢ (f, ε)

Podobně, pokud bychom daný cyklus v libovolném kladném konečném počtu zopakovali, takto přečtené
slovo by rovněž bylo automatem přijato: (s0, aaabaaac) ⊢ (q, aabaaac) ⊢ (r, abaaac) ⊢ (q, baaac) ⊢
(r, aaac) ⊢ (q, aac) ⊢ (r, ac) ⊢ (q, c) ⊢ (f, ε)

Navíc, pokud čteme nějaké velmi dlouhé slovo (které je výrazně delší než počet stavů automatu), musí
být navštíven cyklus už někdy ze začátku čtení slova (ve stejném nebo nižším počtu kroků než je
počet stavů automatu), neboť s každým krokem před prvním navštívením cyklu snižujeme množinu stavů,
které ještě nebyly navštíveny. Jakmile tuto množinu vyprázdníme, další krok nás jistě povede do
stavu, který jsme už dříve navštívili (uzavřeme cyklus). (s0,
aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaac) ⊢

(q, aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaac) ⊢ (r, aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaac) ⊢ (q,
aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaac) ⊢

(q, aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaac) ⊢*

… ⊢* (f, ε)

Tyto tři vlastnosti využijeme při formulaci Pumping lemmatu pro regulární jazyky L ∈ ℒ3 ⇒ (∃k > 0 :
∀w ∈ Σ* : w ∈ L ∧ |w| >= k ⇒

∃x,y,z ∈ Σ* : xyz = w ∧ |y| > 0 ∧ |xy| <= k ∧ ∀i ∈ ℕ : xyiz ∈ L)

Jinak řečeno, pokud je jazyk L regulární, pak existuje dostatečně vysoké číslo k (můžeme chápat
například jako počet stavů automatu přijímajícího daný jazyk), že každé slovo, které patří do jazyka
L a je delší než k, lze rozdělit na tři části x, y, z (lze chápat tak, že část x je část slova čtená
před navštívením prvního cyklu, část y je část slova čtená v rámci prvního běhu cyklem a část z je
zbytek slova), přičemž část y je neprázdná (neboť v rámci běhu cyklem je nutné něco přečíst), části
x, y jsou poměrně krátké (neboť první běh cyklem je dokončen už velice brzy ze začátku čtení slova)
a část y lze v libovolném konečném počtu zopakovat, přičemž takto přečtené slovo stejně bude
automatem přijato (neboť počet provedení cyklu nijak neovlivní dosažení koncového stavu, pokud
původní slovo automatem přijato bylo).

Jde o vlastnost, která přímo plyne z konstrukce konečných automatů přijímajících nekonečné jazyky.
Pokud tedy nějaký jazyk tuto vlastnost nemá, nelze pro něj zkonstruovat konečný automat, tedy není
regulární.

Pumping lemma pro regulární jazyky platí i pro konečné jazyky, ačkoliv automaty přijímající takové
jazyky nemají žádné dosažitelné a současně ukončující cykly, které by bylo možné v běhu opakovat,
nebo vypouštět. Uvažujme o následujícím automatu.

Tento automat přijímá konečný jazyk {a, aa, bb}. Pokud bychom v Pumping lemmatu zvolili k = 5, pak
by bylo lemma splněno i pro tento konečný jazyk, neboť žádné slovo z něj není delší než k, tedy levá
strana implikace na pravé straně Pumping lemmatu by nebyla nikdy splněna, tudíž pravá strana Pumping
lemmatu by platila vždy.

Toto ovšem platí pouze pro konečné jazyky, neboť v nich jsou délky řetězců shora ohraničeny.

Důkaz neregularity pomocí Pumping lemmatu. Pro důkaz neregularity pomocí Pumping lemmatu převedeme
Pumping lemma do tvaru obměněné věty. (∀k > 0 : ∃w ∈ Σ* : w ∈ L ∧ |w| >= k ∧

∀x,y,z ∈ Σ* : xyz = w ∧ |y| > 0 ∧ |xy| <= k ⇒ ∃i ∈ ℕ : xyiz ∉ L) ⇒ L ∉ ℒ3

Pokud pro jazyk L ukážeme, že levá strana Pumping lemmatu ve tvaru obměněné věty platí, pak z toho
plyne, že jazyk L není regulární. Ukažme důkaz neregularity jazyka L = {anbn | n >= 0}.

Uvažujme o libovolném k > 0. Pro každé takové k zvolme řetězec w ∈ L, který je delší nebo stejně
dlouhý jako k. Zvolme například w = akbk, toto slovo vždy patří do jazyka L a je delší než k. Nyní
uvažujme o všech možných rozděleních w = xyz, která splňují ty podmínky, že |y| > 0 a |xy| <= k.
Tato rozdělení můžeme vyjádřit následovně:

x = aα y = aβ z = ak-α-βbk,

kde α + β ∈ ℕ, β > 0 a α + β <= k. Lze snadno nahlédnout, že xyz = aαaβak-α-βbk = akbk = w. Takto
jsme parametricky vyjádřili veškerá možná rozdělení splňující dané požadavky. Nyní zvolme i = 2 a
studujme slovo w’ = xyiz = xy2z = aαa2βak-α-βbk = ak+βbk ∉ L, neboť β > 0, což odporuje definici
jazyka L, neboť počty symbolů a, b se nerovnají. Splnili jsme levou stranu obměněné věty, tedy jazyk
L není regulární.

Pokud v textu najdete chybu, nebudete něčemu rozumět nebo budete mít dojem, že by bylo vhodné něco
doplnit, kontaktujte na discordu uživatele kocotom.

### Studentská kostra: old-20

### 64. Regulární množiny, regulární výrazy a rovnice nad regulárními výrazy.

### Odkaz na video: SZZ: Regulární množiny, regulární výrazy

Video pokrývá témata: Regulární množiny, regulární výrazy. Regulární množiny. Regulární výrazy.
Převod regulárních výrazů na konečné automaty. Rovnice nad regulárními výrazy. Převod konečných
automatů na regulární výrazy pomocí jazyků stavů. Převod konečných automatů na regulární výrazy
pomocí množin přístupových řetězců.

### Regulární množiny

Ať Σ je abeceda. Regulární množina nad abecedou Σ je libovolná množina definovaná rekurzivně
následujícím způsobem:
- ∅ je regulární množina
- {ε} je regulární množina
- ∀a ∈ Σ: {a} je regulární množina
- ať P, Q jsou regulární množiny, pak
  - P ∪ Q je regulární množina
  - P · Q je regulární množina
  - P* je regulární množina
- žádné další regulární množiny nad abecedou Σ neexistují Regulární množina je tedy taková množina,
  kterou je možné získat z prázdné množiny, z množiny obsahující epsilon a z jednoprvkových množin
  obsahujících symboly abecedy konečnou aplikací sjednocení, konkatenace a iterace množin. V tomto
  případě zavádíme precedenci operátorů * > · > ∪.

Každá regulární množina popisuje nějaký regulární jazyk. Naopak, každý regulární jazyk je možné
popsat nějakou regulární množinou. Třída regulárních množin odpovídá třídě regulárních jazyků ℒ 3.

### Příkladem regulárního jazyka je jazyk

L = {w ∈ {a, b}* | #a(w) mod 3 = 1 ∨ w ∈ {b, bb}}, který je možné zapsat pomocí regulárních množin
jako L = {b}* · {a} · {b}* · ({b}* · {a} · {b}* · {a} · {b}* · {a} · {b}*)* ∪ {b} ∪ {b} · {b}.

### Regulární výrazy

Regulární výrazy jsou definované pomocí regulárních množin. Jde o zjednodušený zápis regulárních
množin. Ať Σ je abeceda. Regulární výraz nad abecedou Σ lze rekurzivně definovat následovně:
- ∅ je regulární výraz pro regulární množinu ∅
- ε je regulární výraz pro regulární množinu {ε}
- ∀a ∈ Σ: a je regulární výraz pro regulární množinu {a}
- ať p, q jsou po řadě regulární výrazy pro regulární množiny P, Q, pak
  - p + q je regulární výraz pro regulární množinu P ∪ Q
  - pq je regulární výraz pro regulární množinu P · Q
  - p* je regulární výraz pro regulární množinu P*
- žádné další regulární výrazy nad abecedou Σ neexistují

Regulární výraz je textový řetězec odpovídající nějakému regulárnímu jazyku. Ke každému regulárnímu
jazyku (i ke každé regulární množině) existuje odpovídající regulární výraz popisující stejný jazyk.
Analogicky, ke každému regulárnímu výrazu existuje ekvivalentní regulární jazyk (i regulární
množina). Třída regulárních výrazů odpovídá třídě regulárních jazyků ℒ3.

### K regulární množině

L = {b}* · {a} · {b}* · ({b}* · {a} · {b}* · {a} · {b}* · {a} · {b}*)* ∪ {b} ∪ {b} · {b} lze najít
regulární výraz L = b*ab*(b*ab*ab*ab*)* + b + bb.

### Transformace regulárních výrazů na konečné automaty

Každý regulární výraz jej možné transformovat na ekvivalentní konečný automat. Při převodu využijeme
faktu, že regulární výrazy se definují rekurzivně, tedy že jsou definovány minimální regulární
výrazy a způsoby, jak z nich tvořit složitější celky. Převod definujeme podobným způsobem, přičemž
zajistíme, aby každý konečný automat, který bude výsledkem takového přechodu, měl právě jeden
počáteční a právě jeden koncový stav. Uvažujme o abecedě Σ.

### Automat pro regulární výraz ∅

### Automat pro regulární výraz ε

### Automat pro regulární výraz a (a ∈ Σ)

Ať p, q jsou dva regulární výrazy. Na obrázcích je naznačeno, že již máme k dispozici automaty
ekvivalentní regulárním výrazům p, q. Jejich vnitřní struktura nás nyní nezajímá, podstatné je, že
oba mají právě jeden počáteční a právě jeden koncový stav.

### Automat pro regulární výraz p + q

U automatů odpovídajících regulárním výrazům p, q zrušíme příznaky počátečních a koncových stavů.
Vytvoříme nový počáteční a nový koncový stav. Z nového počátečního stavu povedeme ε- přechody do
původních počátečních stavů, z původních koncových stavů povedeme ε-přechody do nového koncového
stavu.

### Automat pro regulární výraz pq

U automatů odpovídajících regulárním výrazům zrušíme příznaky počátečních a koncových stavů.
Vytvoříme nový počáteční a nový koncový stav. Z nového počátečního stavu povedeme ε- přechod do
původního počátečního stavu pro automat odpovídající regulárnímu výrazu p. Z původního koncového
stavu automatu odpovídajícího regulárnímu výrazu q povedeme ε-přechod do nového koncového stavu. Z
původního koncového stavu automatu odpovídajícího regulárnímu výrazu p povedeme ε-přechod do
původního počátečního stavu automatu odpovídajícího regulárnímu výrazu q.

### Automat pro regulární výraz p*

U automatu odpovídajícího regulárnímu výrazu p zrušíme příznak počátečního a koncového stavu.
Vytvoříme nový počáteční stav, který povede přes ε-přechod do původního počátečního stavu. Rovněž
vytvoříme nový koncový stav, do nějž povede ε-přechod z původního koncového stavu. Z původního
koncového stavu povedeme ε-přechod do původního počátečního stavu, což odpovídá možnosti odstartovat
další iteraci. Z nového počátečního stavu povedeme přechod do nového koncového stavu, což odpovídá
možnosti neprovést jedinou iteraci a přijmout prázdný řetězec.

Konečnou aplikací těchto pravidel jsme schopni převést libovolný regulární výraz na konečný automat
s ε-přechody. Tento automat je poté možné determinizovat a minimalizovat.

Příklad. Ukažme převod regulárního výrazu (ab + b*)* na konečný automat. Nejprve detekujme minimální
elementy, pro něž vytvoříme odpovídající automaty. V případě regulárního výrazu (ab + b*)* půjde o
automaty odpovídající regulárním výrazům a, b, b.

Uvědomme si, že precedence operátorů je následující: * > · > +. Respektujeme navíc i uzávorkování. Z
automatů odpovídajících regulárním výrazům a, b vytvoříme automat odpovídající regulárnímu výrazu
ab. Z automatu odpovídajícího regulárnímu výrazu b vytvoříme automat, jenž bude odpovídat
regulárnímu výrazu b*.

Z automatů odpovídajících regulárním výrazům ab, b* nyní vytvoříme automat odpovídající regulárnímu
výrazu ab + b*.

Z automatu odpovídajícího regulárnímu výrazu ab + b* nyní vytvoříme automat odpovídající regulárnímu
výrazu (ab + b*)*.

Tento automat samozřejmě nyní lze determinizovat a minimalizovat.

### Rovnice nad regulárními výrazy

Ať Σ je abeceda a ať A = (Q, Σ, δ, s0, F) je konečný automat, q ∈ Q.

### Jazyk stavu q je množina řetězců

[q] = {w ∈ Σ* | ∃f ∈ F : (q, w) ⊢* (f, ε)}. Jinak řečeno, jde o množinu takových řetězců, které by
byly automatem přijaty, kdyby jejich čtení bylo zahájeno ve stavu q. Případně jde o jazyk, který by
odpovídal automatu A, kdyby q byl počáteční stav. Zřejmě [s0] = L(A).

### Množina přístupových řetězců stavu q je množina řetězců

L-1(q) = {w ∈ Σ* | (s0, w) ⊢* (q, ε)}. Jinak řečeno, jde o množinu takových řetězců, které jsou
automatem dočteny ve stavu q. Případně jde o jazyk, který by odpovídal automatu A, kdyby byl q
jediný koncový stav. Zřejmě ∪f∈FL-1(f) = L(A).

Rovnice nad regulárními výrazy jsou takové rovnice, kde jednotlivé koeficienty a neznámé odpovídají
regulárním výrazům nad abecedou Σ. Pro spojování neznámých a koeficientů využíváme pouze operátory
+, ·, *.

Ať Σ je abeceda. Rovnici nad regulárními výrazy nazveme rovnicí nad regulárními výrazy ve
standardním tvaru vzhledem k neznámým {X1, X2, …, Xn}, pokud má následující tvar: Xi = a0 + a1X1 +
a2X2 + … + anXn kde {X1, X2, …, Xn} ∩ Σ = ∅ ∧ 1 <= i <= n ∧ i, n ∈ ℕ a a0, a1, …., an jsou regulární
výrazy nad Σ. Systém takových rovnic označíme soustavou rovnic nad regulárními výrazy ve standardním
tvaru.

Manipulace s rovnicemi. Při řešení soustav rovnic nad regulárními výrazy je možné využívat techniky
- dosazování
  - dosazujeme pravé strany rovnic za odpovídající neznámé
  - máme-li například rovnice X = aY + bZ, Y = bX, lze psát Y = b(aY + bZ)
- vytýkání a roznásobování
  - jelikož konkatenace je distributivní nad sjednocením, je možné vytýkat a roznásobovat
  - je ovšem důležité si uvědomit, že konkatenace není komutativní
  - máme-li například rovnici X = aY + bY + cZ, lze psát X = (a + b)Y + cZ, ale nelze napsat X = Y(a
    + b) + cZ
  - máme-li například rovnici X = (a + c)Z + bZ, lze psát X = aZ + cZ + bZ, ale nelze napsat X = Za
    + Zc + bZ
- řešení cyklické závislosti
  - mějme rovnici X = pX + q, před dalšími manipulacemi je vhodné odstranit cyklickou závislost
    neznámé na sobě samé
  - jejím řešením je X = p*q
  - to se dá zcela neformálně odvodit tak, že v rovnici X = pX + q jde donekonečna dosazovat pX + q
    za X
  - X = pX + q = p(pX + q) + q = p(p(pX + q) + q) + q = p(p(p(pX + q) + q) + q) + q = … = p*q
- další marginální úpravy
  - přidávání a odebírání neutrálních prvků vzhledem ke sjednocení (∅) a konkatenaci (ε)
    - Y = (a + b)Y je totéž jako Y = (a + b)Y + ∅, zde vhodné použít před přípravou do tvaru X = pX
      + q kvůli absenci členu q
    - X = aX + bε je totéž jako X = aX + b, vhodné pro zjednodušení rovnice
  - komutativita sjednocení, pohlcení podmnožiny nadmnožinou u sjednocení
    - X = aX + bY je totéž jako X = bY + aX
    - X = c + c* je totéž jako X = c*
  - pohlcení iterované podmnožiny iterovanou nadmnožinou u konkatenace
    - X = b(a + b)*a* je totéž jako X = b(a + b)*
    - ovšem X = a*b(a + b)* není totéž jako X = b(a + b)*

Pomocí soustav rovnic nad regulárními výrazy je možné převádět konečné automaty na regulární výrazy.
Neznámé budou v našem pojetí jazyky stavů jednotlivých automatů. Pro každý stav

sestavíme rovnici a vhodnými manipulacemi vyjádříme neznámou odpovídající jazyku počátečního stavu.

Sestavení rovnic pro jazyky stavů automatu. Ať A = (Q, Σ, δ, s0, F) je konečný automat, kde x, y ∈ Q
jsou stavy, a ∈ Σ je symbol abecedy. Pokud y ∈ δ(x, a), pak při vytváření rovnice pro stav x
sestrojíme neznámou X odpovídající jazyku daného stavu automatu, přičemž tato neznámá bude na jedné
straně rovnice a na druhé straně rovnice se mimo jiné bude vyskytovat člen aY. Ten vyjadřuje, že do
jazyku stavu x patří určitě každý řetězec, který začíná symbolem a a pokračuje libovolnou příponou
odpovídající řetězci, který by patřil do jazyka stavu y. Díváme se tedy na příznak koncovosti a na
všechny odchozí hrany.

### Uvažujme o automatu vyobrazeném na schématu níže

Automat má stavy x, y, z, tedy zavedeme tři neznámé X, Y, Z, které budou po řadě popisovat jazyky
těchto stavů. Stavy x, y jsou koncové, tedy na pravých stranách rovnic pro tyto stavy bude muset být
člen ε, neboť samotné ε patří do jazyků těchto stavů. Jelikož ze stavu x je možné provést přechod do
stavu y přes symbol c a do stavu z přes symbol b, budou na pravé straně rovnice pro stav x i členy
cY, bZ. Rovnice pro stav x tedy bude mít následující podobu: X = cY + bZ + ε

### Ostatní rovnice lze sestavit obdobně

### Y = cZ + ε

### Z = aZ + cZ + aX

Tyto tři rovnice tvoří soustavu rovnic nad regulárními výrazy. Nyní ji vyřešme. Vytkneme ze třetí
rovnice zprava Z a vyřešme cyklickou závislost neznámé Z: Z = aZ + cZ + aX Z = (a + c)Z + aX Z = (a
+ c)*aX

### Dosaďme upravenou rovnici stavu z do rovnice stavu y

### Y = cZ + ε

### Y = c(a + c)*aX + ε

Dosaďme upravenou rovnici stavu y i upravenou rovnici stavu z do rovnice stavu x: X = cY + bZ + ε X
= c(c(a + c)*aX + ε) + b((a + c)*aX) + ε

### Rovnici roznásobme, vytkněme zprava x a odstraňme cyklickou závislost

X = c(c(a + c)*aX + ε) + b((a + c)*aX) + ε X = cc(a + c)*aX + c + b(a + c)*aX + ε X = (cc(a + c)*a +
b(a + c)*a)X + c + ε X = (cc(a + c)*a + b(a + c)*a)*(c + ε)

Výsledkem je rovnice pro jazyk počátečního stavu, tedy regulární výraz odpovídající jazyku automatu.

Alternativní metoda. Místo rovnic pro jazyky stavů je možné psát rovnice pro množiny přístupových
řetězců stavů. Místo rovnic ve standardním tvaru Xi = a0 + a1X1 + a2X2 + … + anXn vytváříme rovnice
ve tvaru Xi = a0 + X1a1 + X2a2 + … + Xnan,

přičemž při sestavování rovnic dbáme na příchozí hrany a člen ε přidáme k rovnici počátečního stavu.
Regulárním výrazem ekvivalentním danému automatu bude sjednocení regulárních výrazů odpovídajících
koncovým stavům automatu. V případě automatu

sestavíme rovnice X = Za + ε Y = Xc Z = Za + Zc + Yc + Xb a řešíme obdobnými manipulacemi, přičemž
řešení rovnice X = Xp + q je nyní X = qp* Z = Za + Zc + Yc + Xb Z = Z(a + c) + Yc + Xb Z = (Yc +
Xb)(a + c)* Z = (Xcc + Xb)(a + c)* X = (Xcc + Xb)(a + c)*a + ε X = Xcc(a + c)*a + Xb(a + c)*a + ε X
= X(cc(a + c)*a + b(a + c)*a) + ε X = (cc(a + c)*a + b(a + c)*a)* Y = (cc(a + c)*a + b(a + c)*a)*c X
+ Y = (cc(a + c)*a + b(a + c)*a)* + (cc(a + c)*a + b(a + c)*a)*c X + Y = (cc(a + c)*a + b(a +
c)*a)*(ε + c) Řešením je zde sjednocení množin přístupových řetězců stavů x, y, neboť jde o koncové
stavy.

Pokud v textu najdete chybu, nebudete něčemu rozumět nebo budete mít dojem, že by bylo vhodné něco
doplnit, kontaktujte na discordu uživatele kocotom.
