# SZZ Material Index

First-pass material index created from `/home/newyk/Documents/School/Done` on 2026-05-27. Updated on 2026-05-28 with the student-made `SZZ – NISY.html` split, the selected common-question PDF context, SIN lecture decks, and FLP selected-page notes.

This index records copied source groups, not every individual PDF page. Whole-file copying is the default. Page-level extraction is reserved for long aggregate decks and mixed decks, especially FLP and PRL.

## Global Rules

- Primary SZZ topic owners: AGS, AVS, FLP, MSP, PRL, SFC, SIN, SNT, SUI, THE, TIN, UPA, ZZN.
- Support-only sources: BAY(a), EVO, KKO, POV(a), SUR.
- Support-only sources do not own progress entries. They enrich primary-topic answers.
- Copied files live under `context/<agent>/incoming/`.
- Local `README.md` files inside material folders, especially `incoming/slides/README.md`, map individual decks to topics and should be checked before opening raw PDFs.
- Original source root is `/home/newyk/Documents/School/Done` unless stated otherwise.

## Shared Official Context

| Copied location             | Source path                                         | Type     | Coverage   | Summary                                               | Priority | Missing / next                                       |
| --------------------------- | --------------------------------------------------- | -------- | ---------- | ----------------------------------------------------- | -------- | ---------------------------------------------------- |
| `shared/incoming/official/` | `rd13-260402.pdf`, `sm2023-02.pdf`, `elindex_*.pdf` | official | all topics | SZZ topic list, exam rules, completed-course context. | high     | Keep updated if a newer official topic list appears. |

## Student SZZ Context

The root file `SZZ – NISY.html` was split into per-question Markdown on 2026-05-28. The PDF `context/shared/incoming/student-sources/avs_sui_upa_flp_msp_prl_tin-1.pdf` was then compared against overlapping split sections. Active student context keeps the more detailed variant, so use it as secondary context after current official topics and local course materials.

| Copied location                                                     | Source path                                            | Type                | Coverage                                     | Summary                                                                                                                         | Priority | Missing / next                                                                                      |
| ------------------------------------------------------------------- | ------------------------------------------------------ | ------------------- | -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- | -------- | --------------------------------------------------------------------------------------------------- |
| `shared/incoming/student-source-selection.md`                       | `avs_sui_upa_flp_msp_prl_tin-1.pdf`, `SZZ – NISY.html` | selection manifest  | AVS/SUI/UPA/FLP/MSP/PRL/TIN overlaps         | Records the detail comparison and which student source is active for each overlapping old split.                                | medium   | Use before assuming an `student-materials` file still contains the old HTML text.                   |
| `shared/incoming/student-sources/avs_sui_upa_flp_msp_prl_tin-1.pdf` | user-provided PDF                                      | student notes       | common AVS/SUI/UPA/FLP/MSP/PRL/TIN questions | More detailed common-question source from another specialization; extracted into active Markdown where selected.                | medium   | Treat as general supporting context, not as specialization-specific authority.                      |
| `shared/incoming/student-materials/manifest.md`                     | `SZZ – NISY.html`                                      | manifest            | 67 old sections                              | Mapping from old sections to current topic IDs, including match status and generated file paths.                                | medium   | Use with `student-source-selection.md` to see whether the active file was replaced by PDF text.     |
| `<agent>/incoming/student-materials/old-XX--*.md`                   | selected student source                                | student notes       | 54/62 current topics directly covered        | Routed Markdown notes; overlapping common topics contain the more detailed PDF text, while uncovered topics keep old HTML text. | medium   | Current topics not directly covered by student context: 14, 40-43, 54, 58, 62.                      |
| `<agent>/incoming/student-materials/images/`                        | image links embedded in `SZZ – NISY.html`              | local images        | 122 active images                            | Downloaded images stored beside the remaining old HTML split Markdown files that reference them.                                | medium   | Use `shared/incoming/student-materials/image-manifest.json` to trace original image URLs if needed. |
| `shared/incoming/student-materials/unmatched/`                      | `SZZ – NISY.html`                                      | unmatched old topic | old section 17                               | SDL algebra section outside the current 62-topic SZZ set.                                                                       | low      | Do not treat as a current SZZ topic unless explicitly asked.                                        |

## Primary Agents

### AVS Architecture

| Copied location                         | Source path                                          | Type    | Topic IDs | Summary                                                                                                                       | Priority | Missing / next                    |
| --------------------------------------- | ---------------------------------------------------- | ------- | --------- | ----------------------------------------------------------------------------------------------------------------------------- | -------- | --------------------------------- |
| `avs-hpc-architecture/incoming/slides/` | `Done/AVS/Přednášky/AVS_01.pdf` through `AVS_13.pdf` | primary | 1-5       | Main lecture deck set for CPU architecture, memory hierarchy, SIMD/SIMT, shared-memory systems, and OpenMP-style parallelism. | high     | Build topic summaries for 1-5.    |
| `avs-hpc-architecture/incoming/exams/`  | `Done/AVS/Zkouška matro/Merged_AVS.pdf`, `*.txt`     | example | 1-5       | Exam preparation material, older terms, repetition questions, and shortcuts.                                                  | high     | Extract oral follow-up questions. |

### SUI AI ML

| Copied location              | Source path                                         | Type    | Topic IDs | Summary                                                                                                                                    | Priority | Missing / next                                                            |
| ---------------------------- | --------------------------------------------------- | ------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------ | -------- | ------------------------------------------------------------------------- |
| `sui-ai-ml/incoming/slides/` | `Done/SUI/Přednášky/*.pdf`                          | primary | 6-10, 58  | Search, local search, uncertainty, CSP, adversarial search, ML basics, neural networks, reinforcement learning, MLOps, sequences/language. | high     | Add concise Bayesian-network treatment for topic 58 using BAY(a) support. |
| `sui-ai-ml/incoming/exams/`  | `Done/SUI/Zkousky/*.pdf`, `Done/SUI/Pulsemky/*.pdf` | example | 6-10      | Historical exams and midterm-style assignments.                                                                                            | medium   | Classify exam questions by topic.                                         |

### UPA Data Systems

| Copied location                     | Source path                | Type    | Topic IDs | Summary                                                                                                                   | Priority | Missing / next                                                    |
| ----------------------------------- | -------------------------- | ------- | --------- | ------------------------------------------------------------------------------------------------------------------------- | -------- | ----------------------------------------------------------------- |
| `upa-data-systems/incoming/slides/` | `Done/UPA/přednášky/*.pdf` | primary | 11-15     | Object/object-relational DBs, NoSQL, XML/JSON in DBs, semantic web, RDF/OWL, data understanding/preparation, spatial DBs. | high     | Extract examples for CAP, ACID/BASE, RDF/OWL and spatial indexes. |

### FLP Functional Logic

| Copied location                                                        | Source path                                                                                           | Type      | Topic IDs | Summary                                                                                                    | Priority | Missing / next                                                                       |
| ---------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- | --------- | --------- | ---------------------------------------------------------------------------------------------------------- | -------- | ------------------------------------------------------------------------------------ |
| `flp-functional-logic/incoming/slides/`                                | `Done/FLP/Přednášky/Lambda kalkul.pdf`, `FPR-FP-ESF-1_0.pdf`, `FPR-Logicke.pdf`, `FPR-LP-ESF-1_0.pdf` | primary   | 16-20     | Focused FLP materials for lambda calculus, functional programming, Haskell, logic programming, and Prolog. | high     | Build worked examples for reductions, lazy evaluation, unification, cut, dynamic DB. |
| `flp-functional-logic/incoming/reference/flp_all_2025.pdf`             | `Done/FLP/Přednášky/flp_all_2025.pdf`                                                                 | reference | 16-20     | Long aggregate FLP reference deck. Use selected page ranges only for normal indexing.                      | medium   | Do not index whole deck as primary text.                                             |
| `flp-functional-logic/incoming/derived/flp_all_2025-selected-pages.md` | `flp_all_2025.pdf` selected page ranges                                                               | summary   | 16-20     | Compact page-note map for lambda calculus, Haskell, Prolog, cut, dynamic DB, and state-space search.       | high     | Use this before opening the long aggregate PDF.                                      |

### PRL Parallel Distributed

| Copied location                                   | Source path                                                                                                                | Type    | Topic IDs | Summary                                                                                                      | Priority | Missing / next                                                 |
| ------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- | ------- | --------- | ------------------------------------------------------------------------------------------------------------ | -------- | -------------------------------------------------------------- |
| `prl-parallel-distributed/incoming/current-2425/` | `Done/PRL/Přednášky/2425_Razeni.pdf`, `2425_Matice.pdf`, `2425_Grafy.pdf`                                                  | primary | 21-23     | Newer 2024/25 decks for sorting/select/search-style parallel algorithms, matrices/vectors, graph algorithms. | high     | Build current-version summaries first.                         |
| `prl-parallel-distributed/incoming/legacy/`       | `Done/PRL/Přednášky/2324_PRL_edit12.pdf`, `PDA09_SyncShareMem_MNG.pdf`, `PRL11_DistSycnch2021.pdf`, `PRL11_Modely_MNG.pdf` | support | 21-25     | Older/legacy material covering architectures, synchronization, communicating systems, distributed consensus. | medium   | Keep labelled as legacy; use for missing details and examples. |
| `prl-parallel-distributed/incoming/notes/`        | `Done/PRL/PRL_-_poznamky.pdf`                                                                                              | summary | 21-25     | Existing PRL notes.                                                                                          | high     | Cross-check against current 2024/25 decks.                     |

### TIN Theoretical CS

| Copied location                       | Source path                                                      | Type    | Topic IDs | Summary                                                                                      | Priority | Missing / next                                             |
| ------------------------------------- | ---------------------------------------------------------------- | ------- | --------- | -------------------------------------------------------------------------------------------- | -------- | ---------------------------------------------------------- |
| `tin-theoretical-cs/incoming/slides/` | `Done/TIN/Přednášky/tin-pr01-rj1.pdf` through `tin-pr11-neu.pdf` | primary | 26-31     | Formal languages, automata, regex, Turing machines, decidability/undecidability, complexity. | high     | Build definition-first oral summaries and proof skeletons. |

### MSP Statistics Stochastic

| Copied location                              | Source path                    | Type    | Topic IDs | Summary                                                                      | Priority | Missing / next                                |
| -------------------------------------------- | ------------------------------ | ------- | --------- | ---------------------------------------------------------------------------- | -------- | --------------------------------------------- |
| `msp-statistics-stochastic/incoming/slides/` | `Done/MSP/Přednášky/*.pdf`     | primary | 32-37     | Probability/statistics lectures, Markov chains, MDPs, randomized algorithms. | high     | Build formula sheet and oral interpretations. |
| `msp-statistics-stochastic/incoming/exams/`  | `Done/MSP/Zkouška matro/*.pdf` | example | 32-37     | Solved/vzor exam material.                                                   | high     | Convert examples into drill questions.        |

### SNT Simulation

| Copied location                      | Source path        | Type              | Topic IDs | Summary                                                     | Priority | Missing / next                                                                |
| ------------------------------------ | ------------------ | ----------------- | --------- | ----------------------------------------------------------- | -------- | ----------------------------------------------------------------------------- |
| `snt-simulation/incoming/reference/` | `Done/SNT/SNT.pdf` | primary/reference | 38-39     | Main available SNT PDF for simulation methods and modeling. | medium   | No full lecture slide deck or explicit exam-question set was found in `Done`. |

### THE Game Theory

| Copied location                    | Source path                                                    | Type            | Topic IDs | Summary                                                                                                                                              | Priority | Missing / next                                                        |
| ---------------------------------- | -------------------------------------------------------------- | --------------- | --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | -------- | --------------------------------------------------------------------- |
| `the-game-theory/incoming/slides/` | `Done/THE/Přednášky/*.pdf`, `Done/THE/otazky.txt`, project PDF | primary/example | 40-43     | Normal-form games, zero-sum games, Nash algorithms, dynamic/repeated games, bargaining/cooperative games, mechanism design, auctions, public choice. | high     | Create calculation templates for MNE, Shapley/core, voting paradoxes. |

### ZZN Data Mining

| Copied location                    | Source path           | Type    | Topic IDs | Summary                                                                                                                                                                                      | Priority | Missing / next                                                         |
| ---------------------------------- | --------------------- | ------- | --------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- | ---------------------------------------------------------------------- |
| `zzn-data-mining/incoming/slides/` | `Done/ZZN/pdfs/*.pdf` | primary | 44-46, 62 | Preprocessing, association rules, prediction/classification, clustering, outliers, biological/nontraditional data, streams/time series, text/web/process/recommender mining, supports/opory. | high     | Build classification/clustering/text/nontraditional-data oral answers. |

### AGS Multiagent Systems

| Copied location                           | Source path                                                      | Type    | Topic IDs | Summary                                                                                                               | Priority | Missing / next                                       |
| ----------------------------------------- | ---------------------------------------------------------------- | ------- | --------- | --------------------------------------------------------------------------------------------------------------------- | -------- | ---------------------------------------------------- |
| `ags-multiagent-systems/incoming/slides/` | `Done/AGS/Přednášky/*`, `AGS_24_01_merged.pdf`, `AGS_merged.pdf` | primary | 47-51     | Agent concepts, BDI, AgentSpeak/Jason, communication, FIPA-style platforms, conflict resolution/voting/argumentation. | high     | Convert AgentSpeak/FIPA/KQML/ACL into oral examples. |

### SFC Soft Computing

| Copied location                       | Source path                                                      | Type    | Topic IDs         | Summary                                                                                         | Priority | Missing / next                                       |
| ------------------------------------- | ---------------------------------------------------------------- | ------- | ----------------- | ----------------------------------------------------------------------------------------------- | -------- | ---------------------------------------------------- |
| `sfc-soft-computing/incoming/slides/` | `Done/SFC/přednášky/SFC-*.pdf`, `SFC_24-25_merged.pdf`, `RL.pdf` | primary | 52-57, 61 support | Neural models, CNN/deep learning, recurrent networks, fuzzy systems, fuzzy control, RL support. | high     | Add SFC framing for GA/GP/ACO/PSO using EVO support. |

### SIN Control IoT

| Copied location                         | Source path                                         | Type              | Topic IDs | Summary                                                                                                                       | Priority | Missing / next                                        |
| --------------------------------------- | --------------------------------------------------- | ----------------- | --------- | ----------------------------------------------------------------------------------------------------------------------------- | -------- | ----------------------------------------------------- |
| `sin-control-iot/incoming/slides/`      | `Done/SIN/přednášky/*.pdf`                          | primary           | 59-61     | Full SIN lecture deck set for PLC, DCS, SCADA, IoT, MQTT, CPS/Industry 4.0, expert systems, fuzzy control, and RL in control. | high     | Build compact topic summaries for 59-61.              |
| `sin-control-iot/incoming/reference/`   | `Done/SIN/SIN-projekt/doc.pdf`                      | reference/example | 59-61     | Project documentation and example control-system context.                                                                     | low      | Use only as example context after lecture slides.     |
| `sin-control-iot/incoming/support-sfc/` | `context/sfc-soft-computing/incoming/slides/RL.pdf` | support           | 61        | SFC reinforcement-learning material copied as support for RL in control.                                                      | medium   | Keep SIN as primary owner; use SFC only to deepen RL. |

## Support Agents

### EVO Support

| Copied location                                 | Source path                | Type    | Supports          | Summary                                                                                                                                                                                            | Priority | Missing / next                                                         |
| ----------------------------------------------- | -------------------------- | ------- | ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- | ---------------------------------------------------------------------- |
| `evo-evolutionary-computation/incoming/slides/` | `Done/EVO/Přednášky/*.pdf` | support | SFC 56-57, MSP 37 | Natural computing, Monte Carlo, evolutionary programming/strategies, GA, GP, differential evolution, ACO, PSO/particle systems, statistics, development, multi-criteria optimization, EVO summary. | high     | Produce support summaries for GA/GP/ACO/PSO only; do not own progress. |

### BAY Support

| Copied location                        | Source path                | Type    | Supports              | Summary                                                                                                   | Priority | Missing / next                                                              |
| -------------------------------------- | -------------------------- | ------- | --------------------- | --------------------------------------------------------------------------------------------------------- | -------- | --------------------------------------------------------------------------- |
| `bay-bayesian-models/incoming/slides/` | `Done/BAY(a)/slides/*.pdf` | support | SUI 58, SUI 7, ZZN 46 | Generative models, graphical models, EM, conjugate priors, approximate inference, variational Bayes, LDA. | high     | Extract Bayesian network factorization/inference examples for SUI topic 58. |

### SUR/POV Support

| Copied location                           | Source path                                                         | Type    | Supports                   | Summary                                                                                                                                                 | Priority | Missing / next                                |
| ----------------------------------------- | ------------------------------------------------------------------- | ------- | -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- | --------------------------------------------- |
| `sur-recognition-vision/incoming/slides/` | `Done/SUR/*.pdf`, `Done/POV(a)/POV*.pdf`, `Done/POV(a)/zkousky.txt` | support | SUI 6-9, ZZN 44, SFC 52-54 | Pattern recognition, feature extraction, Gaussian/Bayesian classifiers, EM-GMM, linear classifiers, SVM, NN/CNN, computer vision slides and exam notes. | high     | Use as examples and model-comparison support. |

### KKO Support

| Copied location                           | Source path                                          | Type    | Supports                    | Summary                                                 | Priority | Missing / next                                              |
| ----------------------------------------- | ---------------------------------------------------- | ------- | --------------------------- | ------------------------------------------------------- | -------- | ----------------------------------------------------------- |
| `kko-coding-compression/incoming/slides/` | `Done/KKO/Přednášky/KKO-01.pdf` through `KKO-06.pdf` | support | UPA/ZZN data representation | Coding/compression basics and representation intuition. | low      | Use only when SZZ answer needs entropy/compression context. |

## Known Gaps

- SNT still has no full lecture slide deck or explicit exam-question set in `Done/SNT`; local project/example code was intentionally not kept in `context/`.
- Topic-level oral summaries are still useful next work for SIN 59-61, FLP 16-20, and SNT 38-39, but the source gaps above have been narrowed or resolved.
