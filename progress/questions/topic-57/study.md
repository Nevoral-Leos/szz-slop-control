# Topic 57 Study Guide

- Otázka: ACO, PSO a jiné optimalizační algoritmy inspirované přírodou
- Primary agent: SZZ SFC Soft Computing
- Primary courses: SFC
- Support courses: EVO, MSP
- Generated from: studentské materiály + lokální mapy zdrojů v `context/`

## Zdrojové Odkazy

- Aktivní studentský soubor: [old-57--sfc-optimalizacni-algoritmy-inspirovane-prirodou-zakladni-principy.md](/#/topic/57?file=context%2Fsfc-soft-computing%2Fincoming%2Fstudent-materials%2Fold-57--sfc-optimalizacni-algoritmy-inspirovane-prirodou-zakladni-principy.md)
- Původní studentský zdroj: [SZZ – NISY.html](/#/topic/57?file=SZZ%20%E2%80%93%20NISY.html)
- Globální výběr studentských zdrojů: [student-source-selection.md](/#/topic/57?file=context%2Fshared%2Fincoming%2Fstudent-source-selection.md)
- Manifest studentských materiálů: [student-materials manifest](/#/topic/57?file=context%2Fshared%2Fincoming%2Fstudent-materials%2Fmanifest.md)

## Doplnění Z Lokálních Materiálů

- exact: Old nature-inspired optimization question maps to current topic 57.

### Lokální README Mapy

- Source map: [context/sfc-soft-computing/incoming/slides/README.md](/#/topic/57?file=context%2Fsfc-soft-computing%2Fincoming%2Fslides%2FREADME.md)
- Source map: [context/evo-evolutionary-computation/incoming/slides/README.md](/#/topic/57?file=context%2Fevo-evolutionary-computation%2Fincoming%2Fslides%2FREADME.md)

## Topic 57: ACO, PSO, and Nature-Inspired Optimization

- [SFC-8.pdf](/#/topic/57?file=context%2Fsfc-soft-computing%2Fincoming%2Fslides%2FSFC-8.pdf): nature-inspired optimization algorithms.
- Use EVO support decks for ACO/PSO details and examples.

## Support for SFC Topic 57: ACO, PSO, Nature-Inspired Optimization

- [01-NaturalComp.pdf](/#/topic/57?file=context%2Fevo-evolutionary-computation%2Fincoming%2Fslides%2F01-NaturalComp.pdf): natural computing overview and hill-climbing framing.
- [06-DiferencialniEvo.pdf](/#/topic/57?file=context%2Fevo-evolutionary-computation%2Fincoming%2Fslides%2F06-DiferencialniEvo.pdf): differential evolution.
- [07-MravenciAlg.pdf](/#/topic/57?file=context%2Fevo-evolutionary-computation%2Fincoming%2Fslides%2F07-MravenciAlg.pdf): ant colony algorithms.
- [08-CasticoveSys.pdf](/#/topic/57?file=context%2Fevo-evolutionary-computation%2Fincoming%2Fslides%2F08-CasticoveSys.pdf): particle systems / PSO-style material.
- [11-12-VicekriterialniOpt.pdf](/#/topic/57?file=context%2Fevo-evolutionary-computation%2Fincoming%2Fslides%2F11-12-VicekriterialniOpt.pdf): multi-objective optimization.


## Studentská Kostra

### Studentská kostra: old-57

Algoritmy ACO (Ant Colony Optimization) jsou inspirovány postupem, který používají mravenci při hledání potravy (hledáním nejkratší cesty mezi mraveništěm a zdrojem potravy):

- Mravenci nejprve náhodně prohledávají blízké okolí mraveniště.

- Každý mravenec během svého pohybu vypouští na zem chemickou látku - feromon.

- Mravenci tuto látku cítí a pravděpodobnost výběru jejich dalších cest je úměrná aktuálním koncentracím feromonů na začátcích možných dalších cest.

- Když mravenec nalezne zdroj potravy, vyhodnotí její kvalitu i kvantitu a s částí této potravy se vrací do mraveniště.

- Během zpáteční cesty je množství feromonu vypouštěného mravencem úměrné právě kvalitě a kvantitě nalezené potravy.

- Feromonové stopy tak směřují ostatní mravence k nalezenému zdroji potravy, s postupem času však vyprchávají

Hlavní rozdíly mezi chováním skutečných mravenců a umělých mravenců v modelech ACO jsou tyto:

- Skuteční mravenci se pohybují v prostředí asynchronně, pohyb umělých mravenců/agentů je synchronizován.

- Skuteční mravenci se při návratu řídí feromonovými stopami, umělí mravenci se v každém cyklu vrací po stejných cestách, po kterých se v tomto cyklu pohybovali.

- Skuteční mravenci vypouští feromon neustále, umělí mravenci značkují
cestu „feromonem“ pouze při návratu.

Algoritmus AS (Ant System) byl prvním ACO algoritmem a byl navržen pro řešení úlohy obchodního cestujícího. Princip tohoto algoritmu je následující:

- Každému mravenci se přidělí seznam, do kterého si v průběhu každého cyklu řešení ukládá místa, která již navštívil.

- V každém kroku řešení se každý mravenec rozhoduje, do kterého dosud nenavštíveného místa se přesune – pravděpodobnost výběru místa se přitom se řídí množstvím feromonu na příslušné cestě a jeho vzdáleností od aktuálního místa.

- Po skončení cyklu každý mravenec zpětně označkuje feromonem cestu, po které se pohyboval. Množství feromonu přitom závisí na kvalitě této cesty (čím je kratší, tím je lepší).

- Na lépe ohodnocených, tj. na kratších cestách, resp. na úsecích těchto cest, se množství feromonu zvyšuje a tím se také zvyšuje pravděpodobnost jejich výběru v dalších cyklech řešení.

Algoritmus PSO (Particle swarm Optimization) byl původně navržen pro simulaci pohybů ptačího hejna při hledání potravy, postupně však byl původní přístup modifikován na multidimenzionální vyhledávání (původní třírozměrný prostor byl rozšířen na obecný n-rozměrný prostor).

Algoritmus PSO má několik společných rysů s genetickými algoritmy:

- Pracuje s populacemi jedinců, nazývanými částice, které představují „řešení“ podobně jako chromozomy v GA.

- Hodnocení kvality částic je prováděno pomocí hodnotících (fitness) funkcí.

- Počáteční rozložení částic v prohledávaném prostoru jsou náhodná.

Každá částice je reprezentována polohou v n-rozměrném prostoru, vektorem rychlosti jejího pohybu a pamětí předchozích úspěchů při hledání.

![Image from original document](/api/files?path=context%2Fsfc-soft-computing%2Fincoming%2Fstudent-materials%2Fimages%2Fold-57-image-001.png)

Výpočet nové polohy závisí na původní poloze a rychlosti. Do výpočtu nové rychlosti vstupuje koeficient setrvačnosti ω a sociální a kognitivní koeficienty cp a cg (koef. r je náhodná hodnota mezi 0 a 1).

![Image from original document](/api/files?path=context%2Fsfc-soft-computing%2Fincoming%2Fstudent-materials%2Fimages%2Fold-57-image-002.png)

Toto probíhá v cyklu přičemž v každém kroku dojde k aktualizaci nejlepších hodnot jedinců i nejlepší hodnoty celého hejna (pokud byla dosažena). Toto se opakuje po stanovený počet iterací nebo dokud se nejlepší pozice hejna zlepšuje.

Simulované žíhání

Simulované žíhání obdobně postupně „ochlazuje” průběžný stav. Vnitřní energie, v jejímž minimu se stav postupně usadí reprezentuje minimalizování funkce.

V každém kroku najde algoritmus náhodný bod v „okolí” současného stavu, porovná jeho „energii” se současným stavem, a s určitou pravděpodobností závislou na tomto rozdílu a na „teplotě” se do tohoto nového stavu přesune. Tato pravděpodobnost není nutně nulová i v případě, že nový stav je „horší” než stav původní, proto tato metoda při dostatečné teplotě neuvázne v lokálním minimu.

Ostatní algoritmy:
Glow-worm swarm - vhodný pro funkce s velkým počtem výrazných lokálních extrémů. Svítivost světlušek odpovídá kvalitě ohodnocení jejich pozice. Světlušky si pak vyberou směr pohybu k některé dalších světlušek na základě pravděpodobností daných intenzitou jejich světla.
