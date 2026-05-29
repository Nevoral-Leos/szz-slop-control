# Topic 05 Study Guide

- Otázka: Paralelní zpracování v OpenMP: smyčky, sekce, tasky a synchronizační prostředky
- Primary agent: SZZ AVS Architecture
- Primary courses: AVS
- Support courses: PRL
- Generated from: studentské materiály + lokální mapy zdrojů v `context/`

## Zdrojové Odkazy

- Aktivní studentský soubor: [old-37--avs-paralelni-zpracovani-v-openmp-smycky-sekce-tasky-a-synchronizacni-prostredky.md](/#/topic/5?file=context%2Favs-hpc-architecture%2Fincoming%2Fstudent-materials%2Fold-37--avs-paralelni-zpracovani-v-openmp-smycky-sekce-tasky-a-synchronizacni-prostredky.md)
- Původní studentský zdroj: [context/shared/incoming/student-sources/avs_sui_upa_flp_msp_prl_tin-1.pdf](/#/topic/5?file=context%2Fshared%2Fincoming%2Fstudent-sources%2Favs_sui_upa_flp_msp_prl_tin-1.pdf)
- Globální výběr studentských zdrojů: [student-source-selection.md](/#/topic/5?file=context%2Fshared%2Fincoming%2Fstudent-source-selection.md)
- Manifest studentských materiálů: [student-materials manifest](/#/topic/5?file=context%2Fshared%2Fincoming%2Fstudent-materials%2Fmanifest.md)

## Doplnění Z Lokálních Materiálů

- exact: Old OpenMP loops/sections/tasks/synchronization question maps to current topic 5.

### Lokální README Mapy

- Source map: [context/avs-hpc-architecture/incoming/slides/README.md](/#/topic/5?file=context%2Favs-hpc-architecture%2Fincoming%2Fslides%2FREADME.md)

## Topic 5: OpenMP Parallel Processing

- [AVS_07.pdf](/#/topic/5?file=context%2Favs-hpc-architecture%2Fincoming%2Fslides%2FAVS_07.pdf): OpenMP introduction and parallel loops.
- [AVS_08.pdf](/#/topic/5?file=context%2Favs-hpc-architecture%2Fincoming%2Fslides%2FAVS_08.pdf): OpenMP sections and tasks.
- [AVS_09.pdf](/#/topic/5?file=context%2Favs-hpc-architecture%2Fincoming%2Fslides%2FAVS_09.pdf): OpenMP synchronization.


## Studentská Kostra

### Studentská kostra: old-37

### 6. Savitchův teorém: pro

Uvažme nedeterministický TS rozhodující v prostoru . Existuje závislé jen na a takové, že pro
libovolný vstup Turingův stroj projde nanejvýš konfigurací o délce maximálně . To implikuje, že
provede pro nanejvýš kroků.

### Pomocí deterministického Turingova stroje můžeme snadno implementovat proceduru

, která otestuje, zda je možné v dojít z konfigurace do v maximálně krocích. Procedura vypadá
následovně:

Pokud je , pak se musí jednat o ten samý uzel, nebo o dvojici sousedních uzlů. Pro testujeme, zda
existuje uzel, do kterého se dostaneme z v maximálně krocích a z kterého se rovněž dostaneme do v
maximálně krocích. Při rekurzivním volání procedury path vzniká strom o výšce i simulující
posloupností svých listů posloupnost výpočetních kroků. Nyní k deterministické simulaci postačí
projít všechny akceptující konfigurace takové, že , a ověřit, zda , kde je počáteční konfigurace.
Každé vyvolání path zabere prostor , hloubka rekurze je a tedy celkově deterministicky simulujeme v
prostoru . Důsledkem Savitchova teorému jsou již dříve uvedené rovnosti: PSPACE = NPSPACE a
k-EXPSPACE = k-NEXPSPACE.

Pokud v textu najdete chybu, nebudete něčemu rozumět nebo budete mít dojem, že by bylo vhodné něco
doplnit, kontaktujte na discordu uživatele barborasmahlikova.
