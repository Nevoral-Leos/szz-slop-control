# Old SZZ 67: SNT - Algoritmy pro řízení simulace (diskrétní: "next-event", "activity scanning"; spojitá a kombinovaná simulace).

## Import Metadata

- Source: `SZZ – NISY.html`
- Source type: old student-made Google Docs export, not official current topic wording
- Old section: 67
- Old course label: SNT
- Mapping status: exact
- Primary/current agent context: szz-snt-simulation
- Current topic IDs: 38
- Related topic IDs: none
- Mapping note: Old simulation-control algorithms question maps to current topic 38.

## Current Topic Mapping

- 38: Algoritmy pro řízení simulace: next-event, activity scanning, spojitá a kombinovaná simulace

## Related Current Topics

- None.

## Imported Student Notes

1)Diskrétní simulace

V rámci DS modelem putují procesy, a proměnné se v modelu mění skokově (nespojitě), pokud nastane nějaká událost.

![Image from original document](images/old-67-image-001.png)

Next-event je algoritmus pro plánování diskrétní simulace, který používá kalendář, což je datová struktura uchovávající budoucí události, jejich priority pro případ souběhu více událostí a modelové časy, ve kterých mají nastat.Simulace pomocí algoritmu next-event probíhá v následujícím cyklu, ve kterém je důležité pořadí operací nastavení času a provedení události:

![Image from original document](images/old-67-image-002.png)

Samotný kalendář může být implementován lineárním seznamem - O(n), haldou - O(log n), či speciální strukturou CalendarQueue O(1).

Activity scanning

![Image from original document](images/old-67-image-003.png)

![Image from original document](images/old-67-image-004.png)

2)Spojitá simulace

Často tvořena ze soustav obyč. diferenciálních rovnic (ODE), algebraických rovnic či parciálních dif. rovnic.

Příklad spojité simulace pomocí soustavy rovnic:

![Image from original document](images/old-67-image-005.png)

Obecnou soustavu diferenciálních rovnic většinou neumíme analyticky vyřešit. Pokud ale známe počáteční podmínky, můžeme řešení aproximovat numerickými metodami. Nejzákladnější Eulerova metoda, která pomocí směrnice tečny v bodě yi a délky kroku h vypočítá hodnoty yi+1:

![Image from original document](images/old-67-image-006.png)

Metoda Runge-Kutta pak pracuje na stejném principu, al k výpočtu yi+1 používá vážený průměr derivací z několika bodů uvnitř kroku (s tím, že směrem k okrajům kroku se váhy snižují):

![Image from original document](images/old-67-image-007.png)

V praxi je pak jednoduchá spojitá simulace provedena Metodou konečných diferencí či konečných přímek:

![Image from original document](images/old-67-image-008.png)

![Image from original document](images/old-67-image-009.png)

![Image from original document](images/old-67-image-010.png)

![Image from original document](images/old-67-image-011.png)

3)Kombinovaná simulace

V tomto typu simulace se stav modelu mění spojitě, ale v případě splnění určité podmínky může dojít ke skokové změně, která je naplánovaná na určitý čas, na který musejí numerické metody dokročit. Skoková změn s sebou mnohdy nese nutnost re-inicializace numerických integračních metod.

![Image from original document](images/old-67-image-012.png)
