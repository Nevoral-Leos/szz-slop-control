# Selected Student SZZ Source: 54. Klasifikace a vlastnosti paralelních a distribuovaných architektur, základní typy jejich topologií.

- Current topic mapping: background only: not tracked as a current SZZ progress topic
- Primary agent: support/background
- Selected source: `context/shared/incoming/student-sources/avs_sui_upa_flp_msp_prl_tin-1.pdf`, PDF section(s) 54
- Replaced source: old student HTML split file `old-38--prl-klasifikace-a-vlastnosti-paralelnich-a-distribuovanych-architektur-zakladni.md` from `SZZ – NISY.html`
- Selection result: PDF kept because it is more detailed for this mapped SZZ context (748 words vs 580 words in the previous split).
- Scope note: this PDF comes from a different specialization, so use it as general/student context and prefer local course materials for specialization-specific wording.

## Selected Text

### 54. Klasifikace a vlastnosti paralelních a distribuovaných architektur, základní typy jejich topologií.

### Podle Flynnovy klasifikace rozdělujeme von Neumanovské počítače na

- SISD (single instruction single data) – konvenční počítače
- SIMD (single instruction multiple data) – vektorové (viz otázka o vektorizaci)
- MISD (multiple instruction single data) – řetězové
- MIMD (multiple instruction multiple data)
  - multiprocesory (komunikace probíhá sdílenou pamětí)
  - multicomputery (komunikace probíhá zásíláním zpráv)

### Výpočetní model těchto kategorií si můžeme představit následovně

### Ne von-Neumannovské architektury

Kromě výše zmíněné klasifikace máme některé architektury, které jsou odlišné od standardních
počítačů, tzn. nejsou von-Neumannovské. (nemají Program Counter PC)

### Dataflow

Program je reprezentován grafem toku dat, počítač pak provádí jeho interpretace

Hlavní podmínkou je, že do každé proměnné musí být přiřazeno nanejvýš jedenkrát (tzv. single static
assignment rule). Kromě aritmeticko-logických výrazů mohou uzly být i složitější, například uzly
CHOOSE nebo SWITCH pro implementaci větvení.

Dataflow počítač se skládá z paměti aktivit, která ukládá současné hodnoty proměnných, instrukční
fronty a operačních jednotek, které vykonávají potřebné operace. Zdrojem paralelismu je přidání více
operačních jednotek, které pracují paralelně

### Redukční počítač

Principem redukčního počítače je náhrada části výrazu jeho významem, například pokud máme výraz v
prefixové notaci +*xy-xy (tj. (x * y) + (x - y)), může redukce pro x=3 a y=2 vypadat takto: +*32-32
-> +61 -> 7. Redukční počítač typicky pracuje na stromové struktuře.

### Von-Neumannovské architektury

### VLIW (Very long instruction word)

Architektura, ve které se každá instrukce skládá z více dílčích instrukcí, které je možné vykonávat
paralelně, tzn. každá může být přidělena na jiný procesor. Program má jediný tok řízení, kterým se
řídí všechny procesory. Výhodou je, že je to hardwarově jednoduché řešení a je dobře škálovatelné.
Problémem naopak jsou podmíněné skoky (pokud jedna mikroinstrukce provede skok, ostatní instrukce
mají problém). Zároveň je třeba zajistit nezávislost jednotlivých instrukcí, tzn. nemohou používat
vzájemně své výsledky (něco jde zajistit v době překladu, překladač ovšem musí být konzervativní).

### MISD – zřetězené procesory

Tato architektura se využívá pro řešení úloh s proudovým charakterem, kde data postupně procházejí
jednotlivé procesory a každý procesor využívá mezivýsledku, kterým byl vyprodukován předchozím
procesorem.

### Příkladem je klasická pipeline v procesoru nebo sčítání reálných čísel

### SIMD – vektorové procesory

Ve vektorových procesorech je prováděna ta stejná instrukce paralelně nad několika daty.
Architektura může mít různou podobu – buď může mít každý procesor svou paměť (NUMA), nebo může být
paměť dostupná přes propojovací síť (UMA):

Alternativně pak ještě existuje architektura SPMD – same program multiple data, kdy všechny
procesory provádějí stejný program, ale nejsou synchronizované (každý procesor má svůj řadič).

Výhodou SIMD je jednoduchost oproti MIMD – jediný instrukční tok, žádná synchronizace. Nevýhodou
naopak je, že ne každý program jde datově paralelizovat (vektorizovat) a některé instrukce (např.
skoky) jsou problematické.

### V rámci paralelismu rozlišujeme několik možných úrovní paralelizace

MIMD U architektur MIMD už začíná být problém se synchronizací. Rozlišujeme mezi synchronizací a
komunikací. Synchronizace se stará pouze o zajištěných časových vztahů mezi událostmi, tzn.
nepřenáší data. K synchronizaci se využívají například semafory, monitory, bariéry. V rámci
komunikace se naopak předávají informace mezi procesory. Komunikace může být realizována buď
prostřednictvím sdílené paměti nebo zasíláním zpráv (např. volání vzdálených procedur RPC,
broadcast). Rozlišujeme následující “architektury”:

V rámci sdílené paměti rozlišujeme, jak je řešen současný přístup k jedné paměťové buňce:
- Exclusive read, Exclusive-Write (EREW)
- Concurrent-Read, Exclusive-Write (CREW)
- Exclusive-Read, Concurrent-Write (ERCW) – nepoužívá se (souběžný zápis je složitější než souběžné
  čtení, taková kombinace tedy nemá význam)
- Concurrent-Read, Concurrent-Write (CRCW)

### Propojovací sítě

V distribuovaných systémech s více procesory se běžně využívají tzv. propojovací sítě. Síť propojuje
procesory mezi sebou, případě procesory se sdílenou pamětí. Vlastnosti propojovací sítě ovlivňují,
jak dobře paralelizovatelný bude algoritmus. Rozlišujeme sítě statické a dynamické.

### Statické

Ve statických sítích jsou všechny uzly procesory, kanály jsou spojnice mezi nimi. Statickou síť
můžeme popsat následujícími metrikami:
- Průměr – délka nejdelší z nejkratších cest mezi všemi dvojicemi uzlů (chceme ideálně co nejmenší)
- Šířka bisekce – Minimální počet hran, které spojují dvě přibližně stejně velké poloviny sítě
- Konektivita – Minimální počet hran, které je nutné odstranit pro rozdělení sítě na více částí

### Dynamické

V dynamických sítích jsou uzly procesory nebo paměťové moduly nebo přepínač. U dynamických sítí
navíc ještě rozlišujeme cenu a propustnost (tzn. kolik požadavků může probíhat současně). Typicky se
využívají pro implementaci architektur se sdílenou pamětí. Příkladem je křížový přepínač (cena
kvadratická vzhledem k počtu procesorů, propustnost je

rovna počtu procesorů) nebo sběrnice (cena lineární vzhledem k počtu procesorů, propustnost 1). Dále
se také používají např. víceúrovňové propojovací sítě využívající přepínače:

Pokud v textu najdete chybu, nebudete něčemu rozumět nebo budete mít dojem, že by bylo vhodné něco
doplnit, kontaktujte na discordu uživatele Fifinas.
