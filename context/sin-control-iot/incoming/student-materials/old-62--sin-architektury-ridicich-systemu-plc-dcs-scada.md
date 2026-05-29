# Old SZZ 62: SIN - Architektury řídicích systémů (PLC, DCS, SCADA).

## Import Metadata

- Source: `SZZ – NISY.html`
- Source type: old student-made Google Docs export, not official current topic wording
- Old section: 62
- Old course label: SIN
- Mapping status: exact
- Primary/current agent context: szz-sin-control-iot
- Current topic IDs: 59
- Related topic IDs: none
- Mapping note: Old PLC/DCS/SCADA architecture question maps to current topic 59.

## Current Topic Mapping

- 59: Architektury řídicích systémů, PLC, DCS a SCADA

## Related Current Topics

- None.

## Imported Student Notes

Dynamické systémy jsou inertní – mají paměť. Výstupy tedy nezávisí čistě na okamžitých vstupech.

Skládají se z:

![Image from original document](images/old-62-image-001.png)

Základní principy řízení dynamických systémů:

- open-loop control / +feedforward

![Image from original document](images/old-62-image-002.png)

![Image from original document](images/old-62-image-003.png)

- closed-loop control (meaning feedback) / + feedforward

![Image from original document](images/old-62-image-004.png)

![Image from original document](images/old-62-image-005.png)

Kaskádní řízení je rozdělení zodpovědností do hierarchie. Dohledové řízení spočívá v nějakém udržování požadovaných hodnot v systému v různých časech, kdy dohledový počítač pouze nastavuje hodnotu setpointu a kontroler už upravuje parametry systému tak, aby bylo hodnoty dosaženo.

PLC (programmable logic controller), DCS (distributed control system) a nebo obecně RTU (remote terminal unit) jsou tzv. “field level” zařízení.

- RTU - připojen k senzorům procesu a konvertuje signály na data. Obsahují telemetrický hardware schopný zasílat data dohledovému systému a může od něj přijímat instrukce. Dokážou do jisté formy kontrolovat zařízení pod nimi.

- PLC - též připojen k senzorům procesu a konvertuje signály na data. Jsou nicméně o něco sofistikovanější, než RTU. Nemají telemetrický hardware, nicméně tato funkcionalita je obvykle doplněna bokem. Občas nahrazují RTU, protože jsou ekonomičtější a flexibilnější.

- DCS - počítačový kontrolní systém pro proces nebo větší industriální jednotku. Hierarchie kontrolerů je propojena komunikačními sítěmi, což dovoluje kontrolu jak z centralizovaných kontrolních místností, tak monitorování a kontrolu na jednotlivých místech jednotky. Obsahuje mnoho redundantních sběrnic a kontrolerů, uzly komunikují s HMI (human-machine interface) i SCADA, koncové uzly systému jsou moderní PLC nebo průmyslové počítače (soft PLC)

SCADA (Supervisory Control And Data Acquisition / Systémy dispečerského řízení a sběru dat) jsou systémy dispečerského řízení a sběru dat.

- Realizují dispečerský pohled, monitoring a parametrizaci podřízených řídících subsystémů.

- Software typu SCADA je tedy provozován na vyšší úrovni nad hardware.

- Mohou komunikovat s okolím prostřednictvím specializovaných průmyslových linek/sítí nebo pomocí sítí typu Ethernet.

- Komunikace bývá standardizovaná.

- Systémy jsou vysoce škálovatelné.

- Umožňují sběr dat a poskytují různé způsoby jejich ukládání (lokální, SQL,..).

- Systémy dnes integrují webové technologie a nabízejí možnost vzdáleného přístupu, jsou součástí IoT a IoS. Je tedy možné monitorovat i přes smartphony, například.

- systémy tohoto typu se využívají prakticky ve všech průmyslových sektorech (energetika, výroba, technologie budov, ekologie)

- jsou dostupnější, než v minulosti, a proto pronikají i mimo průmysl, např. rodinné domy

Generace SCADA:

- ostrovní systémy - izolované, nákladné, jednoúčelové systémy

- vzdálený dohled, distribuovatelnost, telemetrie - propojení většího počtu menších stanic

- síťové systémy - používání standardizovaných komunikačních protokolů na poč. sítích

- IoT - PLC jako edge device, IoT a cloudové služby, virtuální realita

Control room je operační centrum. Acquisition device je koncové zařízení obstarávající data pro SCADA. SCADA dále umožňují:

- akvizici dat

- HMI

- ovládání operátorem

- využití alarmů či událostí

- databáze historie

- zpracování naměřených hodnot

- logování

- generace reportů

- předpovědi, simulace, atd.

Z hlediska SCADA databází se rozlišuje point (jedna hodnota), hard point (skutečná, např. naměřená hodnota) a soft point (výsledek zpracování hard pointů).

Při návrhu HMI je třeba dbát UX principů - data nejsou informace, keep it simple, atd.

Útoky na SCADA systémy jsou například DoS, logování kláves, trojský kůň (přebrání kontroly), alterace hodnot, atd.
