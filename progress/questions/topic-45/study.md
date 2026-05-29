# Topic 45 Study Guide

- Otázka: Shluková analýza: vzdálenosti, k-means, k-medoids, hierarchické a hustotní metody
- Primary agent: SZZ ZZN Data Mining
- Primary courses: ZZN
- Support courses: SUI, SFC
- Generated from: studentské materiály + lokální mapy zdrojů v `context/`

## Zdrojové Odkazy

- Aktivní studentský soubor: [old-48--zzn-shlukova-analyza-princip-shlukove-analyzy-vzdalenostni-funkce-princip-rozdel.md](/#/topic/45?file=context%2Fzzn-data-mining%2Fincoming%2Fstudent-materials%2Fold-48--zzn-shlukova-analyza-princip-shlukove-analyzy-vzdalenostni-funkce-princip-rozdel.md)
- Původní studentský zdroj: [SZZ – NISY.html](/#/topic/45?file=SZZ%20%E2%80%93%20NISY.html)
- Globální výběr studentských zdrojů: [student-source-selection.md](/#/topic/45?file=context%2Fshared%2Fincoming%2Fstudent-source-selection.md)
- Manifest studentských materiálů: [student-materials manifest](/#/topic/45?file=context%2Fshared%2Fincoming%2Fstudent-materials%2Fmanifest.md)

## Doplnění Z Lokálních Materiálů

- exact: Old clustering question maps to current topic 45.

### Lokální README Mapy

- Source map: [context/zzn-data-mining/incoming/slides/README.md](/#/topic/45?file=context%2Fzzn-data-mining%2Fincoming%2Fslides%2FREADME.md)

## Topic 45: Clustering

- [07_Shlukova_analyza_2025.pdf](/#/topic/45?file=context%2Fzzn-data-mining%2Fincoming%2Fslides%2F07_Shlukova_analyza_2025.pdf): clustering methods, distances, k-means/k-medoids/hierarchical/density-style framing.
- [08_Odlehle_hodnoty_2024.pdf](/#/topic/45?file=context%2Fzzn-data-mining%2Fincoming%2Fslides%2F08_Odlehle_hodnoty_2024.pdf): outlier analysis, useful when contrasting clustering and anomaly detection.


## Studentská Kostra

### Studentská kostra: old-48

![Image from original document](/api/files?path=context%2Fzzn-data-mining%2Fincoming%2Fstudent-materials%2Fimages%2Fold-48-image-001.png)

![Image from original document](/api/files?path=context%2Fzzn-data-mining%2Fincoming%2Fstudent-materials%2Fimages%2Fold-48-image-002.png)

![Image from original document](/api/files?path=context%2Fzzn-data-mining%2Fincoming%2Fstudent-materials%2Fimages%2Fold-48-image-003.png)

Hierarchické metody - vytvářejí hierarchický rozklad množiny dat

- Kritérium: vzdálenostní matice

- Není nutné zadat počet tříd (u predchozich to bylo nutné)

- Je vhodné zadat ukončující podmínku

- menší výpočetní složitost, špatná škálovatelnost (řešení kombinací s další metodou)

- metoda Chameleon (shlukující, graf k-NN, shluky různých tvarů, složitost n^2)

- Shlukující hierarchické metody (shlukování zdola-nahoru), opakem jsou rozdělující metody

(shlukování shora-dolů: vše v 1 třídě -> rozdělování -> každý obj. ve třídě nebo dosažení...)

1. Inicializace: každý objekt tvoří zvláštní třídu

2. Slučování nejpodobnějších tříd

3. Ukončení: všechny třídy spojené do jedné třídy nebo dosažení požadované úrovně

shlukování

Metriky pro vzdálenost mezi shluky:

- Minimální vzdálenost (tj. vzdálenost

nejbližších prvků ze dvou shluků)

- Maximální

- Střední

- Průměrná

Metody založené na hustotě

![Image from original document](/api/files?path=context%2Fzzn-data-mining%2Fincoming%2Fstudent-materials%2Fimages%2Fold-48-image-004.png)

![Image from original document](/api/files?path=context%2Fzzn-data-mining%2Fincoming%2Fstudent-materials%2Fimages%2Fold-48-image-005.png)

![Image from original document](/api/files?path=context%2Fzzn-data-mining%2Fincoming%2Fstudent-materials%2Fimages%2Fold-48-image-006.png)
