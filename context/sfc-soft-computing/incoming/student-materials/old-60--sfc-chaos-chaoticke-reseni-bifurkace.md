# Old SZZ 60: SFC - Chaos (chaotické řešení, bifurkace).

## Import Metadata

- Source: `SZZ – NISY.html`
- Source type: old student-made Google Docs export, not official current topic wording
- Old section: 60
- Old course label: SFC
- Mapping status: extra-old-topic
- Primary/current agent context: szz-sfc-soft-computing
- Current topic IDs: none
- Related topic IDs: none
- Mapping note: Old chaos question is not a current standalone SZZ topic; keep as SFC background only.

## Current Topic Mapping

- None; old topic is background/unmatched for the current 62-topic list.

## Related Current Topics

- None.

## Imported Student Notes

V běžném slova smyslu - zmatek, nepořádek, nepravidelnost.

Vědecký smysl - neregulární (chaotické) chování, řízené deterministickými pravidly. Příznaky chaosu:

- determinismus (pravidla chování jsou deterministická)

- nelineárnost (pravidla chování nejsou lineární)

- nepravidelnost

- citlivost na počáteční podmínky

- nepředvídatelnost (neumíme provést dlouhodobou předpověď)

![Image from original document](images/old-60-image-001.png)

Příklady:

- Pohyb kyvadla hodin

- Mikroskopický pohyb částic kapaliny, jejíž makroskopický pohyb (tok) je regulární/pravidelný

- Generování čísel pseudonáhodným generátorem

- Tah čísel ve sportce

Dynamické systémy

- Diskrétní - popsány diferenčními rovnicemi, v nichž nezávislou proměnnou je čas

- Spojité - popsány diferenciálními rovnicemi, v nichž nezávislou proměnnou je opět čas - např. obyčejná diferenciální rovnice (ODR) prvního řádu - tvar x’ = f(x,t)

Převod rovnic vyšších řádů na rovnici prvního řádu se provádí metodou snižování řádu derivací.

Autonomní spojitý dynamický systém = x’ = f(x)

Autonomní diskrétní dynamický systém = xt+1 = f(xt)

Neautonomní spojitý dynamický systém - x’ = f(x,t)

Neautonomní diskrétní dynamický systém - xt+1 = f(xt,t)

Stavové a fázové prostory

Proměnné diferenčních / diferenciálních rovnic se nazývají stavové proměnné. Prostor, jehož souřadnice jsou stavové proměnné je stavový prostor.

Prostor spojitého systému, kde souřad. tvoří stavové proměnné a jejich derivace je fázový prostor .Dráha popisující stavy v čase = trajektorie. Bod trajektorie = stavový / fázový bod. Proud představuje skupinu trajektorií generovanou všemi možnými počátečními podmínkami.

![Image from original document](images/old-60-image-002.png)

Rovnovážné řešení

Pevný bod = konstantní hodnota řešení v určitém stavu, pro pevný bod xq musí platit:

- diskrétní dyn. systém xq = xt+1 = f(xt) = f(xq)

- spojitý dyn. systém - xq’ = f(xq) = 0

Pevný bod je buďto stabilní (atraktor, z každého blízkého stavu se hodnota řešení dostane do tohoto bodu), nebo nestabilní (repeler, z blízkých řešení se hodnota od pevného bodu vzdaluje)

Určení stability: z libovolného bodu jedu horizontální přímkou smerem k ose x=y. Při kontaktu s osou měním směr o 90 stupňů směrem k průběhu funkce. Při kontaktu s průběhem opět měním směr na horizontální. Opakuji, dokud nenarazím na stabilní pevný bod nebo dokud neodjedu někam do pryč.

Příklad stabilního i nestabilního pevného bodu spojitého systému:

![Image from original document](images/old-60-image-003.png)

![Image from original document](images/old-60-image-004.png)

Typy atraktorů

- pevný bod (tlumené kyvadlo)

- periodické řešení (Van der Polova rovnice)

- kvazi-periodické řešení (jako periodické, ale trajektorie se nikdy neopakuje) (prstenec)

- chaotické řešení (pohybuje se v omezeném prostoru) (Lorenzovy rovnice)

Bifurkace (rozdvojení) = náhlá změna rovnovážného řešení způsobená změnou některého z parametrů rovnice popisující daný dynamický systém. Pevný bod buď přejde na periodické řešení mezi dvěma body, nebo nějaké periodické řešení přejde na jiné periodické řešení s dvojnásobným počtem bodů. Hodnota parametru, při níž ke změně dochází se nazývá bifurkační bod.

Příklad: logistická rovnice – jednoduchý popis růstu populace s rozmnožováním a limitujícími faktory. Symbol xi značí normalizovanou populaci (0 <= xi <= 1), parametr r = rychlost růstu populace: xt+1= r * xt * (1 - xt) Člen (1 - xt) značí inhibitor populace (např. nedostatek potravy).

![Image from original document](images/old-60-image-005.png)

Iterování této rovnice vede k ustálení populace na nějakém čísle. Pro r 0-1 populace vymře. Pro r 1-3 se populace stabilizuje na určitém čísle. V bodě r=3 však nastává první bifurkace a řešení začne pro každou vyšší hodnotu r oscilovat. Populace se tedy nikdy nestabilizuje a osciluje. V bodě r=3.449 začne kmitat mezi čtyřmi, následně, šestnácti, třiceti dvěma, atd. Od bodu r=3.57 je řešení aperiodické a chaotické. Od bodu r=4 je řešení nestabilní. V chaotických oblastí se nečekaně objevují krátké úseky s periodickými řešeními. Matematik Feigenbaum identifikoval konstantu 4.669 určující poměr v jakém stále rychleji nastávají nové bifurkační body.

Tuto rovnici lze rozšířit na komplexní čísla, tedy zt+1= zt2+ c, kde z = x + i*y, c = a + i*b. Pro libovolné komplexní číslo c se množina všech bodů z, pro které posloupnost z0, z1, z2, ... nediverguje (neoddaluje), nazývá Juliova množina. Hranice této množiny tvoří fraktál. Při grafické reprezentaci těchto množin se používá technika, kdy se počátečnímu bodu z0 přiřadí barva podle počtu iterací, po kterých je |zi| > 2 (pak je již jisté, že posloupnost diverguje)

Mandelbrotova množina je jedním z nejčastějších fraktálů. Je definována jako množina komplexních čísel c, pro která je posloupnost z0= 0, z1, z2, … omezená, tj. existuje takové reálné číslo m, že pro všechna n platí: |zn| ≤ m. Posloupnost jde do nekonečna pro všechna |c| > 2, a také je jasné, že pokud kterýkoli člen posloupnosti překročí tuto hodnotu, pak příslušné číslo c není prvkem Mandelbrotovy množiny. (Pozn. složitost Mandelbrotovy množiny roste se zvětšováním měřítka zobrazení.)

Aplikace založené na teorii chaosu:

- Řízení a stabilizace (s cílem využití malých změn energií k dosažení požadovaných cílových stavů: NASA satellite control).

- Predikce (počasí, epileptických záchvatů, finančních trhů)

- Analýza (sledování kritických parametrů s cílem předcházení krizovým stavům) - Syntéza (kryptografie, léčba epilepsie)

- Modelování biologických systémů (růst populace, šíření epidemií, šíření lesních požárů apod.)

- Grafické aplikace (Fractal Design Painter, filmové efekty - realistické mraky, skály, stíny)
