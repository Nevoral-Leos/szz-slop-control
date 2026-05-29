---
name: szz-question-updates
description: "Use when changing SZZ questions, topic wording, topic IDs, primary agents, support courses, old SZZ mappings, context folders, progress logs, or question routing."
argument-hint: "Describe the question/config/context change"
---

# SZZ Question Updates

Use this skill when a user asks to add, remove, rename, reorder, split, merge, or reroute SZZ questions.

## Procedure

1. Read `config/topics.json`, `README.md`, `.github/instructions/szz-study.instructions.md`, `context/material-index.md`, `context/source-summaries.md`, `progress/questions/README.md`, and `context/shared/incoming/student-materials/manifest.md`.
2. Identify affected topic IDs, old SZZ sections, primary agent, primary course, support courses, progress log, and context folder. If the user provides a file with a new numbered question list, use it as the renumbering source of truth and propagate the new numbering through topics, progress folders, logs, routing, and context manifests.
3. Update `config/topics.json` first. Keep topic `primaryAgent` values aligned with agent `topicIds`, and keep support-only courses out of primary ownership.
4. If ownership or scope changes, update affected `.github/agents/*.agent.md`, `.github/instructions/szz-study.instructions.md`, `context/material-index.md`, and `context/source-summaries.md`.
5. When a new specialization or subject area does not fit an existing specialist cleanly, add a new agent instead of overwriting an existing good specialist. Preserve useful existing agents for their original courses unless the user explicitly asks to remove or merge them.
6. Preserve `progress/progress.json` and `progress/questions/topic-XX/agent-log.md` history when topic IDs stay stable. If IDs move, migrate deliberately and mark the log history.
7. Move old `SZZ – NISY.html` split Markdown only when routing changes. Keep each file's local `images/` folder with the text and update `context/shared/incoming/student-materials/image-manifest.json`.
8. Do not add thesis material as a support source unless explicitly requested. Current support-only sources are BAY(a), EVO, KKO, POV(a), and SUR.

## Validation

The agent owns validation. Do not ask the user to manually check consistency unless a blocker requires their decision.

- Run JSON validation on `config/topics.json`, `progress/progress.json`, and `context/shared/incoming/student-materials/image-manifest.json`.
- Verify every topic's `primaryAgent` exists and every agent `topicIds` list matches assigned topics.
- Search for stale moved paths and broken Markdown image links.
- Run `npm --prefix progress-app run lint` and `npm --prefix progress-app run build` when changed data affects the app.
