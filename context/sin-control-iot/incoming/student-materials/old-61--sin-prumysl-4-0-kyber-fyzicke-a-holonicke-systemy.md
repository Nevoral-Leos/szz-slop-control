# Old SZZ 61: SIN - Průmysl 4.0, kyber-fyzické a holonické systémy.

## Import Metadata

- Source: `SZZ – NISY.html`
- Source type: old student-made Google Docs export, not official current topic wording
- Old section: 61
- Old course label: SIN
- Mapping status: extra-old-topic
- Primary/current agent context: szz-sin-control-iot
- Current topic IDs: none
- Related topic IDs: 59, 60
- Mapping note: Old Industry 4.0/cyber-physical/holonic topic is not standalone now; keep as SIN background.

## Current Topic Mapping

- None; old topic is background/unmatched for the current 62-topic list.

## Related Current Topics

- 59: Architektury řídicích systémů, PLC, DCS a SCADA
- 60: Principy a architektury IoT, protokol MQTT

## Imported Student Notes

- 1. průmyslová revoluce - mechanizace, vodní energie, parní energie

- 2. průmyslová revoluce - masová produkce, montážní linky, elektřina

- 3. průmyslová revoluce - počítače, automatizace

- 4. průmyslová revoluce - kyberneticko-fyzikální systémy

Rozvoj komunikačních technologií a konceptů IoT (Internet of Things) a CPS (Cyber-Physical System) jsou základem Průmyslu 4.0. Rysy průmyslu 4.0:

- senzory jsou obsaženy ve všech zařízeních pro sběr dat

- analýza dat umožňuje efektivnější řízení a optimalizaci

- cílem je snížení nákladů na výrobu a urychlení vývoje a produkce (duh)

- automatizované linky se transformují na plně integrovaná průběžně optimalizovaná výrobní prostředí

Základními komponentami jsou:

- CPS – fyzický mechanismus řízen a monitorován za použití počítačových algoritmů, má senzory, aktuátory, řízení a komunikuje

- IoT – zařízení vybavená elektronikou, softwarem, senzory a síťovou konektivitou, která umožňuje propojení a komunikaci těchto zařízení, která jsou samostatně identifikovatelná a soběstačná

Integraci v Průmyslu 4.0 lze dělit na:

- horizontální – propojení podniků ze stejného odvětví a podobné činnosti, např. dodavatelé/odběratelé produktů, propojení supply-chainu

- vertikální – výměna dat mezi ground-level PLC, management systémem, který plánuje a řídí výrobu a high-level enterprise plánováním a správou zdrojů

- end-to-end – kontrola nad celým životním cyklem produktu, od návrhu, přes dovoz materiálu, výrobu, prodej, nasazení po údržbu produktu

Systém výroby využívá rekonfigurovatelný výrobní systém. Je možné adaptovat jak hardwarové tak softwarové komponenty. Cílem je uspokojit neustále se měnící poptávku.

Stroje v Průmyslu 4.0 jsou výhradně CPS – autonomní systémy rozhodující se na základě strojového učení, dat ze senzorů a zkušeností z vykonaných akcí.

Produkuje “chytré výrobky” se zabudovanými senzory. Zařízení lze lokalizovat, sbírá data, zjišťuje své vlastnosti v různých podmínkách. Schopnost výrobku monitorovat svůj životní cyklus je klíčová zpětná vazba pro plánování.

Cloudové úložiště je též důležitou součástí. Slouží se zpracování big data. Důležitá je neustálá výměna informací mezi zařízeními (M2M - Machine to Machine). Neméně důležitá je komunikace uživatele (H2M - Human to Machine).

Hierarchie softwarových řešení v Průmyslu 4.0:

- ERP - Enterprise Resource Planning - SAP, MS, Oracle,..

- MES - Manufacturing Execution System - spousta SW řešení, adresují produkční procesy

- Process level control (SCADA, HMI,..) - Operativní

- Machine/device level (PLC, Industriální kontrolery, roboti) - Operativní

- Produkce

ERP (Enterprise Resource Planning)

- řízení a integrace většiny oblastí (plánování, zásoby, nákup, prodej) výpočetním systémem

- nejčastěji řešení od SAP, každé oddělení podniku má vlastní aplikaci, jsou propojeny

MES (Manufacturing Execution Systems)

- starají se o správu výrobních zdrojů, postupů, detaily plánování výroby

- řídí výrobu, sbírá data, sleduje výrobky a jejich rodokmen

- koná výkonnostní analýzu

SCADA (Supervisory Control and Data Acquisition)

- umožňují z centrálního pracoviště monitorovat průmyslová a jiná technická zařízení a procesy, umožňují jejich ovládání

PLC (poslední fyzická vrstva, řídící systémy, robotické systémy, atd.)

Základní entity Průmyslu 4.0

- Kyberfyzikální systémy (CPS)

- Internet of Things (IoT)

- Internet of Services (IoS) (služby dostupné na internetu, vznik z konceptů Web 2.0 kdy je pevný obsah webových stránek nahrazen prostorem pro sdílení a společnou tvorbu obsahu)

- Big Data & Analýza

- Rozšířená realita (Poskytuje konstruktivní (vkládání dodatečné informace do reality) a destruktivní (skrývá irelevantní částí prostředí) informace)

- Autonomní roboti

- Aditivní výrobní proces (3D tisk)

- Cloudové úložiště a výpočty (CPS nemají dostatečný výkon)

- Simulace

CPS - Cyber-Physical System

- vestavěné počítače a senzorové sítě monitorující a řídící fyzické procesy

- obsahuje řídící smyčky (feedback loops)

- jedná se o multiagentní systémy, obsahující jak fyzické, tak softwarové agenty, nebo služby

Pětivrstvá architektura CPS:

- úroveň připojení - plug&play, bezdrátová komunikace, senzorové sítě

- konverzní úroveň - analýza kondice strojů, předvídání degradace entit a jejich výkonu

- kybernetická úroveň - shluková analýza a získávání znalostí z velkých dat

- úroveň poznání - integrovaná simulace a syntéza, vzdálená vizualizace pro lidskou obsluhu

- konfigurační úroveň - autonomní konfigurace k zajištění odolnosti, samo-optimalizace

Holonický systém může vystupovat jako celek i jako část, tedy jako samostatně funkční systém i jako subsystém jiného systému. Holoarchie je hierarchie holonů. Holonický agent je takový, jehož subsystémy jsou také agenti.

![Image from original document](images/old-61-image-001.png)

Průmyslový holonický systém / agent / CPS

Agenti (holony) tvoří části výrobního zařízení Agent může plánovat, koordinovat a provádět akce. Může jím být snímač, aktor, ale i celý stroj, výrobní linka, nebo celá firma. Má komunikační rozhraní, propojení je realizováno nějakou formou sběrnice (nebo sítě - závisí na prostředí). Cizí (neagentní) komponenty (nezapadající do zvolené metodiky) jsou zapouzdřeny prostřednictvím rozhraní a protokolových konvertorů, aby byly kompatibilní (v agentních systémech se mluví o agentifikaci).
