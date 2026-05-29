# Topic 56 Study Guide

- Otázka: Genetický algoritmus a genetické programování
- Primary agent: SZZ SFC Soft Computing
- Primary courses: SFC
- Support courses: EVO, MSP
- Generated from: studentské materiály + lokální mapy zdrojů v `context/`

## Zdrojové Odkazy

- Aktivní studentský soubor: [old-56--sfc-geneticky-algoritmus-princip-vyber-rodicu-krizeni-mutace.md](/#/topic/56?file=context%2Fsfc-soft-computing%2Fincoming%2Fstudent-materials%2Fold-56--sfc-geneticky-algoritmus-princip-vyber-rodicu-krizeni-mutace.md)
- Původní studentský zdroj: [SZZ – NISY.html](/#/topic/56?file=SZZ%20%E2%80%93%20NISY.html)
- Globální výběr studentských zdrojů: [student-source-selection.md](/#/topic/56?file=context%2Fshared%2Fincoming%2Fstudent-source-selection.md)
- Manifest studentských materiálů: [student-materials manifest](/#/topic/56?file=context%2Fshared%2Fincoming%2Fstudent-materials%2Fmanifest.md)

## Doplnění Z Lokálních Materiálů

- exact: Old genetic algorithm question maps to current topic 56; current wording also includes GP.

### Lokální README Mapy

- Source map: [context/sfc-soft-computing/incoming/slides/README.md](/#/topic/56?file=context%2Fsfc-soft-computing%2Fincoming%2Fslides%2FREADME.md)
- Source map: [context/evo-evolutionary-computation/incoming/slides/README.md](/#/topic/56?file=context%2Fevo-evolutionary-computation%2Fincoming%2Fslides%2FREADME.md)

## Topic 56: Genetic Algorithm and Genetic Programming

- [SFC-6.pdf](/#/topic/56?file=context%2Fsfc-soft-computing%2Fincoming%2Fslides%2FSFC-6.pdf): genetic algorithms.
- [SFC-7.pdf](/#/topic/56?file=context%2Fsfc-soft-computing%2Fincoming%2Fslides%2FSFC-7.pdf): hypothesis representation / rule-classification examples; useful for representation and search framing.
- Use EVO support decks for deeper GA/GP mechanics, but keep SFC as primary owner.

## Support for SFC Topic 56: Genetic Algorithm and Genetic Programming

- [03-UvodEA_EP_ES.pdf](/#/topic/56?file=context%2Fevo-evolutionary-computation%2Fincoming%2Fslides%2F03-UvodEA_EP_ES.pdf): evolutionary algorithms, evolutionary programming, evolutionary strategies.
- [04-GenetickeAlg.pdf](/#/topic/56?file=context%2Fevo-evolutionary-computation%2Fincoming%2Fslides%2F04-GenetickeAlg.pdf): genetic algorithms.
- [05-GenetickeProg.pdf](/#/topic/56?file=context%2Fevo-evolutionary-computation%2Fincoming%2Fslides%2F05-GenetickeProg.pdf): genetic programming.
- [10-Development.pdf](/#/topic/56?file=context%2Fevo-evolutionary-computation%2Fincoming%2Fslides%2F10-Development.pdf): development in evolutionary algorithms and grammatical evolution.


## Studentská Kostra

### Studentská kostra: old-56

![Image from original document](/api/files?path=context%2Fsfc-soft-computing%2Fincoming%2Fstudent-materials%2Fimages%2Fold-56-image-001.png)

Základní pojmy GA

1. Řešení a jeho reprezentace:

jedinec/chromozom

2. Populace

3. Hodnocení jedinců, kvalita populace,

ukončení výpočtu

4. Reprodukce:

a. Výběr rodičů

b. Rekombinace

c. Mutace

d. Tvorba nové populace

Řešení a jeho reprezentace

Řešením v teorii GA je libovolná hodnota

představovaná každým jedincem v populaci.

Má-li se například hledat maximum funkce:

y= 2 – (x – 5)2

pak řešením tohoto optimalizačního

problému je z pohledu GA libovolná hodnota proměnné x. Například x = 1 je jedno možné

řešení,

x = 3.5 je jiné řešení, ale pouze x = 5 je řešením, pro které je hodnota proměnné y maximální (a právě to je řešením zadaného problému).

Reprezentací řešení jsou řetězce znaků. Délka řetězce závisí na konkrétním problému. Řetěz nesoucí informaci o řešení se nazývá chromozom. Populace je tvořena předem daným počtem jedinců/chromozomů. Počet jedinců v populaci (velikost populace) je závislý na řešeném problému, typicky obsahuje stovky až tisíce jedinců. Jedinci počáteční populace se obvykle generují náhodně, může se však samozřejmě využít libovolná heuristika, která umožní generování jedinců/řešení blízkých optimálnímu řešení.

Hodnocení jedince/chromozomu spočívá v porovnání, jak se řešení představované tímto jedincem liší od správného/optimálního řešení daného problému (fitness of solution). Funkce, jejíž hodnota udává kvalitu řešení se nazývá fitness funkce. Hodnota fitness funkce se musí zvyšovat s kvalitou řešení, tj. musí být tím vyšší, čím je hodnocené řešení bližší správnému řešení. Fitness funkce mohou mít výrazný vliv jak na kvalitu řešení, tak i na délku výpočtu.

Kvalita populace je dána ohodnocením populace – průměrnou hodnotou z hodnot fitness funkcí všech jedinců populace, nebo-li hodnotou fitness funkce průměrného jedince populace.

Ukončení výpočtu: Pokud některý jedinec představuje správné/optimální řešení, výpočet samozřejmě okamžitě končí. Výpočet rovněž končí v případě, když se kvalita populace delší dobu nezvyšuje, nebo když bylo dosaženo předem stanoveného maximálního počtu iterací (vytváření nových populací) – pak řešení problému představuje nejlépe hodnocený jedinec/chromozom.

Reprodukce (vlastní genetický algoritmus)

Výběr rodičů (Selection) - První krok spočívá v přepočítání hodnot fitness funkce na pravděpodobnosti výběru jedinců jako rodičů:

- Podle proporcí fitness (proportional assignment), podle hodnoty fitness se proporčně určí pravděpodobnost, např: 3 jedinci s fit 1, 4, 5 ➝ pravděpodobnosti 0.1, 0.4, 0.5 (součet 1)

- Podle pořadí (rank-based assignment), selektivní tlak SP určuje počet vybraných, podle pořadí se přiřadí pravděpodobnosti, např: SP = 2, 3 jedinci s fitness 1, 4, 5 ➝ pravděpodobnosti: 0, 0.33, 0.67 (součet 1)

Skutečný výběr rodičů se pak provádí v druhém kroku, a to nejčastěji pomocí některého z následujících algoritmů: rulety, stochastického univerzálního vzorkování, výběru elity, turnaje.

![Image from original document](/api/files?path=context%2Fsfc-soft-computing%2Fincoming%2Fstudent-materials%2Fimages%2Fold-56-image-002.png)

Algoritmus rulety (roulette-wheel)

Výseče kola rulety jsou úměrné přepočteným hodnotám fitness pro jednotlivé jedince, po zastavení kola je vybrán jako rodič jedinec, na jehož výseč ukazuje jazýček rulety – kolo rulety se musí roztočit tolikrát, kolik rodičů musí být vybráno.

Algoritmus stochastického univerzálního vzorkování

![Image from original document](/api/files?path=context%2Fsfc-soft-computing%2Fincoming%2Fstudent-materials%2Fimages%2Fold-56-image-003.png)

Jako ruleta, ale s více “jazýčky” kola.Výseče kola jsou opět úměrné přepočteným hodnotám fitness pro jednotlivé jedince, po zastavení kola jsou vybráni jako rodiče jedinci, na jejichž výseče ukazují rovnoměrně rozložené jazýčky, kterých musí být tolik, kolik rodičů má být vybráno – kolo se roztočí pouze jednou!

Algoritmus výběru elity

Princip algoritmu spočívá v seřazení jedinců podle hodnot jejich fitness funkce – za rodiče se pak vybere pouze jistý počet nejlépe ohodnocených jedinců (obvykle 10 % až 50 %).

Algoritmus turnaje

Z populace je náhodně vybrán jistý (předem daný, např. dvojice) počet jedinců a nejlépe ohodnocený jedinec z této skupiny se vybere jako rodič. Tento proces se opakuje, dokud není vybrán potřebný počet rodičů.

Rekombinace (křížení/crossover)

Produkuje nové jedince z informací obsažených v genech rodičů. Křížení spočívá ve vzájemné výměně částí chromozomů – místa, od kterých změny začínají, se nazývají místy křížení (crossing sites) a bývají vybrána náhodně. Konkrétní metody závisí na použité reprezentaci jedinců, často se používají například následující přístupy:

- Jednobodové křížení, Vícebodové křížení, Uniformní křížení, Aritmetické křížení, Heuristické křížení

- Křížení v permutačních problémech: Indexové tabulky, PMX (Partially Matched Crossover)

Jednobodové křížení - Stanoví se náhodně místo křížení – pro n genů v chromozomu může toto místo nabývat hodnot 1...n – 1:

![Image from original document](/api/files?path=context%2Fsfc-soft-computing%2Fincoming%2Fstudent-materials%2Fimages%2Fold-56-image-004.png)

Vícebodové křížení - Stanoví se náhodně m různých míst křížení – pro n genů v chromozomu mohou tato místo nabývat hodnot 1... n – 1:

![Image from original document](/api/files?path=context%2Fsfc-soft-computing%2Fincoming%2Fstudent-materials%2Fimages%2Fold-56-image-005.png)

Uniformní křížení - Každý binární gen se přenese s pravděpodobností 0.5 od prvního rodiče a se stejnou pravděpodobností od druhého rodiče:

![Image from original document](/api/files?path=context%2Fsfc-soft-computing%2Fincoming%2Fstudent-materials%2Fimages%2Fold-56-image-006.png)

Aritmetické křížení (pro geny s reálnými (z R) hodnotami) - Vybírá hodnoty jednotlivých genů z obou rodičů – náhodně s uniformním pravděpodobnostním rozložením. Např: gen rodice1: a, gen rodice 2: b, gen v potomku: 0.4a + 0.6b (hodnota 0.4 byla náhodně generována, 0.6 je doplnění 1.0)

Heuristické křížení (pro geny s reálnými hodnotami) - Vybírá hodnoty jednotlivých genů z obou rodičů podle náhodně zvoleného koeficientu r ∈ <0, 1>:

O1 = Pbetter + r *(Pbetter – Pworse), O2 = Pbetter, kde O je potomek, P je rodič (lepší, horší - dle fitness) Příklad (tři geny v chromozomu, r = 0.2, f1 > f2): O1: a + 0.2*(a – d), O2: a

Křížení v permutačních optimalizačních problémech - části nejsou stejně dlouhé nebo se také používá, když předešlé křížení nefungují. Použije se indexová tabulka.

Mutace

Je uměle zavedena, aby nedocházelo k degeneraci výsledků (např. křížením příliš podobných jedinců). Mutace spočívá v inverze náhodného bitu (u reálných hodnot se obvykle k hodnotě genu přičte malá náhodná reálná hodnota, max 10%) chromozomu (s malou pravděpodobností).

Tvorba nové populace

- Generační model: všichni jedinci původní populace jsou v nové populaci nahrazeni potomky.

- Inkrementační (Steady state) model: v nové populaci je nahrazen potomkem jediný jedinec původní populace.

- Modely s překrytím generací: v nové populaci je nahrazena potomky část jedinců původní populace – je zřejmé, že předchozí dva typy modelů jsou extrémními případy tohoto modelu.

Zařazení potomků do nové populace (Reinsertion)

- Počet potomků je stejný jako počet rodičů a plně je nahradí (pure reinsertion).

- Počet potomků je menší než počet rodičů a nahradí s rovnoměrným rozložením pravděpodobnosti náhodně vybrané rodiče, (uniform reinsertion).

- Počet potomků je menší než počet rodičů a nahradí nejhůře ohodnocené rodiče (elitist reinsertion).

- Počet potomků je větší než počet rodičů a do nové populace se zařadí pouze rodiče a potomci s nejlepším ohodnocením (fitness-based reinsertion).

Problémy GA

Crowding (nakupení): pokud se najde jedinec s výrazně vyšší fitness oproti jiným, tak sa celá populace začne koncentrovat okolo tohoto individua, čímž se snižuje populační diverzita. Řešením je změna výběrové funkce při reprodukci (rank selection, turnajový výběr), distribuce fitness mezi podobné jedince (podobní jedinci si navzájem snižují fitness), případně zabráněné tímto jedincem v rekombinaci.

"Mrtví" jedinci při křížení a mutaci mohou vznikat genotypy podle kterých nelze vytvořit fenotyp (nesmyslné zakódování). Takovíto mrtví jedinci jsou problémem. Řeší se obvykle použitím jiného kódování (aby větší část genotypů byla použitelná), změnou operátorů křížení/mutace (aby častěji vznikali živí jedinci), nebo i použitím těchto mrtvých jedinců ale s přiřazením velmi malé fitness.
