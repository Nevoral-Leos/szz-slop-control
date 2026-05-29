# SZZ Study System

Autorova poznámka: aplikace i kontexty jsou připravené s pomocí AI nad materiály staženými z předmětů, starým studentským exportem `SZZ – NISY.html` a dokumentem od Kocotoma. U překrytých studentských materiálů je ponechaná detailnější varianta.

Repo pro přípravu na SZZ: otázky, materiály, Copilot agenti, průběžný progress a lokální dashboard. Materiály jsou poskládané pro zde nakonfigurovanou specializaci; pro jiný obor uprav [config/topics.json](config/topics.json), routing agentů a kontextové manifesty přes [Update SZZ Questions](.github/prompts/update-szz-questions.prompt.md) nebo [szz-question-updates](.github/skills/szz-question-updates/SKILL.md).

## Kde co je

- Otázky a routing: [config/topics.json](config/topics.json)
- Materiály a kontexty agentů: [context/](context/)
- Progress a logy otázek: [progress/](progress/)
- Lokální dashboard: [progress-app/](progress-app/)
- Agenti: [.github/agents/](.github/agents/)
- Skills: [.github/skills/](.github/skills/)
- Prompty: [.github/prompts/](.github/prompts/)

## Skills

- [szz-study-session](.github/skills/szz-study-session/SKILL.md): učení, zkoušení, aktivní recall, shrnutí tématu.
- [szz-material-indexing](.github/skills/szz-material-indexing/SKILL.md): ingest, třídění a indexace materiálů.
- [szz-question-updates](.github/skills/szz-question-updates/SKILL.md): úpravy otázek, routingu, kontextů a progress logů.

## Jak upravit, přidat nebo změnit otázky

Použij prompt [Update SZZ Questions](.github/prompts/update-szz-questions.prompt.md) nebo skill [szz-question-updates](.github/skills/szz-question-updates/SKILL.md). Agentovi napiš, co se mění, nebo mu dej soubor s novým seznamem čísel a znění otázek. Když má jiný obor jiné číslování, agent podle toho přečísluje témata, progress složky, routing a kontextové mapování.

Při změně otázky se typicky musí upravit:

1. [config/topics.json](config/topics.json): znění otázky, `primaryAgent`, `primaryCourses`, `supportCourses` a odpovídající `topicIds` u agentů.
2. [.github/agents/](.github/agents/): popis dotčeného agenta, pokud se mění jeho rozsah; pokud nový obor potřebuje jinou specializaci, agent má raději přidat nového agenta než přepsat existujícího, který je dobrý pro jiné předměty.
3. [context/shared/incoming/student-materials/manifest.md](context/shared/incoming/student-materials/manifest.md): mapování starých SZZ sekcí, pokud se starý materiál nově vztahuje k jiné otázce.
4. [context/](context/): přesun nebo doplnění materiálů jen tehdy, když se mění routing nebo vlastník tématu.
5. [progress/progress.json](progress/progress.json) a [progress/questions/](progress/questions/): zachovat historii; při změně ID ji migrovat záměrně a označit.
6. [.github/instructions/szz-study.instructions.md](.github/instructions/szz-study.instructions.md), [context/material-index.md](context/material-index.md), [context/source-summaries.md](context/source-summaries.md) a [progress/questions/README.md](progress/questions/README.md): opravit pravidla, odkazy a souhrny, pokud se změnila struktura témat.

## Dashboard

Celý Copilot/multiagentní setup funguje trochu jako lokální RAG nad tímhle workspace: agenti mají přes routing a kontextové mapy přístup k otázkám, studentským kostrám, slajdům, zdrojovým PDF a průběžným logům. Lokální appka v [progress-app/](progress-app/) je nad tím hlavně řídicí panel: bere strukturovaná data z [config/topics.json](config/topics.json), stav učení z [progress/progress.json](progress/progress.json), materiálové mapy z [context/](context/) a Markdown historii z [progress/questions/](progress/questions/). Chat v ní není; Copilot agenti se používají přímo ve VS Code.

V dashboardu je základní seznam všech témat, filtry podle agenta/statusu/textu, fronta `K zopakování`, detail otázky se studijním Markdown podkladem, odkazy na zdrojové soubory, agent log, přímá editace `study.md`, tisk jedné nebo více otázek, editace confidence/statusu/review dat a přehled primárních i podpůrných agentů.

```bash
npm --prefix progress-app install
npm --prefix progress-app run dev
```

Pro běžné učení můžeš dashboard otevřít přímo ve VS Code přes vestavěný browser, například přes Command Palette příkaz `Simple Browser: Show`, a pustit v něm `http://localhost:6767`. Dashboard i odkazy na lokální Markdown/PDF/obrázky potom běží uvnitř VS Code nad stejným workspace.

Pro tisk otevři `http://localhost:6767` v normálním systémovém prohlížeči. Vestavěný browser ve VS Code neumí tisk spolehlivě; workflow tisku je ověřené ve Firefoxu.
