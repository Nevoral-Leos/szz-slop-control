# SZZ Source Summaries

First-pass textual summaries for copied materials. These are not final oral answers; they are compact source maps so agents can choose the right deck without loading everything. For slide folders, prefer the local `incoming/slides/README.md` file first; it contains the per-file topic map that used to live mostly in this global overview.

## Shared

The official files under `shared/incoming/official/` define the exam universe: 62 SZZ topics, exam rules, and course-history context. They should be used for routing and scope, not for judging current readiness.

The old student-made `SZZ – NISY.html` export has been split into `student-materials` Markdown files under the relevant agent context folders. The manifest is `shared/incoming/student-materials/manifest.md`. It contains 67 old sections: 41 exact matches, 19 partial matches, 6 extra old topics, and 1 unmatched SDL topic. It directly covers 54 of the current 62 topics; current topics 14, 40-43, 54, 58, and 62 are not directly covered by this old document.

The PDF `shared/incoming/student-sources/avs_sui_upa_flp_msp_prl_tin-1.pdf` was compared against the old split for overlapping AVS/SUI/UPA/FLP/MSP/PRL/TIN material. Active student context keeps the more detailed source only; the comparison is recorded in `shared/incoming/student-source-selection.md`. Images are kept only for remaining old HTML sections that still reference them, with source mapping in `shared/incoming/student-materials/image-manifest.json`.

Study use: use these notes for quick wording, intuition, and missing worked explanations, but treat them as lower-priority than official topic routing and copied course materials. Always check each file's `Mapping status` and the source-selection manifest before relying on it: `partial` means the current question is broader or split differently; `extra-old-topic` means useful background only.

## AVS Architecture

Copied AVS lecture PDFs `AVS_01` to `AVS_13` are the main source for topics 1-5. Use them for superscalar CPU architecture, instruction scheduling/out-of-order execution, data/control hazards, branch prediction, memory consistency, virtual memory, SIMD/SIMT, UMA/NUMA, cache coherence, and OpenMP. The `exams/` folder adds repetition questions and historical exam wording.

Study use: build one oral skeleton per topic, then attach a small example: pipeline hazard for topic 1, consistency/reordering example for topic 2, SIMD/SIMT mapping for topic 3, false sharing/cache coherence for topic 4, OpenMP loop/task/synchronization example for topic 5.

## SUI AI ML

Copied SUI slides cover the core AI/ML topics 6-10 and SUI-owned topic 58. The strongest materials are search/local search/CSP/adversarial search, uncertain environments, ML basics, neural networks, reinforcement learning, sequences/language, and MLOps. Historical exams under `exams/` should be mined for phrasing and follow-up questions.

Study use: use SUI as the primary owner for generalization, generative/discriminative classification, NN training, CNN/RNN/transformers, search/CSP/games, and Bayesian networks. Use BAY(a) only to deepen topic 58 and generative-model examples.

## UPA Data Systems

Copied UPA slides cover topics 11-15. They include object and object-relational databases, NoSQL variants and trade-offs, XML/JSON support, semantic web/RDF/OWL, data understanding/preparation, and spatial DB/indexing material.

Study use: organize answers as comparisons: relational vs object/object-relational, relational vs NoSQL, ACID vs BASE, RDF triple graph vs XML/JSON document, kD/Grid/R-tree by partitioning strategy.

## FLP Functional Logic

Focused FLP copied decks:

- `Lambda kalkul.pdf`: use for topics 16-17.
- `FPR-FP-ESF-1_0.pdf`: functional programming and Haskell support for topic 18.
- `FPR-Logicke.pdf` and `FPR-LP-ESF-1_0.pdf`: Prolog, logic programming, unification, cut, and dynamic DB support for topics 19-20.
- `flp_all_2025.pdf`: long reference only; do not load whole file during normal answers.
- `derived/flp_all_2025-selected-pages.md`: compact page-note map for selected `flp_all_2025.pdf` ranges.

Candidate page ranges from `flp_all_2025.pdf`:

- Lambda calculus and reductions: pages 29-41, plus key summary/tasks on 47-48.
- Haskell basics, types, pattern matching, lists: pages 49-89.
- Haskell user-defined types and type classes: pages 91-121.
- Haskell actions and lazy IO: pages 131-144.
- Prolog basics, operational semantics, SLD, terms, arithmetic, unification: pages 303-338.
- Prolog lists and cut: pages 340-373.
- Prolog dynamic database and state-space search: pages 411-424, with dynamic clauses around 417-420.

Study use: make reductions explicit for topics 16-17; use tiny Haskell examples for topic 18; use query trace/backtracking/unification examples for topic 19; use `assert/retract`, `dynamic`, and state-space examples for topic 20. Start with the focused decks, then use `derived/flp_all_2025-selected-pages.md` before opening the long aggregate PDF.

## PRL Parallel Distributed

PRL is intentionally split:

- `current-2425/`: newer deck set for algorithms over sorting, matrices/vectors, and graphs. Treat these as the primary source for topics 21-23.
- `legacy/`: older 2023/2024 or PDA/PRL material. Use for synchronization, shared-memory issues, communicating systems, consensus, broadcast, and MPI details for topics 24-25.
- `notes/`: existing PRL notes for cross-checking.

Study use: do not blend old and new slide generations in a single source claim. Start with the current 2024/25 deck where it exists, then fill distributed-systems/synchronization gaps from legacy decks. The `legacy/README.md` file marks the folder policy explicitly.

## TIN Theoretical CS

Copied TIN lecture set `tin-pr01` to `tin-pr11` covers formal languages, Chomsky hierarchy, regular/context-free languages, automata, regex, Turing machines, undecidability, reductions, logic, and complexity.

Study use: every TIN answer should start with definitions, then a property/closure/decidability table, then a small example or proof skeleton. For topics 30-31, focus on reduction structure and class/hardness/completeness distinctions.

## MSP Statistics Stochastic

Copied MSP lectures cover probability/statistics topics and stochastic topics: Markov chains, MDPs, and randomized algorithms. Exam PDFs provide solved/vzor examples.

Study use: create a formula sheet and a verbal interpretation for each formula. For oral answers, state assumptions before formulas: distribution assumptions, independence, asymptotics, model assumptions in regression/ANOVA, and Markov property for chains/MDPs.

## SNT Simulation

`SNT.pdf` is the main reference for topics 38-39. Local project/example code is intentionally not kept in this context folder.

Study use: extract definitions for next-event simulation, activity scanning, continuous/combined simulation, event calendars, state variables, numerical methods, verification, and validation. Use student-material notes for the first learning skeleton and `SNT.pdf` for authoritative detail. No full SNT lecture slide deck or explicit exam-question set was found in `Done/SNT`.

## THE Game Theory

Copied THE lectures cover normal-form games, zero-sum games, Nash equilibrium algorithms, dynamic games, cooperative games/bargaining, repeated games, mechanism design, auctions, and repetition material. `otazky.txt` and the project PDF provide examples.

Study use: keep solution concepts separate: MNE/CE for non-cooperative games, repeated-game strategies and Folk theorem, core/imputation/Shapley for cooperative games, and public choice/voting mechanisms for topic 43.

## ZZN Data Mining

Copied ZZN PDFs cover preprocessing, data warehouses/OLAP, association rules, predictive modeling, clustering, outliers, biological data, nontraditional data, streams/time series, text mining, web mining, process mining, recommender systems, and opory.

Study use: group topics 44-46 and 62 around the data-mining pipeline: data understanding, preprocessing, model choice, evaluation, and domain-specific complications. Use UPA for data representation and SUI/SUR for classifier details.

## AGS Multiagent Systems

Copied AGS slides include newer and older lecture material, plus merged PDFs. They should cover rational/reactive/goal-driven agents, BDI and AgentSpeak/Jason, communication languages, FIPA-style platform architecture, conflict resolution, voting, and argumentation.

Study use: tie concepts to examples: BDI plan triggering, KQML/ACL message intent, FIPA services, voting paradox/manipulation, and argumentation as conflict resolution.

## SFC Soft Computing

Copied SFC slides include neural models, deep learning, CNN/RNN material, fuzzy systems, fuzzy control, and RL support. SFC owns topics 52-57, including nature-inspired optimization; EVO is used only as support for 56-57.

Study use: for each model family, answer in the same shape: architecture, learning/training, response/inference, typical use, and trap/comparison. For topics 56-57, summarize GA/GP/ACO/PSO from EVO support but frame them as SFC/nature-inspired optimization SZZ material.

## SIN Control IoT

SIN lecture slides from `Done/SIN/přednášky/` are copied under `sin-control-iot/incoming/slides/` and now cover the main gaps for topics 59-61: PLC/GRAFCET, DCS, SCADA, IoT/MQTT, CPS/Industry 4.0, expert control systems, fuzzy control, and RL in control. The SIN project `doc.pdf` remains as example/reference context. SFC `RL.pdf` is copied under `support-sfc/SFC-RL.pdf` for RL support only.

Study use: use SIN slides as primary source for topic wording and control framing. For topic 61, use `SIN07a-RL.pdf` first and SFC `SFC-RL.pdf` only to deepen RL concepts; SIN remains the primary owner.

## EVO Support

Copied EVO lectures cover natural computing, Monte Carlo/metropolis, evolutionary programming/strategies, genetic algorithms, genetic programming, differential evolution, ant colony algorithms, particle systems/PSO, statistics, development, multi-criteria optimization, and summary.

Support use: extract only what helps SFC topics 56-57: representation, fitness, selection, crossover, mutation, GP trees/programs, ACO pheromone/update loop, PSO velocity/position update, exploration/exploitation, convergence risks, parameter sensitivity.

## BAY Support

Copied BAY(a) slides cover generative models, graphical models, EM, conjugate priors, approximate inference, variational Bayes, and LDA.

Support use: for SUI topic 58, extract Bayesian-network factorization, conditional independence, exact inference vs approximate inference, and why inference becomes hard. For topic 7, use generative/discriminative comparison. For ZZN topic 46, use LDA/topic-model intuition if useful.

## SUR/POV Support

Copied SUR and POV materials cover Bayesian theory, EM-GMM, feature extraction, linear classifiers, NN/CNN/SVM, statistical speech recognition, Gaussian examples, computer vision slides, and exam notes.

Support use: strengthen SUI/ZZN/SFC answers with classifier assumptions, feature representation, evaluation metrics, EM-GMM intuition, SVM margin/kernel intuition, and CNN/vision examples.

## KKO Support

Copied KKO slides cover coding/compression and representation concepts. This is low-priority support for UPA/ZZN unless a topic naturally touches entropy, coding, compression, dictionaries, or representation efficiency.

Support use: add only small examples; do not expand into full KKO theory during SZZ unless asked.

## Immediate Next Indexing Work

1. Build topic-level summaries for AVS 1-5, SUI 6-10/58, UPA 11-15, FLP 16-20, PRL 21-25, TIN 26-31, MSP 32-37.
2. Build topic-level summaries for SIN 59-61 using the newly copied lecture slides.
3. For PRL, mark every claim as current 2024/25 vs legacy source until the old/new overlap is reconciled.
4. Add full SNT lecture decks or exam questions only if they become available; selected examples are already indexed.
