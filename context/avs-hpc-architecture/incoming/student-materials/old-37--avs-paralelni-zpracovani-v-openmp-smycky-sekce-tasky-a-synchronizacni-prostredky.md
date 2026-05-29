# Selected Student SZZ Source: Paralelní zpracování v OpenMP: smyčky, sekce, tasky a synchronizační prostředky

- Current topic mapping: 5: Paralelní zpracování v OpenMP: smyčky, sekce, tasky a synchronizační prostředky
- Primary agent: szz-avs-hpc-architecture
- Selected source: `context/shared/incoming/student-sources/avs_sui_upa_flp_msp_prl_tin-1.pdf`, PDF section(s) 6
- Replaced source: old student HTML split file `old-37--avs-paralelni-zpracovani-v-openmp-smycky-sekce-tasky-a-synchronizacni-prostredky.md` from `SZZ – NISY.html`
- Selection result: PDF kept because it is more detailed for this mapped SZZ context (1552 words vs 1039 words in the previous split).
- Scope note: this PDF comes from a different specialization, so use it as general/student context and prefer local course materials for specialization-specific wording.

## Selected Text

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
