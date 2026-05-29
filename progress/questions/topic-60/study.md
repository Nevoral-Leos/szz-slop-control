# Topic 60 Study Guide

- Otázka: Principy a architektury IoT, protokol MQTT
- Primary agent: SZZ SIN Control IoT
- Primary courses: SIN
- Support courses: žádné
- Generated from: studentské materiály + lokální mapy zdrojů v `context/`

## Zdrojové Odkazy

- Aktivní studentský soubor: [old-64--sin-principy-a-architektury-iot-protokol-mqtt.md](/#/topic/60?file=context%2Fsin-control-iot%2Fincoming%2Fstudent-materials%2Fold-64--sin-principy-a-architektury-iot-protokol-mqtt.md)
- Původní studentský zdroj: [SZZ – NISY.html](/#/topic/60?file=SZZ%20%E2%80%93%20NISY.html)
- Globální výběr studentských zdrojů: [student-source-selection.md](/#/topic/60?file=context%2Fshared%2Fincoming%2Fstudent-source-selection.md)
- Manifest studentských materiálů: [student-materials manifest](/#/topic/60?file=context%2Fshared%2Fincoming%2Fstudent-materials%2Fmanifest.md)
- Referenční soubor: [doc.pdf](/#/topic/60?file=context%2Fsin-control-iot%2Fincoming%2Freference%2Fdoc.pdf)

## Doplnění Z Lokálních Materiálů

- exact: Old IoT/MQTT question maps to current topic 60.

### Lokální README Mapy

- Source map: [context/sin-control-iot/incoming/slides/README.md](/#/topic/60?file=context%2Fsin-control-iot%2Fincoming%2Fslides%2FREADME.md)

## Topic 60: IoT and MQTT

- [SIN00-Prumysl-40.pdf](/#/topic/60?file=context%2Fsin-control-iot%2Fincoming%2Fslides%2FSIN00-Prumysl-40.pdf): Industry 4.0 context.
- [SIN01-InteligentniSystemy-CPS.pdf](/#/topic/60?file=context%2Fsin-control-iot%2Fincoming%2Fslides%2FSIN01-InteligentniSystemy-CPS.pdf): intelligent systems and cyber-physical systems.
- [SIN03-IOT-MQTT.pdf](/#/topic/60?file=context%2Fsin-control-iot%2Fincoming%2Fslides%2FSIN03-IOT-MQTT.pdf): IoT architecture and MQTT.
- [SIN09-InteligentniBudovy.pdf](/#/topic/60?file=context%2Fsin-control-iot%2Fincoming%2Fslides%2FSIN09-InteligentniBudovy.pdf): smart-building examples.
- [SIN10-ITS.pdf](/#/topic/60?file=context%2Fsin-control-iot%2Fincoming%2Fslides%2FSIN10-ITS.pdf): intelligent transport systems examples.


## Související Studentské Materiály

- [old-61--sin-prumysl-4-0-kyber-fyzicke-a-holonicke-systemy.md](/#/topic/60?file=context%2Fsin-control-iot%2Fincoming%2Fstudent-materials%2Fold-61--sin-prumysl-4-0-kyber-fyzicke-a-holonicke-systemy.md): Old Industry 4.0/cyber-physical/holonic topic is not standalone now; keep as SIN background.

## Studentská Kostra

### Studentská kostra: old-64

IoT (Internet of Things) dnes obecně chápeme jako rozšíření internetové konektivity a výpočetních schopností do objektů reálného světa, které nejsou primárně považovány za počítače. Přístup je aplikovatelný v mnoha oblastech, jako je průmysl, domácí automatizace, města, ekologie, energie, obchodnictví, logistika, agrikultura,...

Komunikační modely pro IoT:

- Device-To-Device (switch a žárovka přes bezdrátovou síť)

- Device-To-Cloud (přístroj se senzorem s cloudem)

- Device-To-Gateway (gateway jako prostředník a komunikační rozhraní)

- Back-End Data-Sharing Model (komunikační architektura, která uživatelům umožňuje manipulovat s daty objektů z cloudové služby v kombinaci s daty z jiných zdrojů)

Klasické pojetí IoT a Cloud Computingu spočívá v tom, že správa zařízení, zpracování dat, výpočty a rozhodování probíhají pouze v Cloudu. Je to výhodné pro soudobý konzumní a nenáročný IoT, ale ne pro průmysl a komunikačně/výpočetně/bezpečnostně náročnější aplikace.

Cloud and Fog Computing spočívá v přesunutí části cloudové funkcionality blíž zdrojům dat. Komunikace probíhá mezi zařízeními a Cloudem, ale také mezi zařízeními (peer-to-peer, brokerless).

Cloud-Fog-Edge Computing přesunuje část cloudové funkcionality až do zařízení, zvaných Edge of Internet. Pro tisíce cloudových datových center (agregují data z Fog uzlů, provádí hlubší analýzu a posílá jim aplikační pravidla) existují miliony Fog uzlů (fungují jako úschovna dočasných dat, provádí analýza v reálném čase a kontrolují Edge zařízení pravidly poskytnutými Cloudovou vrstvou) a miliardy Edge zařízení (zachytává interakce uživatele se senzory a kontrolery a odesílá je Fog uzlům, provádí inteligentní akce na základě kontrolních signálů z Fog uzlů v reálném čase).

IIoT je Industrial Internet of Things. Z konzumních věcí je zaměřen spíše na průmyslové sektory.

Brownfield IIoT Integration znamená, že se již existující technologie (PLC) integruje do IIoT. Greenfield IIoT Integration znamená kompletně nové řešení (Modern PLC). Vývoj takových PLC umožňuje standard IEC 61499.

Komunikační technologie v IoT se dělí na čtyři pomyslné úrovně:

- Proximity - RFID tagy (v obchodech na oblečení, čipy)

- Home area networks - WiFi, Bluetooth, LonWorks, KNX, ZigBee

- Local area networks - Wavenis, G3-PLC Alliance, M-Bus

- Wide area networks - Weightless, 3G, 4G

IP senzory (WiFi) mohou komunikovat s Cloudem přímo použitím vhodného protokolu (REST, MQTT) nad TCP/IP, nebo jde přímo o Edge platformu Cloudu. Non-IP senzory a sítě (Zigbee, Zwave) vyžadují gateway, který plní roli Edge platformy.

Request/Reply vs. Pub/Sub

![Image from original document](/api/files?path=context%2Fsin-control-iot%2Fincoming%2Fstudent-materials%2Fimages%2Fold-64-image-001.png)

![Image from original document](/api/files?path=context%2Fsin-control-iot%2Fincoming%2Fstudent-materials%2Fimages%2Fold-64-image-002.png)

MQTT (MQ Telemetry Transport) je jednoduchý M2M (Machine to Machine) IoT komunikační protokol. Jedná se o průmyslový standard pro Industry 4.0, CPS a IIoT. Pracuje přes TCP/IP. Je úsporný a řeší i nespolehlivé připojení bez komplexního error handlingu. Jednoduchá implementace, téměř real time komunikace. Používá jej například Facebook Messenger, Home Assistant, obecně PLC a SCADA systémy.

MQTT Provozuje Pub/Sub protokol s brokerem. Broker distribuuje zprávy kohokoli všem, kdo mají odběr. Oboustranné propojení s brokerem je inicializovano klientem. Zprávy MQTT patří do určitých témat (topic). Témata jsou hierarchická, oddělená lomítky, jsou to UTF–8 řetězce. Obsah zprávy nepřesahuje 256MB. Používá se JSON, BSON (binary), nebo jednoduchý text. Klienti mají unikátní ID přiřazeno při připojení.

MQTT definuje tři QoS (Quality of Service) úrovně.

![Image from original document](/api/files?path=context%2Fsin-control-iot%2Fincoming%2Fstudent-materials%2Fimages%2Fold-64-image-003.png)

- QoS 0 - zpráva odeslána bez potvrzení a není zaručeno doručení (at-most-once)

- QoS 1 - zpráva je doručena alespoň jednou (at-least-once)

- QoS 2 - zpráva je doručena právě jednou (exactly-once)

Odesílající si může zvolit.

Kromě QoS se nastavuje retain flag, že broker nemá zprávu hned zahodit, ale uložit, a poslat novým odběratelům topicu. Posílá se poslední uložená zpráva s příznakem retain. Dále lze specifikoval last will & testament, zpráva publikovaná po ztrátě spojení s klientem. Nakonec lze specifikovat keep alive. Pokud server nedostane včas PINGREQ, klienta odpojí.

MQTT umožňuje zabezpečení pomocí SSL. Bez jeho použití je komunikace zcela otevřená. Předepsané jsou porty 1883 (nešifrovaná komunikace), 8883 (SSL) a 8884 (šifrovaná a certifikovaná).

Broker lze propojit s jiným brokerem jako bridge, kdy spojí prostor jmen, nebo specifikuje filtraci nebo překlad topiců.

![Image from original document](/api/files?path=context%2Fsin-control-iot%2Fincoming%2Fstudent-materials%2Fimages%2Fold-64-image-004.png)

Doporučená architektura pro využití MQTT je Sensor-Controller-Actuator.
