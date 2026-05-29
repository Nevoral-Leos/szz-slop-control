# SZZ Per-Topic Question Logs

Each topic has its own folder:

```text
progress/questions/topic-NN/
```

The generated study file is `study.md`. It is the first thing shown in the progress app topic detail: a student-material skeleton enriched with links to source files and local material maps.

Regenerate all topic study files after material-map or student-material changes with:

```bash
node scripts/generate-study-guides.mjs
```

This rewrites every topic `study.md`. Agents should use it only when the intended task is to rebuild generated study skeletons from source maps/materials, not during normal answers, drills, or review sessions where manual dashboard edits should be preserved.

The main history file is `agent-log.md`. Copilot/SZZ agents append compact Markdown entries there after answers, drills, corrections, and review sessions. The progress app reads these files directly and does not provide a custom chat or manual Q/A entry harness.

## Logging Contract

After a non-trivial answer, drill, correction, or study review, append a compact entry to the primary topic log:

```md
## YYYY-MM-DD HH:mm - <agent name> - <mode>

### User Prompt

<short prompt or task summary>

### Answer / Result

<concise Markdown answer summary or link to the full response if it is already in chat>

### Drill / Follow-up

<questions asked, weak points, traps, or next recall target>
```

Rules:

- Keep log entries compact; do not paste huge source excerpts or full PDFs.
- Prefer appending over rewriting previous entries.
- If a support-only agent contributes, append to the primary topic folder and mark the mode as `support note`.
- Never store secrets, API keys, credentials, or private unrelated chat.
- Readiness tracking lives in the dashboard; topic logs stay focused on Q/A summaries and drill/follow-up notes.
- Dashboard progress data in `progress/progress.json` is changed only for explicit dashboard progress update requests.
