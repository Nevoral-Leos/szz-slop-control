# Topic 38 Study Guide

- Otázka: Algoritmy pro řízení simulace: next-event, activity scanning, spojitá a kombinovaná simulace
- Primary agent: SZZ SNT Simulation
- Primary courses: SNT
- Support courses: MSP
- Generated from: studentské materiály + lokální mapy zdrojů v `context/`

## Zdrojové Odkazy

- Aktivní studentský soubor: [old-67--snt-algoritmy-pro-rizeni-simulace-diskretni-next-event-activity-scanning-spojita.md](/#/topic/38?file=context%2Fsnt-simulation%2Fincoming%2Fstudent-materials%2Fold-67--snt-algoritmy-pro-rizeni-simulace-diskretni-next-event-activity-scanning-spojita.md)
- Původní studentský zdroj: [SZZ – NISY.html](/#/topic/38?file=SZZ%20%E2%80%93%20NISY.html)
- Globální výběr studentských zdrojů: [student-source-selection.md](/#/topic/38?file=context%2Fshared%2Fincoming%2Fstudent-source-selection.md)
- Manifest studentských materiálů: [student-materials manifest](/#/topic/38?file=context%2Fshared%2Fincoming%2Fstudent-materials%2Fmanifest.md)
- Referenční soubor: [SNT.pdf](/#/topic/38?file=context%2Fsnt-simulation%2Fincoming%2Freference%2FSNT.pdf)

## Doplnění Z Lokálních Materiálů

- exact: Old simulation-control algorithms question maps to current topic 38.

Lokální README mapy neobsahují přímou sekci pro toto číslo otázky. Použij obecné zdrojové mapy a dotčeného agenta.


## Studentská Kostra

### Studentská kostra: old-67

1)Diskrétní simulace

V rámci DS modelem putují procesy, a proměnné se v modelu mění skokově (nespojitě), pokud nastane nějaká událost.

![Image from original document](/api/files?path=context%2Fsnt-simulation%2Fincoming%2Fstudent-materials%2Fimages%2Fold-67-image-001.png)

Next-event je algoritmus pro plánování diskrétní simulace, který používá kalendář, což je datová struktura uchovávající budoucí události, jejich priority pro případ souběhu více událostí a modelové časy, ve kterých mají nastat.Simulace pomocí algoritmu next-event probíhá v následujícím cyklu, ve kterém je důležité pořadí operací nastavení času a provedení události:

![Image from original document](/api/files?path=context%2Fsnt-simulation%2Fincoming%2Fstudent-materials%2Fimages%2Fold-67-image-002.png)

Samotný kalendář může být implementován lineárním seznamem - O(n), haldou - O(log n), či speciální strukturou CalendarQueue O(1).

Activity scanning

![Image from original document](/api/files?path=context%2Fsnt-simulation%2Fincoming%2Fstudent-materials%2Fimages%2Fold-67-image-003.png)

![Image from original document](/api/files?path=context%2Fsnt-simulation%2Fincoming%2Fstudent-materials%2Fimages%2Fold-67-image-004.png)

2)Spojitá simulace

Často tvořena ze soustav obyč. diferenciálních rovnic (ODE), algebraických rovnic či parciálních dif. rovnic.

Příklad spojité simulace pomocí soustavy rovnic:

![Image from original document](/api/files?path=context%2Fsnt-simulation%2Fincoming%2Fstudent-materials%2Fimages%2Fold-67-image-005.png)

Obecnou soustavu diferenciálních rovnic většinou neumíme analyticky vyřešit. Pokud ale známe počáteční podmínky, můžeme řešení aproximovat numerickými metodami. Nejzákladnější Eulerova metoda, která pomocí směrnice tečny v bodě yi a délky kroku h vypočítá hodnoty yi+1:

![Image from original document](/api/files?path=context%2Fsnt-simulation%2Fincoming%2Fstudent-materials%2Fimages%2Fold-67-image-006.png)

Metoda Runge-Kutta pak pracuje na stejném principu, al k výpočtu yi+1 používá vážený průměr derivací z několika bodů uvnitř kroku (s tím, že směrem k okrajům kroku se váhy snižují):

![Image from original document](/api/files?path=context%2Fsnt-simulation%2Fincoming%2Fstudent-materials%2Fimages%2Fold-67-image-007.png)

V praxi je pak jednoduchá spojitá simulace provedena Metodou konečných diferencí či konečných přímek:

![Image from original document](/api/files?path=context%2Fsnt-simulation%2Fincoming%2Fstudent-materials%2Fimages%2Fold-67-image-008.png)

![Image from original document](/api/files?path=context%2Fsnt-simulation%2Fincoming%2Fstudent-materials%2Fimages%2Fold-67-image-009.png)

![Image from original document](/api/files?path=context%2Fsnt-simulation%2Fincoming%2Fstudent-materials%2Fimages%2Fold-67-image-010.png)

![Image from original document](/api/files?path=context%2Fsnt-simulation%2Fincoming%2Fstudent-materials%2Fimages%2Fold-67-image-011.png)

3)Kombinovaná simulace

V tomto typu simulace se stav modelu mění spojitě, ale v případě splnění určité podmínky může dojít ke skokové změně, která je naplánovaná na určitý čas, na který musejí numerické metody dokročit. Skoková změn s sebou mnohdy nese nutnost re-inicializace numerických integračních metod.

![Image from original document](/api/files?path=context%2Fsnt-simulation%2Fincoming%2Fstudent-materials%2Fimages%2Fold-67-image-012.png)
