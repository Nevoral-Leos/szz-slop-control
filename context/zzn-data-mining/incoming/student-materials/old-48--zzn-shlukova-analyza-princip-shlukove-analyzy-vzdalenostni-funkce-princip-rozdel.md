# Old SZZ 48: ZZN - Shluková analýza (Princip shlukové analýzy; vzdálenostní funkce; princip rozdělujících metod k-means a k-medoids, princip hierarchických metod; princip metod založených na hustotě).

## Import Metadata

- Source: `SZZ – NISY.html`
- Source type: old student-made Google Docs export, not official current topic wording
- Old section: 48
- Old course label: ZZN
- Mapping status: exact
- Primary/current agent context: szz-zzn-data-mining
- Current topic IDs: 45
- Related topic IDs: none
- Mapping note: Old clustering question maps to current topic 45.

## Current Topic Mapping

- 45: Shluková analýza: vzdálenosti, k-means, k-medoids, hierarchické a hustotní metody

## Related Current Topics

- None.

## Imported Student Notes

![Image from original document](images/old-48-image-001.png)

![Image from original document](images/old-48-image-002.png)

![Image from original document](images/old-48-image-003.png)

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

![Image from original document](images/old-48-image-004.png)

![Image from original document](images/old-48-image-005.png)

![Image from original document](images/old-48-image-006.png)
