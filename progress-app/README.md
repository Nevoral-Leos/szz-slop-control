# SZZ Progress App

Lokální mini aplikace pro tracking SZZ přípravy. Čte `config/topics.json`, zapisuje `progress/progress.json` a zobrazuje per-topic agent logy ze `progress/questions/topic-XX/agent-log.md`.

## Spuštění

```bash
cd progress-app
npm install
npm run dev
```

Aplikace běží na `http://localhost:6767`.

## Co umí

- přehled všech 62 SZZ témat s filtrem podle agenta, statusu a textu
- `K zopakování` frontu pro nízkou confidence, slabá témata a prošlé `nextReview`
- otevření otázky na samostatné URL `#/topic/ID`
- agent view pro primární i podpůrné agenty včetně počtu materiálů v kontextu
- úpravu `confidence`, `status`, poznámek a review metadat
- automatické navýšení opakování a výpočet dalšího review při `Review +1`
- automaticky založený folder pro každé téma v `progress/questions/topic-XX/`
- čtení Markdown historie z `agent-log.md` přímo v detailu otázky
- žádný vestavěný chat, žádné ruční vkládání Q/A a žádný Claude/Copilot harness v appce

## Komunikace s agenty

Webová aplikace sama nevolá Copilota. Funguje jako lokální řídicí panel a reader agentích logů:

1. Vybereš otázku v seznamu. Otevře se její pracovní místnost na URL `#/topic/ID`.
2. Copilot ve VS Code používáš přímo s odpovídajícím SZZ agentem.
3. Agent po odpovědi, drillu nebo review appenduje stručný záznam do `progress/questions/topic-XX/agent-log.md`.
4. V appce klikneš na `Obnovit agent log` a historie se načte přímo ze souboru.

Tím pádem appka neřeší vlastní chat state, API klíče ani přepis odpovědí. Zdroj pravdy pro historii otázky je Markdown soubor v topic folderu.

## Agent Logy

Každé téma má folder:

```text
progress/questions/topic-NN/
```

Hlavní soubor je:

```text
progress/questions/topic-NN/agent-log.md
```

Agenti mají povolený `edit` tool a společný kontrakt v `../progress/questions/README.md`: po netriviální odpovědi nebo zkoušení appendují krátký Markdown záznam s promptem, výsledkem, follow-upy a progress návrhem. `progress.json` se mění jen tehdy, když explicitně nahlásíš confidence, completion, repetition nebo review výsledek.

Topic foldery a starter `agent-log.md` soubory server založí automaticky při načtení `/api/state`.

## API

```text
GET /api/state
GET /api/question-logs/:id
PATCH /api/progress/topics/:id
POST /api/progress/topics/:id/review
```

## Datové soubory

- `../config/topics.json`: témata, agenti, role a routing
- `../progress/progress.json`: stav učení, confidence, poznámky a review data
- `../progress/questions/topic-XX/agent-log.md`: historie odpovědí a review k otázce
- `../context/material-index.md`: manifest materiálů
- `../context/source-summaries.md`: textové mapy zdrojů

## Validace

```bash
npm run lint
npm run build
```

Progress app nepoužívá SQLite. Zůstává JSON/Markdown-first, aby se stav dal snadno číst a upravovat přímo ve workspace.
