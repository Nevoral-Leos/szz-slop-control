# Old SZZ 54: AGS - Abstraktní agentní architektura FIPA, její struktura a funkčnost.

## Import Metadata

- Source: `SZZ – NISY.html`
- Source type: old student-made Google Docs export, not official current topic wording
- Old section: 54
- Old course label: AGS
- Mapping status: exact
- Primary/current agent context: szz-ags-multiagent-systems
- Current topic IDs: 50
- Related topic IDs: none
- Mapping note: Old FIPA architecture question maps to current topic 50.

## Current Topic Mapping

- 50: Abstraktní architektura agentního systému podle standardů FIPA

## Related Current Topics

- None.

## Imported Student Notes

FIPA Abstraktní Architektura (The Foundation for Intelligent Physical Agents)

Jedná se o základní kámen pro všechny ostatní normy. Identifikuje důležité části systému, které musí být přítomny a definuje jejich vztahy a sémantiku. Zaměřuje se na komunikaci mezi heterogenními agenty. Je velmi obecná, zcela nezávislá na implementačním prostředí. Využívá návrhové vzory, UML. Skládá se ze 3 částí:

- Stručný textový popis architektury

- Seznam povinných a volitelných komponent agentního systému

- UML diagramy popisující vztahy mezi komponentami

![Image from original document](images/old-54-image-001.png)

Service Directory: Slouží pro vyhledávání služeb, které platforma poskytuje. Může se jednat jak o služby platformy, tak o služby zaregistrované od agentů.

Agent Directory: Udržuje informace o registrovaných agentech, resp. o jejich vstupních bodech. Agentní komunikační jazyk (ACL): Jazyk a jeho implementace v platformě pro interakce agentů.

Agent je autonomní výpočetní proces komunikující pomocí ACL. Má unikátní jméno (agent-name) (rozvinuto v normě AID - Agentní identifikátor). Norma se zabývá pouze jeho vnějšími projevy – zasíláním zpráv (vnitřní architekturou ne). Pro podporu chodu agentů jsou přítomny služby.

Služba je abstrakce pro podpůrné prostředky běhu agentů. Může být implementována jako agent, avšak nesmí odmítnout autorizovaný požadavek – má tedy méně autonomie než běžný agent.

Stejně jako agent musí mít jedinečné jméno. Při spuštění agent obdrží „Service Root“ – službu, kterou agent potřebuje ke své funkci.

Standardní služby v systému

Norma definuje, jaké služby musí být v každém agentním systému přítomny. Dále definuje operace, které musí služby poskytovat a za jakých podmínek – podrobněji definováno v navazující normě (AMS, viz dále).

- Agent Directory Service (ADS) udržuje seznam agentů. O každém agentovi obsahuje záznam (Agent Directory Entry), který musí obsahovat minimálně jméno a seznam „Agent Locators“ – popis, jak agenta kontaktovat. Umožňuje registraci, editaci / mazání záznamů a vyhledávání.

- Service Directory Service (SDS) je obdobná ADS, pro vyhledávání ostatních služeb. Obsahuje signatury služeb (obdoba Agent Locatoru). Info: typ služby, unikátní jméno, signatura a její typ, adresa služby

- Encoding Service (ES) kóduje a dekóduje zprávy do/ze zvoleného formátu

- Message Transport Service (MTS) poskytuje operace pro zasílání a přijímání zpráv mezi agenty zvolenou metodou

Agent Management Specification (AMS) je norma, která detailně řeší jak má vypadat prostředí, ve kterém jsou agenti spouštěni. Zpřesňuje a doplňuje abstraktní architekturu. Zavádí pojmy: platforma, AID (agent ID), DF (directory faciliator), AMS (agent management system), životní cyklus agenta. Součástí je ontologie pro agent management (AM) - detailně popisuje protokol pro všechny operace komunikace s DF a AMS.

Platforma (Agent Platform) představuje fyzické prostředí, ve kterém je agent spuštěn. Sestává se z: hardware, operačního systému, pomocného software, FIPA komponent (DF, AMS, MTS).

Agentní identifikátor (AID) je dvojice parametr/hodnota, zápis podobný JSONu (vnořená struktura). Parametry jsou name, addresses a resolvers.

Zprávy zasílané mezi agenty jsou vyjadřovány v ACL. Obsahují: odesílatele, 0-n příjemců (0=multicast), obsah (v “obsahovém jazyku”)

Agent Management System (AMS) je povinná část každé platformy (v každé platformě musí být právě jeden AMS - i v případě že platforma je distribuovaná). Slouží ke správě agentů - všichni agenti přítomní na platformě musí být u AMS zaregistrováni. Poskytuje službu "bílých stránek" - umožňuje vyhledávání agentů podle AIDa měnění jejich stavu.

Directory Faciliator (DF) je nepovinná část platformy. Poskytuje službu "žlutých stránek" - vyhledávání agentů podle nabízených služeb. Na jedné platformě může být libovolný počet DF, které mohou tvořit hierarchickou strukturu. Autorizovaným agentům poskytuje 4 základní operace – register, deregister, modify, search.

JADE (Java Agent DEvelopment framework) je middleware pro podporu tvorby agentních systémů komunikujících metodou peer to peer podle standardů FIPA v jazyce Java. Skládá se z: runtime environment, knihovny tříd a GUI nástroje. Poskytuje prostředky pro mobilitu agentů a jejich migraci mezi platformami. V rámci platformy probíhá posílání zpráv efektivně, pomocí Java objektů, mezi platformami se využívá serializace do textových řetězců.

Struktura platformy ve FIPA:

![Image from original document](images/old-54-image-002.png)
