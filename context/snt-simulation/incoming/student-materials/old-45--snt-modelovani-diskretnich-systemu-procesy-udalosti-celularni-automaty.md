# Old SZZ 45: SNT - Modelování diskrétních systémů (procesy, události), celulární automaty.

## Import Metadata

- Source: `SZZ – NISY.html`
- Source type: old student-made Google Docs export, not official current topic wording
- Old section: 45
- Old course label: SNT
- Mapping status: partial
- Primary/current agent context: szz-snt-simulation
- Current topic IDs: 39
- Related topic IDs: none
- Mapping note: Old discrete-system modeling/cellular automata question supports current topic 39.

## Current Topic Mapping

- 39: Modelování systémů: procesy, události, rovnice, numerické metody, stavové podmínky

## Related Current Topics

- None.

## Imported Student Notes

Diskrétní systém - stav modelu se mění pouze v diskrétních okamžicích, modelový čas je spojitý (někdy i diskrétní), sledování stavu: časy událostí, doba trvání obsluhy, statistiky,... Základní formy popisu: události (popis změn stavu), procesy (posloupnosti na sebe navazujicich udalosti), aktivity

![Image from original document](images/old-45-image-001.png)

Formy popisu: devs, petriho sítě, program v program. jazyce

Důležité jsou algoritmy plánování budoucích událostí. Nejčastěji se používá přístup Next-event nebo Activity-scanning.

Next-event plánuje události pomocí kalendáře, což je datová struktura typu prioritní fronta, Každá naplánovaná budoucí událost ”next event”) má v kalendáři záznam ve tvaru
[(time ; priority ; eventi ); …]. Simulace pak probíhá tak, že v každém cyklu dojde k vyjmutí nejbližší události, nastavení modelového času na čas událost a provedením akce (důležité toto pořadí) až do dosažení předem stanoveného koncového času.

Kalendář je implementovatelný lineárním seznamem se složitostí vložení O(n), stromem O(log n) nebo speciální strukturou CalendarQueue s konstantní složitostí vložení i výběru O(1):

![Image from original document](images/old-45-image-002.png)

Pro dodržení konstantní složitosti musí být průměrná délka lin. seznamu událostí v každém bucketu 1.5. Jak ale počet událostí poroste, bude muset dojít k rozšíření bucket listu, což má složitost O(n) - k tomu ale dojde průměrně za n kroků, díky čemuž zůstává průměrná složitost O(1).

Activity-scanning události neplánuje. Celkové chování modelu je popsáno množinou podmínek a odpovídajících akcí, které se kontrolují v každém cyklu algoritmu.

![Image from original document](images/old-45-image-003.png)

![Image from original document](images/old-45-image-004.png)

Procesy - v tomto kontextu dost abstraktní pojem, jedná se o posloupnosti na sebe navazujících událostí spíš než o objekt putující simulací.

Výjimkou jsou paralelní procesy - více nezávislých procesů. Kvaziparalelní procesy - více procesů na 1 procesoru (jádře) -> musí se střídat. Proces může být například zákazník v obchodu a jeho posloupnost událostí je: vstup do obchodu, výběr položek k nákupu, zaplacení na pokladně, odchod z obchodu.

Události - jednorázové akce v určitém modelovém čase

Periodická událost - sama se znovu naplánuje. Pokud proces čeká na událost, pak je tato událost s časem provedení vložena do kalendáře v řízení simulace, proces je pozastaven a řízení je předáno simulátoru. V momentě, kdy simulátor dorazí do tohoto naplánovaného momentu, je proces odpauzován.

Celulární automaty - paralelní výpočetní model založený na lokální interakci Sestává se z topologicky uspořádaných buněk v n-rozměrném (n většinou 2 nebo 3) prostoru. V každém kroku simulace je vypočítán nový stav buněk a následně jsou všechny buňky synchronně překlopeny do nových stavů.

Varianty CA: diskrétní a deterministické, stochastické, spojité

Typicky jde o diskrétní systém:

Buňka - základní element, může nabývat jednoho z konečného počtu stavů Pole buněk - n-rozměrné, obvykle 1D, nebo 2D, konečné nebo nekonečné

Okolí - různé typy, liší se počtem a pozicí okolních buněk se kterými pracuje

![Image from original document](images/old-45-image-005.png)

Pravidla - funkce stavu buňky a jejího okolí definující nový stav buňky v čase: s(t+1) = f(s(t), Ns(t))

Různé typy pravidel:

legal - z nulového stavu nesmí vzniknout nenulový

totalistic - rozhoduje součet vstupních stavů

Okrajové podmínky - Protože celulární automat má v praxi konečný počet buněk (nekonečné množství se nedá moc reálně implementovat), je nutné zavést okrajové podmínky pro buňky ležící za hranicemi modelovaného prostoru. Tyto okrajové podmínky jsou pomyslné hraniční buňky a mohou být řešeny jako:

![Image from original document](images/old-45-image-006.png)

Třídy CA - podle chování, do jakého se systém dostane v budoucnosti, se dělí na: - Třída 1 - skončí v homogenní konfiguraci (všechny buňky mají stejný stav) - Třída 2 - stabilní nehomogení konfigurace, nebo cyklická konfigurace s konečnou periodou - Třída 3 - chaotické chování (výsledkem jsou fraktální útvary)

- Třída 4 - kombinace běžného a chaotického chování

Použití CA - Použití automatů je vhodné například při fyzikálních simulacích, kdy je možné nějaký fyzikální proces, popsaný obvykle diferenciálními rovnicemi, ve kterých figuruje prostor a čas. Tyto diferenciální rovnice jsou pomocí nějaké metody prostorově i časově diskretizovany a výsledné rovnice jsou přímo implementovány jako vnitřní přechodová funkce buňek. Příklady: jednoduché vedení tepla v materiálech, simulace dopravy, sypání písku, sněhové závěje, šíření epidemie nebo požáru.
