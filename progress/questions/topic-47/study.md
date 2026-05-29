# Topic 47 Study Guide

- Otázka: Racionální umělý agent, reaktivní agent a agent řízený záměrem
- Primary agent: SZZ AGS Multiagent Systems
- Primary courses: AGS
- Support courses: SUI
- Generated from: studentské materiály + lokální mapy zdrojů v `context/`

## Zdrojové Odkazy

- Aktivní studentský soubor: [old-51--ags-racionalni-umely-agent-reaktivni-agent-a-agent-rizeny-zamerem.md](/#/topic/47?file=context%2Fags-multiagent-systems%2Fincoming%2Fstudent-materials%2Fold-51--ags-racionalni-umely-agent-reaktivni-agent-a-agent-rizeny-zamerem.md)
- Původní studentský zdroj: [SZZ – NISY.html](/#/topic/47?file=SZZ%20%E2%80%93%20NISY.html)
- Globální výběr studentských zdrojů: [student-source-selection.md](/#/topic/47?file=context%2Fshared%2Fincoming%2Fstudent-source-selection.md)
- Manifest studentských materiálů: [student-materials manifest](/#/topic/47?file=context%2Fshared%2Fincoming%2Fstudent-materials%2Fmanifest.md)

## Doplnění Z Lokálních Materiálů

- exact: Old rational/reactive/goal-driven agent question maps to current topic 47.

### Lokální README Mapy

- Source map: [context/ags-multiagent-systems/incoming/slides/README.md](/#/topic/47?file=context%2Fags-multiagent-systems%2Fincoming%2Fslides%2FREADME.md)

## Topic 47: Rational, Reactive, and Goal-Driven Agents

- [AGS_24_01_merged.pdf](/#/topic/47?file=context%2Fags-multiagent-systems%2Fincoming%2Fslides%2FAGS_24_01_merged.pdf): introduction to agent and multiagent systems.
- [AGS_merged.pdf](/#/topic/47?file=context%2Fags-multiagent-systems%2Fincoming%2Fslides%2FAGS_merged.pdf): broader merged deck; use as fallback if a specific lecture is missing.
- [AGS24_03.pdf](/#/topic/47?file=context%2Fags-multiagent-systems%2Fincoming%2Fslides%2FAGS24_03.pdf): formal logics for agent and multiagent systems; useful for rationality/intentional attitudes.


## Studentská Kostra

### Studentská kostra: old-51

Umělý agent – od slova “ten, který jedná”, obvykle v nějakém prostředí

- autonomní, samostatná jednotka, která je umístěná v prostředí a v něm jedná ve prospěch svého klienta

- agentní systém = agent + prostředí

- umělý agent = program + architektura

- vlastnosti (slabá agentnost):

- autonomní - jedná v prostředí bez přímého vlivu z okolí, má plnou kontrolu nad svým jednáním, pokud se jí nevzdá

- reaktivní - je schopen adekvátně a pohotově reagovat na změny prostředí

- proaktivní - je schopen ujmout se iniciativy a sám ovlivňovat prostředí za účelem dosažení svých cílů

- sociální - dokáže jednat ve skupině agentů, spolupracovat a řešit konflikty

- silná agentnost přidává: dočasně spojité chování, schopnost učit se, mobilitu, osobnost

- prostředí jsou: spojité/diskrétní, přístupné/nepřístupné (vnímá celé/část), statické/dynamické, deterministické/nedeterministické., epizodní/neepizodní (běh systému rozdělen na nezávislé části), strategické (MAS – multi-agent system)

Reaktivní agent

- Reaktivní robot (agent) nepotřebuje uchovávat model okolního světa, ale má reagovat, resp. chovat se podle aktuálního stavu světa, který vnímá svými senzory.

- Většinou nemá žádnou symbolickou reprezentaci prostředí a neprobíhají žádné vnitřní výpočty na základě této reprezentace.

- Jeho chování ve vysoce dynamickém prostředí může být efektivnější, než pokud by následoval předem sestavený plán.

- Na druhou stranu agent nemá zadání konkrétního cíle (podcíle) a nemusí nikdy dosáhnout cílů, pro které byl sestaven a které je možné dosáhnout.

- Reaktivní agent může mít také vnitřní stav, potom se akce vybírá nejen na základě vjemu ze senzorů, ale také podle stavu

- Po výběru akce se stav aktualizuje podle aktuálního vjemu a stavu

Plánování a racionální agenti

Existuje-li záměr, je třeba zvolit plán k jeho dosažení. Plánovač sestavuje plán jako uspořádanou sekvenci akcí, která je za známých výchozích podmínek schopna zabezpečit splnění daného cíle. Plánování je jen jedním z funkčních modulů agenta. V některých případech je plánování vynecháno a k záměrům je vybírán plán z předem sestavených plánů (knihovna plánu) – někdy nazýváno jako reaktivní plánování.

Praktické usuzování

Co se má udělat, aby se něco stalo pravdou (truth-making). Má dvě části:

- zvažování = volí se cíl, který má být dosažen. Výsledkem je záměr.

- plánování = Je nalezení akce, nebo sestavení plánu, který může dosáhnout záměru. Vykonávání plánu za účelem dosažení záměru je proaktivní jednání agenta

Záměr je akce, nebo stav prostředí, kterého agent míní dosáhnout. Závislý na jiných agentových mentálních stavech, jeho poznatcích a cílech. Trvá, pokud je záměr dosažen, agent je přesvědčen, že jej dosáhnout nelze, nebo není splněna jiná, explicitně uvedená podmínka.

Kognitivní (racionální) agent uchovává znalosti o prostředí a je schopný se během své existence učit. Jejich reprezentace prostředí se v čase mění. Vybírá akci, která maximalizuje jeho užitek/šanci na úspěch (která je v jeho nejlepším zájmu). Proaktivní agent je iniciativní vzhledem ke svým cílům Racionální agent v reálném prostředí by měl být schopen sledovat vhodnost existujícího plánu a případně jej modifikovat či zaměnit. Moderní metodou je již zmíněné reaktivní plánování, které využívají BDI systémy.

“Pokud má agent znalost, že některá z akcí, kterou je schopen vykonat, povede k cíli, potom ji vykoná.” - BDI (Belief-Desire-Intention) logika

Agent řízený záměrem

- Má nějaký záměr, musí umět sestavit plán k jeho dosažení

- Plánovač sestavuje plán jako posloupnost akcí, která ze je známých počátečních podmínek schopna zabezpečit splnění cíle

- Někdy agent nemá plánovač, ale pouze vybírá z knihovny předem sestavených plánů (zjednodušení agenta)

- Agent provádí praktické usuzování (teoretické usuzování vyústí ve znalost, praktické v činnost)

- Tento agent může být nahlížen jako intenční systém - jeho záměrem je sledovat nějaký přetrvávající cíl

- Záměr je pro agenta zadání problému, agent potřebuje stanovit jak ho dosáhnout

- Agent si ukládá info o úspěšnosti pokusů o dosažení záměrů

- Agent věří, že je možné záměr splnit

Realizace agentů

Vrstvené architektury (obr. vlevo) se využívají k praktické realizaci agentů. Každá vrstva představuje vzor chování (dekompozice podle chování) nebo funkční modul (dekompozice podle funkce). Vrstvy jsou propojeny a komunikují předáváním zpráv. Vrstvit lze horizontálně i vertikálně. Realizuje se situovanými automaty.

Subsumpční architektura (obr. vpravo) – vyšší vrstvy mohou zahrnovat nižší vrstvy a využívat je. Například, robotova nejnižší vrstva by mohla být "avoid an object". Druhá vrstva by mohla být "wander around", která by pak běžela pod třetí vrstvou, "explore the world". Vyšší vrstvy současně mají prioritu nad nižšími vrstvami a mohou je overridenout.

![Image from original document](/api/files?path=context%2Fags-multiagent-systems%2Fincoming%2Fstudent-materials%2Fimages%2Fold-51-image-001.png)

![Image from original document](/api/files?path=context%2Fags-multiagent-systems%2Fincoming%2Fstudent-materials%2Fimages%2Fold-51-image-002.png)

Situované automaty Jednoduché konečné automaty se senzory z venku, stavy s přechody na základě vnitřního stavu a podnětu z venku, zpětnou vazbou a logikou pro výběr akce na základě stavu.
