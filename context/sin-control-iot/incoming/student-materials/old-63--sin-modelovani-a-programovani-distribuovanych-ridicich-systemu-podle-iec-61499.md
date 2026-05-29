# Old SZZ 63: SIN - Modelování a programování distribuovaných řídicích systémů podle IEC 61499.

## Import Metadata

- Source: `SZZ – NISY.html`
- Source type: old student-made Google Docs export, not official current topic wording
- Old section: 63
- Old course label: SIN
- Mapping status: extra-old-topic
- Primary/current agent context: szz-sin-control-iot
- Current topic IDs: none
- Related topic IDs: 59
- Mapping note: Old IEC 61499 distributed-control programming topic is not standalone now; keep as SIN background.

## Current Topic Mapping

- None; old topic is background/unmatched for the current 62-topic list.

## Related Current Topics

- 59: Architektury řídicích systémů, PLC, DCS a SCADA

## Imported Student Notes

IEC 61499 založen na funkčních blocích (FB) a jedná se o komponentní řešení pro distribuované automatické systémy. Snaží se o portabilitu, znovu-využitelnost a interoperabilitu. Standard obsahuje:

- kromě IEC 61131-3 (IL (instruction list), ST (structured text), LD (ladder diagram), FBD (function block diagram), SFC (sequential function chart)) umožňuje i použití high-level jazyků (C, C++, Java, …)

- Provádění programů není cyklické, ale je řízeno událostmi (viz fungování 4Diac)

- FB jsou funkční bloky, zapouzdřující data a algoritmy, které pracují se vstupními a výstupními událostmi a daty

- Typy FB:

- základní

- servisní - SIFB (service interface function block) zapouzdřují HW závislosti aplikací, zahrnují GUI elementy, komunikační služby a rozhraní na HW (senzory, aktuátory)

- kompozitní

![Image from original document](images/old-63-image-001.png)

![Image from original document](images/old-63-image-002.png)

![Image from original document](images/old-63-image-003.png)

ECC - Execution Control Chart

- kolekce konečných stavových automatů

- reaguje na vstupní události a provádí akce, které generují výstupy

- provádění začíná počátečním stavem a pokračuje prováděním přechodů, které jsou podmíněny vstupními událostmi a strážními podmínkami nad vstupními a interními proměnnými

- přechod je proveditelný, pokud je strážní podmínka vyhodnocená jako true

- při vstupu do nového stavu se provede odpovídající algoritmus a emitují se výstupní události

![Image from original document](images/old-63-image-004.png)

![Image from original document](images/old-63-image-005.png)

![Image from original document](images/old-63-image-006.png)

![Image from original document](images/old-63-image-007.png)

![Image from original document](images/old-63-image-008.png)

IEC 61499 pracuje s několika modely:

- function block model - FB a sítě FB

- resources model - definuje propojení FB aplikací s komunikačním a procesním rozhraním zařízení

- device model fyzické zařízení (PLC) může obsahovat zdroje - interprety FB a jejich provázání s lokálním hw a sw

- system model - jednotlivá zařízení a jejich síťové propojení

- application model - síť FB

- distribution model - mapování FB aplikace na zařízení a zdroje a jejich komunikační propojení

- management model - zahrnuje vytváření, rušení a monitoring FB na zdrojích

![Image from original document](images/old-63-image-009.png)

Modely jsou portabilní. Vytvořené modely lze exportovat v různých formách (textová reprezentace, XML, …)
