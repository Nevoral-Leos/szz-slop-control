---
description: "Shared conventions for SZZ study materials, progress files, topic summaries, and agent context folders."
applyTo: "**"
---

# SZZ Study Conventions

- Treat this workspace as preparation for an oral SZZ discussion with 1 minute of preparation.
- Keep subject context separated under `context/<agent>/incoming/` unless the material is genuinely shared.
- Use `README.md`, `config/topics.json`, `context/material-index.md`, and `context/source-summaries.md` as the compact source of truth for routing and context-window discipline.
- When a material folder has a local `README.md` such as `incoming/slides/README.md`, read it before opening raw PDFs; it is the local map of which deck supports which topic.
- In `progress/questions/topic-NN/`, treat `study.md` as the generated study skeleton shown in the dashboard and `agent-log.md` as the append-only session history.
- Use `node scripts/generate-study-guides.mjs` only to regenerate all topic `study.md` skeletons after material-map, student-material, or source-routing changes; it overwrites generated study files, so do not run it during ordinary Q&A, drills, or when preserving manual dashboard edits.
- Use `progress/questions/README.md` for the per-topic agent log contract.
- Prefer local course material over generic knowledge. If local material is missing, state the gap.
- Treat BAY(a), EVO, KKO, POV(a), and SUR as support-only material sources, not as primary SZZ topic owners.
- Do not infer current readiness from historic grades.
- For normal study answers, include `Scope`, `Minute Prep`, `Deep Answer`, `Connections`, `Exam Traps`, and `Drill` when useful.
- Keep long answers split into exam-sized pieces: one-minute skeleton first, deeper explanation second, drills last.
- Start from the topic id, primary agent, support courses, and targeted local context; do not load broad PDFs or whole directories unless the user explicitly asks for indexing.
- Treat old student notes as secondary context: useful for wording and intuition, but not stronger than current official topics or local course slides.
- Keep `progress/questions/topic-NN/agent-log.md` focused on session history: prompt, answer/result, and drill/follow-up notes.
- Dashboard readiness data lives in `progress/progress.json` and is changed only for explicit dashboard progress update requests.
