# SZZ Context Folders

Každý agent má vlastní složku `context/<agent>/incoming/`. Do ní patří PDF, slidy, skripta, otázky, vlastní poznámky, vypracované odpovědi a taháky pro daný předmět.

První ingest materiálů je zapsaný v `context/material-index.md`. Krátké textové mapy zdrojů jsou v `context/source-summaries.md`.

Starý studentský dokument `SZZ – NISY.html` je rozdělený po otázkách do `student-materials` složek příslušných agentů. Centrální mapping je v `shared/incoming/student-materials/manifest.md`.

PDF `shared/incoming/student-sources/avs_sui_upa_flp_msp_prl_tin-1.pdf` je porovnané se starým studentským exportem. Pro překryté otázky je aktivní jen detailnější vypracování; výběr je v `shared/incoming/student-source-selection.md`.

## Pravidla ukládání

- Nemíchat celé předměty dohromady, pokud nejde o skutečně společný materiál.
- Materiály pro více předmětů dej do `context/shared/incoming/` a v názvu ponech předmět nebo původ.
- Staré studentské materiály označ jako sekundární kontext a uveď mapping na aktuální topic ID, pokud se staré a nové otázky liší.
- Preferuj originální PDF/slidy plus vlastní shrnutí v Markdownu.
- Pokud je materiál jen podpůrný, dej ho k podpůrnému agentovi a primární agent si na něj bude odkazovat přes konfiguraci.
- BAY(a), EVO, KKO, POV(a) a SUR jsou podpůrné zdroje; jejich složky nemají samy vlastnit SZZ progress.
- Vybrané celé slajdy z `Done/<predmet>/Přednášky` kopíruj do kontextu agenta; místo šetřit nemusíme.
- Stránkové výřezy dělej jen u dlouhých agregátů nebo míchaných souborů. Plný originál nech dostupný jako referenci a k výběru udělej textové shrnutí.
- PRL materiály drž odděleně podle generace/zdroje, hlavně nové 2024/25 slajdy vs starší PDA/PRL decky.
- Do indexace později půjde jen obsah pod `context/**/incoming/` a explicitně vybrané zdroje zapsané do `context/material-index.md` nebo `context/source-summaries.md`.

## Složky

| Složka                                  | Agent                                                                   |
| --------------------------------------- | ----------------------------------------------------------------------- |
| `shared/incoming`                       | společná pravidla, oficiální okruhy, obecné taháky                      |
| `avs-hpc-architecture/incoming`         | AVS architektury a paralelismus HW/SW                                   |
| `sui-ai-ml/incoming`                    | SUI AI, hledání, ML, neural networks, Bayesovské sítě jako SZZ téma 58  |
| `upa-data-systems/incoming`             | UPA databáze, RDF/OWL, NoSQL, spatial DB                                |
| `zzn-data-mining/incoming`              | ZZN data mining, klasifikace, clustering, text, proudy                  |
| `flp-functional-logic/incoming`         | FLP lambda, Haskell, Prolog                                             |
| `prl-parallel-distributed/incoming`     | PRL paralelní a distribuované algoritmy                                 |
| `tin-theoretical-cs/incoming`           | TIN automaty, jazyky, složitost                                         |
| `msp-statistics-stochastic/incoming`    | MSP pravděpodobnost, statistika, Markov, randomizace                    |
| `snt-simulation/incoming`               | SNT simulace a modelování                                               |
| `the-game-theory/incoming`              | THE teorie her                                                          |
| `ags-multiagent-systems/incoming`       | AGS agentní a multiagentní systémy                                      |
| `sfc-soft-computing/incoming`           | SFC soft computing, fuzzy, neural nets, SZZ témata 56-57 s podporou EVO |
| `sin-control-iot/incoming`              | SIN řídicí systémy, IoT, MQTT                                           |
| `bay-bayesian-models/incoming`          | podpůrný BAY(a) kontext pro Bayesovské modely a inferenci               |
| `evo-evolutionary-computation/incoming` | podpůrný EVO kontext pro evoluční a přírodou inspirované algoritmy      |
| `sur-recognition-vision/incoming`       | SUR/POV rozpoznávání a počítačové vidění                                |
| `kko-coding-compression/incoming`       | KKO kódování a komprese jako podpůrný kontext                           |
