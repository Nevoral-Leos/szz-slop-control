# Old SZZ 53: AGS - Syntaxe a sémantika agentních komunikačních jazyků KQML a ACL.

## Import Metadata

- Source: `SZZ – NISY.html`
- Source type: old student-made Google Docs export, not official current topic wording
- Old section: 53
- Old course label: AGS
- Mapping status: exact
- Primary/current agent context: szz-ags-multiagent-systems
- Current topic IDs: 49
- Related topic IDs: none
- Mapping note: Old KQML/ACL question maps to current topic 49.

## Current Topic Mapping

- 49: Syntaxe a sémantika agentních komunikačních jazyků KQML a ACL

## Related Current Topics

- None.

## Imported Student Notes

Důvody ke komunikaci v MAS (multi-agentních systémech): dotazování (agent se táže jiného agenta ohledně informací), hledání informace (agenti po informaci pátrají společně), přesvědčování, vyjednávání (společná výměna prostředků za účelem maximalizování zisku pro všechny), porada (snaha řešení společného problému), eristický dialog (hádka, účelem je dosažení svého záměru)

Řečový akt - pokud je něco řečeno, pak je nebo bude vykonán akt ve smyslu působení na okolí.

- Prelacutionary act. Efekt tohoto aktu je externí vůči čtenáři/posluchači, má za následek přimět někoho provést něco. Jedná se zejména o přesvědčování, vysvětlování, inspiraci, zastrašování apod.

- Illocutionary act. Vyřčením tohoto typu aktu je provedena akce. Může se jednat o konstatování, prohlášení, dotazování, slib apod.

- Komunikace mezi agenty je založena na řečových aktech.

- Standardem je jazyk ACL, který vychází z KQML.

KQML (Knowledge Query and Manipulation Language)

- Jazyk a protokol pro výměnu informací a znalostí mezi inteligentními systémy.

- Řečový akt má svůj typ: dán parametrem, určuje, jak má zpráva ovlivnit příjemce.

- Podporuje komunikaci přes zprostředkovatele komunikace (communication facilitator).

Syntaxe KQML - podobná syntaxi jazyka LISP

( Identifikátor { : Identifikátor Hodnota}* )

(inform ←------------- typ zprávy

:sender (agent-identifier:name i)

:receiver (agent-identifier:name j)

:content "weather(today, raining)"

:language Prolog

)

Kategorie typů zpráv

- Informační typy zpráv: tell, deny, untell.

- Práce s virtuální bází znalostí: insert, delete, …

- „Odpovědi“: error, sorry.

- Dotazy: ask-if, ask-about, evaluate, ...

- Proud zpráv: stream-about, stream-all, eos.

- Typy zpráv pro řízení sítě: forward, broadcast, pipe, …

Virtuální báze znalostí

- Virtuální báze znalostí (Virtual Knowledge Base, VKB) se v KQML modelu předpokládá u všech agentů, kteří spolu komunikují.

- Obsahuje deklarace agentových cílů a představ. Během komunikace se VKB mění.

- Existují typy zpráv, které přímo manipulují s VKB příjemce (insert, delete).

Přímá komunikace

- Informace zasílané agentem jsou pravdivé ve VKB tohoto agenta.

- Agenti předáváním zpráv ovlivňují stav svých VKB (cílů a představ).

![Image from original document](images/old-53-image-001.png)

Nepřímá komunikace (zprostředkovaná)

Agent s rolí zprostředkovatele komunikace má v KQML modelu následující úkoly:

- Uchovávat databázi adres agentů v systému.

- Spravovat registr služeb (přijímat, uchovávat a rušit) poskytovaných agenty.

- Řídit komunikaci, předávat, směrovat zprávy apod.

Agent ve zprávě požaduje zpracování služby nebo nalezení vhodného agenta/agentů, který je schopen služby zpracovat. Pro komunikaci se zprostředkovatelem jsou vyhrazeny zprávy typu:

- brooker-one (brooker-all) - zprostředkovatel předá žádost vhodnému agentu a sdělí výsledek úlohy žadateli.

- recommend-one (recommend-all) – v tomto případě zprostředkovatel předá žádost s odkazem na žadatele. Agent, který žádost zpracoval, předá její výsledek přímo žadateli (bez dalšího zapojení zprostředkovatele).

- recruit-one (recruit-all) – jedná se pouze o žádost na nalezení vhodného agenta (zpracování služby je na žadateli – zprostředkovatel plní pouze funkci „zlatých stránek“).

Položky zprávy KQML

![Image from original document](images/old-53-image-002.png)

Některé z typů řečových aktů mají spíše charakter operací s virtuální bází znalostí, nebo komunikačními kanály. KQML postrádá formální specifikaci jednotlivých typů zpráv. Některé typy zpráv se ukázaly být nedůležité, jiné naopak přibyly v následnících tohoto jazyka.

ACL (Agent Communication Language) vychází z KQML. Snaží se odstranit nedostatky svého předchůdce. Syntaxe je obdobná KQML. Má formálně stanovenou sémantiků jednotlivých typů zpráv a je součástí specifikace FIPA.

Položky zprávy ACL (tečky u KQML zpráv, performative = KQML force)

![Image from original document](images/old-53-image-003.png)

Typy zpráv (komunikační akty)

Předávání informací a žádosti o ně:

- Confirm, Disconfirm, Inform [If/Ref], Cancel, Query, Subscribe

Vyjednávání, řízení akcí, informování o chybách:

- Accept/Reject Proposal, Agree, Refuse, Failure, Propose, Request

- Jediný povinný typ v ACL: Not Understood - Agent nerozuměl předchozí zprávě

Ontologie je sdílený koncept během komunikace. Epistemologie pojednává o znalosti, ontologie pojednává o konkrétním objektu. Ontologie je vytvořena a sdílena mezi agenty při komunikaci a popisuje kontext rozhovoru. Dnes je nejznámějším prostředkem pro definici ontologií jazyk OWL, nástrojem pak pOWL.

Interakční protokol: Kontraktní síť

![Image from original document](images/old-53-image-004.png)

Možno přidat iteraci -- iniciátor opakuje výzvu k podání návrhů CFP (Call for proposal)

Debata o vykonání služby, podobá se vysílání. Požadavek na službu vyslán iniciátorem, část agentů zareaguje tím, že navrhne cenu za vykonání služby. Iniciátor informuje agenty na jejichž požadavky přistoupil a navrhne jim cenu. Část agentů s cenou souhlasí, ostatní odmítnou. Po vykonání je iniciátor agenty informován o výsledku. Dalšími protokoly jsou např. Anglická dražba (cena je podhodnocena a nabídky cenu zvyšují) nebo Holandská dražba (nadhodnocena, první nabídka aukci vyhrává).
