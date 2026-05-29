# Topic 30 Study Guide

- Otázka: Nerozhodnutelnost, problém zastavení, diagonalizace a redukce
- Primary agent: SZZ TIN Theoretical CS
- Primary courses: TIN
- Support courses: FLP
- Generated from: studentské materiály + lokální mapy zdrojů v `context/`

## Zdrojové Odkazy

- Aktivní studentský soubor: [old-23--tin-nerozhodnutelnost-problem-zastaveni-ts-princip-diagonalizace-a-redukce-postu.md](/#/topic/30?file=context%2Ftin-theoretical-cs%2Fincoming%2Fstudent-materials%2Fold-23--tin-nerozhodnutelnost-problem-zastaveni-ts-princip-diagonalizace-a-redukce-postu.md)
- Původní studentský zdroj: [context/shared/incoming/student-sources/avs_sui_upa_flp_msp_prl_tin-1.pdf](/#/topic/30?file=context%2Fshared%2Fincoming%2Fstudent-sources%2Favs_sui_upa_flp_msp_prl_tin-1.pdf)
- Globální výběr studentských zdrojů: [student-source-selection.md](/#/topic/30?file=context%2Fshared%2Fincoming%2Fstudent-source-selection.md)
- Manifest studentských materiálů: [student-materials manifest](/#/topic/30?file=context%2Fshared%2Fincoming%2Fstudent-materials%2Fmanifest.md)

## Doplnění Z Lokálních Materiálů

- exact: Old undecidability/reductions/PCP question maps to current topic 30.

### Lokální README Mapy

- Source map: [context/tin-theoretical-cs/incoming/slides/README.md](/#/topic/30?file=context%2Ftin-theoretical-cs%2Fincoming%2Fslides%2FREADME.md)

## Topic 30: Undecidability, Halting Problem, Diagonalization, Reductions

- [tin-pr09-nr.pdf](/#/topic/30?file=context%2Ftin-theoretical-cs%2Fincoming%2Fslides%2Ftin-pr09-nr.pdf): boundaries of decidability and undecidability.
- [tin-pr10-log.pdf](/#/topic/30?file=context%2Ftin-theoretical-cs%2Fincoming%2Fslides%2Ftin-pr10-log.pdf): logic and computation; use for proof/decidability connections.
- [tin-pr11-neu.pdf](/#/topic/30?file=context%2Ftin-theoretical-cs%2Fincoming%2Fslides%2Ftin-pr11-neu.pdf): incompleteness and undecidability context.


## Studentská Kostra

### Studentská kostra: old-23

### 67. Nerozhodnutelnost (problém zastavení TS, princip diagonalizace a redukce, Postův korespondenční problém).

### Hranice rozhodnutelnosti

Ať M = (Q, Σ, Γ, δ, q0, qf) je Turingův stroj. Řekneme, že M je úplný Turingův stroj, pokud zastaví
pro každý svůj vstup. O takovém stroji řekneme, že rozhoduje jazyk L(M).

Ať Σ je abeceda. Třída všech jazyků, které je možné přijmout pomocí úplného Turingova stroje, se
nazývá třídou rekurzivních jazyků ℒREC ⊂ 2Σ*. Třída všech jazyků, které je možné přijímat

pomocí (obecného) Turingova stroje, je třídou rekurzivně vyčíslitelných jazyků ℒRE ⊂ 2Σ*. Platí ℒREC
⊂ ℒRE ⊂ 2Σ*, tedy existují jazyky, které nejsou rekurzivně vyčíslitelné (není možné je přijmout
žádným Turingovým strojem) a existují jazyky, které nejsou rekurzivní, ale jsou rekurzivně
vyčíslitelné (není možné je rozhodovat úplným Turingovým strojem, ale je možné je přijmout obecným
Turingovým strojem).

### Ať Σ je abeceda. Rozlišujeme jazyky/problémy, které jsou

- rozhodnutelné
  - rozhodnutelné jsou ty jazyky, které je možné rozhodovat pomocí nějakého úplného

### Turingova stroje, rekurzivní jazyky

  - spustíme-li běh úplného Turingova stroje na libovolném řetězci ze Σ*, stroj vždy v konečném
    počtu kroků zastaví a korektně ohlásí, zda daný řetězec přijímá, nebo odmítá
  - je možné v konečném čase rozhodnout příslušnost/nepříslušnost každého řetězce ze Σ* do daného
    rozhodnutelného jazyka
- nerozhodnutelné
  - neexistuje žádný úplný Turingův stroj, který by takový jazyk rozhodoval
  - pokud je jazyk L nerozhodnutelný, pak buď
    - existuje Turingův stroj, který L přijímá, ale vždy na některých řetězcích, které nepřijímá,
      cyklí, nebo
    - neexistuje ani žádný Turingův stroj, který L přijímá
- pouze částečně rozhodnutelné
  - existuje Turingův stroj, který takový jazyk přijímá, ale neexistuje Turingův stroj, který takový
    jazyk rozhoduje

  - jde o jazyky, které jsou rekurzivně vyčíslitelné, ale nejsou rekurzivní
- ani částečně rozhodnutelné
  - neexistuje žádný Turingův stroj, který takový jazyk přijímá
  - jde o jazyky, které nejsou rekurzivně vyčíslitelné

Uveďme příklady některých jazyků z těchto tříd nad abecedou Σ = {0, 1, #}:
- rozhodnutelné
  - libovolný regulární, bezkontextový, kontextový jazyk
  - {<M>#<n> | <M> je kód Turingova stroje, <n> je kód přirozeného čísla, kde stroj

### M má právě n stavů }

  - SAT: {<φ> | <φ> je kód výrokové formule φ, která je splnitelná}
  - {<G>#<n> | <G> je kód grafu, <n> je kód přirozeného čísla a G obsahuje kliku o velikosti n}
  - {<A1>#<A2> | <A1>, <A2> jsou kódy konečných automatů, kde L(A1) = L(A2)}
- pouze částečně rozhodnutelné
  - HP: {<M>#<w> | <M> je kód Turingova stroje, <w> je kód řetězce a M zastaví na vstupu w}
  - {<L> | <L> je kód lambda výrazu, který lze pomocí konečné posloupnosti β-redukcí transformovat
    do normální formy}
  - PCP: {<S> | <S> je kód Postova systému, který má řešení}
  - MP: {<M>#<w> | <M> je kód Turingova stroje, <w> je kód řetězce, kde w ∈

### L(M)}

  - {<A> | <A> je kód zásobníkového automatu, který nepřijímá univerzální jazyk}
  - {<P>#<n> | <P> je kód zdrojového kódu v jazyce C a <n> je kód takového přirozeného čísla, že pro
    nějaký vstup zdrojového kódu P je dosažitelný řádek n kódu P}
- ani částečně rozhodnutelné
  - co-HP: {<M>#<w> | <M> je kód Turingova stroje, <w> je kód řetězce a M cyklí na vstupu w}
  - co-PCP: {<S> | <S> je kód Postova systému, který nemá řešení}

  - co-MP: {<M>#<w> | <M> je kód Turingova stroje, <w> je kód řetězce, kde w ∉

### L(M)}

  - {<G1>#<G2> | <G1>, <G2> jsou kódy bezkontextových gramatik, které generují stejný jazyk}
  - {<M> | <M> je kód Turingova stroje, který přijímá právě kódy všech Turingových strojů, které
    přijímají vlastní kód}
  - {<M> | <M> je kód Turingova stroje, který je úplným Turingovým strojem}

### Problém zastavení

Ať {0, 1} je kódová abeceda. Mějme nějaké kódování Turingových strojů a řetězců libovolné abecedy
nad touto kódovou abecedou. Definujeme jazyk problému zastavení HP a jazyk problému nezastavení
co-HP následovně: HP = {<M>#<w> | <M> je kód Turingova stroje M, <w> je kód řetězce w a M zastaví na
w} co-HP = {<M>#<w> | <M> je kód Turingova stroje M, <w> je kód řetězce w a M cyklí na w}

Jazyky HP a co-HP nejsou doplňky z jazykového pohledu, neboť existují i řetězce nad abecedou {0, 1,
#}, které nemají ani syntaktický potenciál patřit do HP nebo co-HP, tedy mají úplně jiný tvar než
<M>#<w>, kde <M> je kód Turingova stroje a <w> je kód řetězce, takzvané nevalidní instance HP.
Množinu {0, 1, #}* tedy můžeme rozložit na třídy:
- HP
- co-HP
- nevalidní instance HP

Jazyk problému zastavení HP je rekurzivně vyčíslitelný. Existuje tedy Turingův stroj, který přijímá
HP. Takový stroj M pracuje následovně:
- Stroj M ověří, zda je jeho vstup w nevalidní instancí HP (není ve tvaru <M’>#<w’>). Pokud tomu tak
  je, odmítne, jinak pokračuje
- Stroj M spustí simulaci stroje M’ na řetězci w’
- Pokud tato simulace skončí, M akceptuje

Stroj M tedy akceptuje všechny řetězce typu <M’>#<w’>, kde stroj M’ zastaví na řetězci w’, neboť
jenom pro ně platí, že simulace spuštěná v druhém bodě skončí a bude možné přejít k dalšímu bodu. Na
všech ostatních řetězcích stroj cyklí, nebo je odmítá. HP je tedy rekurzivně vyčíslitelný.

Neexistuje však Turingův stroj, který rozhoduje HP. HP je tedy pouze částečně rozhodnutelný. Jazyk
problému zastavení HP není rekurzivní. Viz následující sekci o diagonalizaci.

Obecně platí, že komplement pouze částečně rozhodnutelného problému (nejedná se o jazykový
komplement, viz výše), není ani částečně rozhodnutelný. Tedy co-HP není ani rekurzivně vyčíslitelný,
není tedy ani částečně rozhodnutelný. Což dává smysl, protože kdyby byl, musel by existovat obecný
TS, který by pracoval následovně:
- Stroj M ověří, zda je jeho vstup w nevalidní instancí co-HP (není ve tvaru <M’>#<w’>, stejné jako
  pro HP). Pokud tomu tak je, odmítne, jinak pokračuje
- Stroj M spustí simulaci stroje M’ na řetězci w’
- Pokud tato simulace cyklí, M akceptuje. Takový TS však nemůže existovat, protože není možné
  identifikovat, že simulace cyklí, aby následně stroj zastavil a akceptoval.

### Diagonalizace

Diagonalizace (metoda diagonálního argumentu) je důkazní technika využívající důkaz sporem, kterou
Georg Cantor ukázal nespočetnost množiny reálných čísel. Zde ji využijeme k důkazu nespočetnosti
množiny všech jazyků nad abecedou Σ a k důkazu nerekurzivity problému zastavení. Pomocí
diagonalizace lze však dokazovat mnohá další tvrzení.

### Důkaz nespočetnosti množiny všech jazyků nad abecedou Σ

Ať Σ je abeceda. Ukážeme, že množina všech jazyků 2Σ* nad touto abecedou je nespočetná. Jde o důkaz
sporem, tedy budeme předpokládat, že množina 2Σ* je spočetná a korektní posloupností logických
odvození dojdeme ke sporu, z nějž vyplyne, že tento předpoklad musí být nepravdivý.
- Pro spor předpokládejme, že množina 2Σ* je spočetná.
- Potom z definice spočetnosti plyne, že existuje vzájemně jednoznačné zobrazení f : ℕ ↔2Σ*, tzn.
  existuje bijektivní funkce, která každému přirozenému číslu přiřazuje nějaký jazyk nad abecedou Σ
  tak, že každý jazyk má přiřazené nějaké přirozené číslo.
- Veškeré jazyky nad abecedou Σ je tedy možné pomocí funkce f seřadit do nekonečné posloupnosti
  f(0), f(1), f(2), f(3), …
- Veškeré řetězce nad abecedou Σ je možné seřadit lexikograficky do posloupnosti w0, w1, w2, w3, …,
  neboť množina Σ* je také spočetná
- Nyní tedy můžeme zkonstruovat nekonečnou matici, kde
  - m. řádek je popsán jazykem f(m) = Lm
  - n. sloupec je popsán řetězcem wn
  - každá buňka matice am,n může nabývat hodnoty 0, nebo 1:

    - am,n = 1 ⇔ wn ∈ f(m) = Lm, tedy řetězec popisující daný sloupec patří do jazyka, který
      popisuje daný řádek
    - am,n = 0 ⇔ wn ∉ f(m) = Lm, tedy řetězec popisující daný sloupec nepatří do jazyka, který
      popisuje daný řádek

- Jelikož jsme řádky uspořádali pomocí zobrazení f, je každý jazyk nad abecedou Σ zastoupen v
  uvedené matici, tzn. neměl by existovat žádný jazyk ze třídy 2Σ*, který v matici není obsažen
- Zkonstruujme nyní jazyk C = {wx ∈ Σ* | axx = 0}, tedy jazyk obsahující právě takové řetězce wx,
  které nepatří do jazyka f(x) = Lx. Jinak řečeno, jde o řetězce popisující takové sloupce v uvedené
  matici, že na diagonální pozici matice je v daném sloupci 0
- Ohodnocení jazyka C v námi uvažované matici by muselo odpovídat komplementované hlavní diagonále
  matice (0 je nahrazeno za 1, 1 je nahrazeno za 0)

- Takové ohodnocení by se od každého řádku v matici muselo lišit minimálně na pozici na diagonále,
  která je v tomto ohodnocení komplementovaná. To znamená, že jazyk C se liší od každého jazyka
  uvedeného v matici.
- Jazyk C tedy není v matici zastoupen, což je spor, neboť jsme řekli, že v matici jsou uvedeny
  všechny jazyky nad abecedou Σ
- Spor vychází z předpokladu, že existuje vzájemně jednoznačné zobrazení f : ℕ ↔ 2Σ*, tedy z
  předpokladu, že množina 2Σ* je spočetná
- Množina 2Σ* je tedy nespočetná.

Pro lepší ilustraci si můžeme představit, že matici máme již nějak ohodnocenou konkrétními hodnotami
(jde pouze pro neformální ukázku, hodnoty 0, 1 jsou zde rozházeny bez jakékoliv logiky). Diagonála
je označena fialově, komplementovaná diagonála červeně. Všimněme si, že pokud přiložíme řádek C ke
všem ostatním řádkům matice, vždy se liší minimálně na diagonále.

### Důkaz nerekurzivity problému zastavení pomocí diagonalizace

Ukážeme, že problém zastavení HP není rekurzivní. Jde o důkaz sporem, tedy budeme předpokládat, že
HP je rekurzivní a korektní posloupností logických odvození dojdeme ke sporu, z nějž vyplyne, že
tento předpoklad musí být nepravdivý.
- Pro spor předpokládejme, že jazyk problému zastavení HP je rekurzivní.
- Potom z definice rekurzivity plyne, že existuje úplný Turingův stroj M, který rozhoduje problém
  zastavení. Turingův stroj M tedy pro každý řetězec na vstupu zastaví, přičemž akceptuje právě
  tehdy, pokud vstup patří do HP.
- Symbolem Mx, kde x ∈ {0, 1}*, označme Turingův stroj
  - s kódem x, pokud je x validní kód Turingova stroje
  - s kódem c, kde c je nějaká konstanta odpovídající kódu nějakého triviálního Turingova stroje,
    která bude přiřazena každému stroji Mx, kde x není validní kód

### Turingova stroje

- Můžeme tedy uvažovat o posloupnosti Mf(0) = Mε, Mf(1) = M0, Mf(2) = M1, Mf(3) = M00, …, která
  obsahuje každý Turingův stroj neboť množina všech Turingových strojů je spočetná, jelikož
  zobrazení f : ℕ ↔{0, 1}* je vzájemně jednoznačné
- Veškeré řetězce nad abecedou Σ je možné seřadit lexikograficky do posloupnosti w0, w1, w2, w3, …,
  neboť množina Σ* je také spočetná
- Nyní tedy můžeme zkonstruovat nekonečnou matici, kde
  - m. řádek je popsán Turingovým strojem Mf(m)
  - n. sloupec je popsán řetězcem wn
  - každá buňka matice am,n může nabývat hodnoty Z (zastaví), nebo C (cyklí), přičemž:
    - am,n = Z ⇔ Mf(m) zastaví na řetězci wn, tedy stroj popisující daný řádek zastaví na řetězci
      popisujícím daný sloupec
    - am,n = C ⇔ Mf(m) cyklí na řetězci wn, tedy stroj popisující daný řádek cyklí na řetězci
      popisujícím daný sloupec

- Zkonstruujme nyní nový Turingův stroj Conf, který pracuje následovně:
  - Stroj Conf na vstupu dostane řetězec w nad abecedou {0, 1}.
  - Stroj Conf tento řetězec transformuje do tvaru <MW>#w.
  - Stroj Conf spustí simulaci stroje M na řetězci <Mw>#w. Připomeňme, že stroj M je úplný Turingův
    stroj, který dle našeho předpokladu rozhoduje problém zastavení.
  - Pokud stroj M odmítne, stroj Conf akceptuje.
  - Pokud stroj M akceptuje, stroj Conf přejde do nekonečné smyčky.
- Stroj Conf vlastně komplementuje hlavní diagonálu výše uvedené matice, neboť pokud by měl stroj Mw
  cyklit na vstupu w, stroj Conf na vstupu w naopak zastaví. Pokud by naopak měl stroj Mw na vstupu
  w zastavit, stroj Conf se na něm naopak zacyklí. Informaci o tom, zda Mw na w cyklil, nebo
  zastavil, nám dá úplný Turingův stroj M rozhodující HP. Conf skutečně komplementuje právě hlavní
  diagonálu, neboť ze svého vstupu w vždy vytvoří řetězec <Mw>#w pro stroj M.
- Ohodnocení řádku pro stroj Conf je tedy právě komplementem hlavní diagonály námi uvažované matice
  (tzn. symbol Z nahradíme symbolem C a naopak).

- Takové ohodnocení by se od každého řádku v matici muselo lišit minimálně na pozici na diagonále,
  která je v tomto ohodnocení komplementovaná. To znamená, že stroj Conf se liší od každého
  Turingova stroje uvedeného v matici.
- Turingův stroj Conf tedy není v matici zastoupen, ačkoliv jsme řekli, že v matici jsou uvedeny
  všechny Turingovy stroje.
- Spor vychází z předpokladu, že existuje úplný Turingův stroj M rozhodující HP, tedy že HP je
  rozhodnutelný.
- HP je tedy nerozhodnutelný (tedy není rekurzivní).

Pozn.: Pozor, samotný fakt, že stroj Conf není zastoupen v naší matici, tentokrát nedokazuje, že by
snad množina všech Turingových strojů byla nespočetná (jako v případě důkazu nespočetnosti množiny
všech jazyků). Množina všech Turingových strojů je spočetná. Ke sporu jsme došli díky nesprávnému
předpokladu rekurzivity HP. Pokud by byl HP rekurzivní, pak by totiž určitě muselo být možné
sestrojit Turingův stroj Conf, ale my jsme ukázali, že tento stroj nemůže existovat, neboť není
zastoupen v matici všech Turingových strojů, přičemž tentokrát víme s jistotou, že v matici jsou
zastoupeny všechny Turingovy stroje.

### Redukce

Ať f : A → B je zobrazení. Řekneme, že toto zobrazení je totální, pokud ∀a ∈ A : ∃b ∈ B : f(a) = b.
Zobrazení f je naopak striktně parciální, pokud ∃a ∈ A : f(a) není definováno.

Ať f : A → B je zobrazení. Řekneme, že toto zobrazení f je rekurzivně vyčíslitelné, pokud je možné
je realizovat pomocí nějakého Turingova stroje. Takový Turingův stroj dostane na svůj vstup řetězec
w ∈ A a na své první pásce po dokončení běhu ponechá řetězec f(w), pokud je f pro w definováno, a
akceptuje. Pokud f(w) není definováno, odmítne, nebo cyklí.

Ať L1, L2 jsou po řadě jazyky nad abecedami Σ, Ψ. Řekneme, že funkce Φ : Σ* → Ψ* je redukcí jazyka
L1 na L2, pokud Φ je totální, rekurzivně vyčíslitelná funkce, kde ∀w ∈ Σ* : w ∈ L1 ⇔ Φ(w) ∈ L2
(redukce zachovává příslušnost do jazyka).

Vlastnost zachování příslušnosti do jazyka je naznačena na obrázku níže. Funkce Φ musí být také
definovaná pro každý vstup w ∈ Σ* a musí být možné ji realizovat pomocí Turingova stroje. Jinak
řečeno, musí být možné ji realizovat pomocí úplného Turingova stroje (toto současně vyjadřuje, že je
totální a rekurzivně vyčíslitelná).

Následující obrázek zdůrazňuje, že redukce Φ nemusí být ani injektivní, ani surjektivní, tedy může
existovat obraz, na nějž se zobrazí více vzorů a může existovat obraz, na nějž se nezobrazí žádný
vzor.

Ať L1, L2 jsou jazyky. Pokud lze L1 redukovat na L2, pak píšeme L1 <= L2, tedy L1 je redukovatelný
na L2. Platí následující:
- Pokud L1 není rekurzivní a L1 <= L2, pak ani L2 není rekurzivní
- Pokud L1 není rekurzivně vyčíslitelný a L1 <= L2, pak ani L2 není rekurzivně vyčíslitelný
- Pokud je L2 rekurzivní a L1 <= L2, pak i L1 je rekurzivní
- Pokud je L2 rekurzivně vyčíslitelný a L1 <= L2, pak i L1 je rekurzivně vyčíslitelný

Redukci budeme využívat jako důkazní techniku pro důkaz nerozhodnutelnosti. Můžeme pomocí ní
dokázat, že jazyk není rekurzivní, případně že není rekurzivně vyčíslitelný. Lze pomocí ní rovněž
dokázat, že jazyk je rekurzivní, případně že je rekurzivně vyčíslitelný, ovšem to lze snáze dokázat
konstrukcí úplného Turingova stroje, případně konstrukcí obecného Turingova stroje.

Ukažme, že pokud není L1 rekurzivní a L1 <= L2, pak ani L2 není rekurzivní. Ať L1, L2 jsou po řadě
jazyky nad abecedami Σ, Ψ.
- Ať L1 je nerekurzivní a ať existuje redukční funkce Φ, která je redukcí L1 na L2. Tedy existuje
  úplný Turingův stroj MΦ počítající redukci Φ.
- Pro spor předpokládejme, že L2 je rekurzivní.
- Z definice rekurzivity plyne, že existuje úplný Turingův stroj M, který rozhoduje L2.
- Zkonstruujme nyní Turingův stroj T, který pracuje následovně:
  - Stroj T má na vstupu řetězec w ∈ Σ*
  - Stroj T využije redukční funkci Φ a spočte řetězec Φ(w). Tato procedura jistě skončí v konečném
    čase, neboť funkci Φ je možné počítat pomocí úplného

### Turingova stroje MΦ (to plyne z definice redukce)

  - Stroj T spustí simulaci stroje M na řetězci Φ(w). Tato procedura jistě skončí v konečném čase,
    neboť M je dle našeho předpokladu úplný Turingův stroj.
  - Pokud stroj M akceptuje, akceptuje i T. Pokud stroj M odmítne, odmítne i T.
- Z definice redukční funkce plyne, že w ∈ L1 ⇔ Φ(w) ∈ L2. Jazyk L2 jsme schopni rozhodovat a každý
  řetězec w ∈ Σ* jsme schopni pomocí redukce transformovat na řetězec Φ(w), tedy

jsme rovněž schopni pro každý řetězec w ∈ Σ* rozhodnout, zda w ∈ L1. Z toho plyne, že stroj T
rozhoduje L1.
- To je ovšem spor s faktem, že jazyk L1 je nerozhodnutelný, nemůže být možné jej rozhodovat vůbec
  nijak, a to ani oklikou přes redukční funkci a rozhodování jiného jazyka.
- Tento spor plyne z předpokladu, že existuje úplný Turingův stroj M rozhodující L2, tedy že L2 je
  rekurzivní. Stroj M nemůže existovat.
- Z toho plyne, že L2 není rekurzivní, pokud L1 je nerekurzivní a pokud L1 je redukovatelný na L2.

Chceme-li tedy dokázat, že nějaký jazyk L2 není rekurzivní (rekurzivně vyčíslitelný), musíme již
znát nějaký referenční jazyk L1, o kterém s jistotou víme, že není rekurzivní (není rekurzivně
vyčíslitelný). Následně ukážeme, že L1 <= L2, z čehož pak vyplyne, že ani L2 není rekurzivní
(rekurzivně vyčíslitelný).

### Ukázka důkazu pomocí redukce

Ukažme, že jazyk problému náležitosti (membership problem) MP = {<M>#<w> | <M> je kód Turingova
stroje, <w> je kód řetězce, kde w ∈ L(M)} není rekurzivní.

Jazyk MP není rekurzivní, což dokážeme pomocí redukce z HP, tedy ukážeme, že HP <= MP.
- Zkonstruujeme redukční funkci Φ : {0, 1, #}* → {0, 1, #}*, která realizuje redukci jazyku HP na
  jazyk MP.
- Pokud vstup redukční funkce x není validní instancí HP (nemá ani syntaktický potenciál patřit do
  HP, tzn. není ve tvaru <M>#<w>, kde <M> je kód Turingova stroje a <w> je kód řetězce), pak
  redukční funkce vrací řetězec <E>#<ε>, kde <E> je kód Turingova stroje s abecedou Σ, který v
  jednom kroku odmítne každý svůj vstup, tedy platí L(E) = ∅, a <ε> je kód řetězce ε, tedy ε ∉ L(E)
  a <E>#<ε> ∉ MP
- Pokud nebyl výpočet ukončen v předchozím kroku, pak vstup redukční funkce x má tvar <M>#<w>, kde
  <M> je kód Turingova stroje M a <w> je kód řetězce w.
- Redukční funkce v takovém případě vrátí na výstup řetězec <M’>#<ε>, kde <ε> je kód řetězce ε a M’
  je Turingův stroj s abecedou Σ = {0, 1, #}, který pracuje následovně:
  - Stroj M’ má na vstupu řetězec w’ nad abecedou {0, 1, #}
  - Stroj M’ tento svůj vstup w’ ignoruje
  - Stroj M’ spustí simulaci stroje M na řetězci w (kódy <M> a <w> má stroj M’ zakódované ve svém
    stavovém řízení)
  - Pokud tato simulace skončí, M’ akceptuje svůj vstup w’. Pokud simulace cyklí, cyklí i M’.

- Pro redukční funkci tedy platí:
  - <M>#<w> ∈ HP ⇒ L(M’) = Σ* ⇒ <M’>#<ε> ∈ MP
  - <M>#<w> ∉ HP ⇒ L(M’) = ∅ ⇒ <M’>#<ε> ∉ MP

  - <M>#<w> ∈ HP ⇔ Φ(<M>#<w>) ∈ MP
- Zobrazení Φ je tedy totální, rekurzivně vyčíslitelná funkce zachovávající příslušnost do jazyka,
  je tedy validní redukcí HP na MP
- Jelikož HP není rekurzivní, pak ani MP není rekurzivní

V rámci důkazu bylo třeba sestrojit redukční funkci tak, aby korektně obsluhovala všechny řetězce z
množiny {0, 1, #}*. Tyto řetězce mohly být
- nevalidní instance HP
  - tedy řetězce, které ani po syntaktické stránce nemohou patřit do HP
  - problém detekce nevalidní instance HP je rekurzivní, tedy nevalidní instance je možné jednoduše
    odhalit v konečném čase
  - redukční funkce tedy nejprve odhalí, zda její vstup není nevalidní instancí HP. Pokud ano, musí
    na výstup vrátit řetězec, který nepatří do MP, neboť nevalidní instance HP nepatří do HP a
    vyžadujeme zachování příslušnosti do jazyka
  - z tohoto důvodu vracíme na výstup konstantu <E>#<ε>, kde E je triviální Turingův stroj, který
    nepřijímá žádný řetězec, tedy <E>#<ε> jistě nepatří do MP, čímž jsme zachovali příslušnost
- validní instance HP
  - tedy řetězce, které jsou ve tvaru <M>#<w>, kde <M> je kód Turingova stroje a <w> je kód řetězce
  - tyto řetězce patří do jazyka HP, nebo do jazyka co-HP
  - obecně nelze rozhodnout, zda validní instance HP patří do jazyka HP, nebo do jazyka co-HP, tedy
    úplný Turingův stroj realizující redukční funkci se nic takového ani nepokouší odhalit
  - redukční funkce musí šikovným způsobem vytvořit svůj výstup tak, aby příslušnost do jazyka byla
    zachována. Redukční funkce toto musí zajistit dokonce i přes to, že sama nikdy nezjistí, zda
    její vstup patřil do HP, nebo do co-HP
  - jediné, co odlišuje řetězce z jazyka HP a z jazyka co-HP (řetězce ve tvaru <M>#<w>), je fakt, že
    v případě jazyka HP stroj M zastaví na w a v případě jazyka co-HP stroj M cyklí na w
  - výstup redukční funkce tedy musí mít v sobě zakódovaný řetězec <M>#<w>, aby mohl provádět
    simulaci M na w, jelikož to je jediný způsob, jak by mohlo být možné rozlišit řetězce z HP a z
    co-HP
  - redukční funkce tedy vrací řetězec <M’>#<ε>, přičemž chování stroje M’ se bude lišit na základě
    toho, zda řetězec <M>#<w> patřil do
    - HP
- V tomto případě simulace M na w, kterou spustí stroj M’, jistě skončí, neboť <M>#<w> ∈ HP

- Jakmile simulace skončí, M’ akceptuje, což provede pro každý svůj vstup, tedy jistě <M’>#<ε> ∈ MP,
  tudíž příslušnost do jazyka je zachována
    - co-HP
- V tomto případě simulace M na w, kterou spustí stroj M’, jistě cyklí, neboť <M>#<w> ∈ co-HP
- Simulace cyklí, tedy stroj M’ se nikdy nedostane k tomu, aby akceptoval. Cyklí pro každý možný
  vstup, tedy <M’>#<ε> ∉ MP, tedy příslušnost do jazyka je zachována
  - příslušnost do jazyka je tady zachována, ačkoliv redukční funkce nikdy nezjistí, zda její vstup
    patři do HP, nebo do co-HP

Redukce v kontextu rekurzivních jazyků. Zde představenou redukci není možné použít pro důkaz, do
které z podtříd rekurzivních jazyků daný jazyk spadá. Redukce je realizovaná úplným Turingovým
strojem, tedy redukční funkce je dostatečně silná na to, aby každý takový jazyk sama rozhodovala.

Pokud jsou tedy L1, L2 rekurzivní jazyky nad abecedou Σ (s výjimkou ∅ a Σ*), pak L1 <= L2 i L2 <=
L1.

Ať L1, L2 jsou rekurzivní jazyky nad abecedou Σ, přičemž L2 ≠ ∅ ∧ L2 ≠ Σ*. Potom ∃w+ ∈ L2, ∃w- ∉ L2,
tedy jistě najdeme nějaký řetězec, který do L2 patří a nějaký řetězec, který do L2 nepatří.

### Redukční funkce Φ, která provádí redukci L1 na L2, pracuje následovně

- Funkce Φ má na vstupu řetězec w.
- Jelikož L1 je rekurzivní, funkce Φ sama rozhodne, zda w ∈ L1
- Pokud ano, vrátí řetězec w+
- Pokud ne, vrátí řetězec w- Tato funkce je tedy totální, rekurzivně vyčíslitelná a zachovává
  příslušnost do jazyka. Redukce v kontextu rekurzivních jazyků nám nedá žádnou užitečnou informaci.

Pozn.: Existují jiné typy redukcí, například polynomiální redukce, které kladou přísnější omezení na
redukční funkci. V případě takových redukcí má smysl na sebe redukovat i rekurzivní jazyky.

Redukce v kontextu prázdného a univerzálního jazyka. Ať Σ je abeceda. Ačkoliv jazyky ∅, Σ* jsou
rekurzivní (a tedy redukční funkce je schopná je rozhodovat), na jazyk ∅ je možné redukovat pouze
jazyk ∅, zatímco na jazyk Σ* je možné redukovat pouze jazyk Σ* (nebo jiný univerzální jazyk).

V případě jazyka ∅ totiž neplatí, že ∃w+ ∈ ∅, zatímco v případě jazyka Σ* neplatí, že ∃w- ∉ Σ* (v
kontextu abecedy Σ). Nelze tedy využít dříve předvedenou argumentaci.

Pokud bychom redukovali libovolný neprázdný rekurzivní jazyk L1 na jazyk ∅, nebylo by možné najít
žádný obraz pro řetězce patřící do L1, tedy by nebylo možné zachovat příslušnost do jazyka.

Pokud bychom redukovali libovolný neprázdný rekurzivní jazyk L1 na jazyk Ψ*, nebylo by možné najít
žádný obraz pro řetězce nepatřící do L1, tedy by nebylo možné zachovat příslušnost do jazyka.

Prázdný jazyk lze ovšem redukovat na prázdný jazyk, zatímco univerzální jazyk lze redukovat na
univerzální jazyk.

### Postův korespondenční problém

Ať Σ je abeceda. Konečný, neprázdný, uspořádaný seznam dvojic neprázdných řetězců nad abecedou Σ S =
⟨(α1, β1), (α2, β2), (α3, β3), …, (αk, βk)⟩, kde k >= 1 a ∀i ∈ {1, …, k}: αi, βi ∈ Σ+, nazveme
Postovým systémem.

Ať S je Postův systém obsahující k dvojic. Neprázdnou n-tici kladných přirozených čísel nižších nebo
rovných hodnotě k ve tvaru (a1, a2, …, an) ∈ ℕkn, kde n ∈ ℕ+, nazveme řešením Postova systému, pokud

αa1αa2αa3…αan = βa1βa2βa3…βan.

### Příkladem by mohl být Postův systém

S = ⟨(aa, ab), (bab, ab), (ba, baa), (aa, a)⟩, který má řešení (3, 1, 2, 3, 4), neboť α3α1α2α3α4 =
ba · aa · bab · ba · aa = baaababbaaa β3β1β2β3β4 = baa · ab · ab · baa · a = baaababbaaa

Jazyk PCP = {<S> | <S> je kód Postova systému, který má řešení}, nazveme jazykem Postova
korespondenčního problému.

Jazyk PCP je nerozhodnutelný, ale je částečně rozhodnutelný. Turingův stroj, který PCP přijímá,
pracuje následovně:
- Stroj nejprve zkontroluje, zda má na vstupu korektní instanci Postova systému. Pokud ne, odmítne,
  jinak pokračuje
- Následně generuje veškeré neprázdné posloupnosti přirozených čísel od 1 do k, kde k je počet
  dvojic Postova systému. Posloupnosti generuje v lexikografickém pořadí, vzestupně dle délky
- Pro každou posloupnost zkontroluje, zda odpovídá řešení Postova systému. Pokud ano, akceptuje,
  jinak pokračuje vygenerováním další posloupnosti
- Pokud řešení existuje, bude dříve nebo později nalezeno. Pokud neexistuje, stroj cyklí.

PCP je tedy rekurzivně vyčíslitelný. Nerekurzivitu lze dokázat redukcí z HP.

Postův korespondenční problém (a jeho doplněk) lze využít pro důkaz nerozhodnutelnosti podobně jako
HP. Pomocí PCP lze pohodlněji dokazovat nerozhodnutelnost problémů týkajících se gramatik, jako je
prázdnost/neprázdnost průniku kontextových gramatik, ekvivalence/neekvivalence bezkontextových
gramatik apod.

Pokud v textu najdete chybu, nebudete něčemu rozumět nebo budete mít dojem, že by bylo vhodné něco
doplnit, kontaktujte na discordu uživatele kocotom.
