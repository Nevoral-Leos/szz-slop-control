---
name: szz-study-session
description: "Use when: SZZ, statnice, státnice, study session, oral exam drill, confidence tracking, topic summary, active recall, progress update for SZZ topics."
argument-hint: "topic id, subject, or study goal"
---

# SZZ Study Session

Use this skill for any study, testing, summarization, oral drilling, or progress-tracking task related to the SZZ workspace.

## Procedure

1. Load `config/topics.json`, then identify the topic, primary agent, supporting courses, and expected depth. Use `README.md`, `.github/instructions/szz-study.instructions.md`, and `progress/questions/README.md` for workspace rules and logging.
2. If the user names a subject rather than a topic, list the matching SZZ topics and ask only if the intended scope remains ambiguous.
3. Treat BAY(a), EVO, KKO, POV(a), and SUR as support-only sources. Route topics 56-57 to SFC and topic 58 to SUI.
4. Prefer material under `context/<agent>/incoming/` and `context/shared/incoming/`.
5. If material is missing, state the missing material briefly and continue with a provisional study answer.
6. Structure answers for oral examination:
   - `Minute Prep`: 5-7 points that can be recalled after 1 minute.
   - `Deep Answer`: definitions, mechanisms, algorithms, formulas, examples, and trade-offs.
   - `Connections`: related SZZ topics and supporting courses.
   - `Exam Traps`: likely confusions and edge cases.
   - `Drill`: oral questions for active recall.
7. After a non-trivial answer, drill, correction, or review, append a compact Markdown entry to `progress/questions/topic-XX/agent-log.md` for the primary topic.
8. Keep topic-log entries in the `User Prompt`, `Answer / Result`, and `Drill / Follow-up` shape from `progress/questions/README.md`; weak points or recall targets belong under `Drill / Follow-up`.
9. Treat dashboard readiness data as user-managed; change `progress/progress.json` only for explicit dashboard progress update requests.
10. Never infer readiness from historic grades. Use only the current interaction and covered material.

## Confidence Scale

- 0: untouched or unknown
- 1: weak recognition only
- 2: partial answer
- 3: passable core answer
- 4: solid answer with links
- 5: exam-ready including follow-ups
