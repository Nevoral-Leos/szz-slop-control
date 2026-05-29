# Old SZZ 65: SIN - Hierarchické a rekonfigurovatelné řídicí systémy.

## Import Metadata

- Source: `SZZ – NISY.html`
- Source type: old student-made Google Docs export, not official current topic wording
- Old section: 65
- Old course label: SIN
- Mapping status: extra-old-topic
- Primary/current agent context: szz-sin-control-iot
- Current topic IDs: none
- Related topic IDs: 59
- Mapping note: Old hierarchical/reconfigurable control topic is not standalone now; keep as SIN background.

## Current Topic Mapping

- None; old topic is background/unmatched for the current 62-topic list.

## Related Current Topics

- 59: Architektury řídicích systémů, PLC, DCS a SCADA

## Imported Student Notes

Fyzický agent v prostředí:

![Image from original document](images/old-65-image-001.png)

![Image from original document](images/old-65-image-002.png)

Princip hierarchického řízení:

![Image from original document](images/old-65-image-003.png)

Není potřeba implementovat agenta lineárně.

![Image from original document](images/old-65-image-004.png)

Je to příliš pomalé, vysoko-úrovňové uvažování trvá příliš dlouho na adekvátně rychlé reakce. Lepší přístup je tedy hierarchie kontrolerů. Každý kontroler vidí podřazený kontroler jako virtuální jednotku, od které dostává vjemy a které odesílá příkazy. Kontrolery na nižších úrovních mohou běžet mnohem rychleji a rychleji reagovat, protože samy nejsou zatíženy složitým rozhodováním, a doručovat nadřazeným kontrolerům zjednodušený pohled na svět.

Automatizovaný průmyslový CPS agent zahrnuje fyzickou a softwarovou komponentu, software má vrstvenou architekturu, jde o distribuovaný systém.

Hierarchické řízení průmyslového agenta

Agentní systémy založené na kolaboraci, vyjednávání a plánování, nejsou schopny přímo řídit procesy při zachování omezení plynoucích z práce v reálném čase. Vyšší úroveń řízení (RCL reaktivní řídící vrstva) tedy používá MAS (multi-agent system) pro strategické, plánovací a dohledové úkoly, zatímco reaktivní vrstva řeší řízení v reálném čase.

RCL realizovaná tradičními (IEC 61131) PLC

Rekonfigurace softwaru se řeší kompletním nahrazením řídícího softwaru modifikovanou verzí (je třeba restart PLC). Pokud to výrobce umožňuje, lze provést hotswap bez restartu.

Realizace RLC v DCS podle IEC 61499

Je třeba řešit rekonfiguraci prostřednictvím Device Management modulu. Tohle rozhraní poskytuje možnost iniciovat spuštění elementů, jejich zastavení, vytvoření instance funkčních bloků a jejich událostí nebo propojení, jejich mazání, parametrizace a poskytování dat o stavu zařízení, zdrojích i FB. Je k dispozici jako SIFB (Service Interface Function Block), takže řídící software může sám sebe efektivně zkoumat a rekonfigurovat.
