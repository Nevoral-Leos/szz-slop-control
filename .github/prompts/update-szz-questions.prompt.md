---
description: "Use when: changing SZZ question wording, topic ownership, support courses, routing, or context mapping."
name: "Update SZZ Questions"
argument-hint: "Describe the topic/question changes to apply"
agent: "agent"
---

You are updating the SZZ question system. Keep the change scoped, preserve existing study progress where possible, and make config, context, agents, and validation agree.

Use the companion workflow skill: [szz-question-updates](../skills/szz-question-updates/SKILL.md).

User change request:

```text
${input:changeRequest:Describe the topic/question changes}
```

Before editing, read these source-of-truth files:

- [topics.json](../../config/topics.json)
- [README.md](../../README.md)
- [szz-study.instructions.md](../instructions/szz-study.instructions.md)
- [material-index.md](../../context/material-index.md)
- [source-summaries.md](../../context/source-summaries.md)
- [progress questions README](../../progress/questions/README.md)
- [student-materials manifest](../../context/shared/incoming/student-materials/manifest.md)

Apply this workflow:

1. Identify every affected current topic ID, old SZZ section, primary agent, primary course, and support course. If the user provides a file with a numbered question list, treat it as enough input to renumber the system and propagate the new numbering through topics, progress folders, logs, routing, and context manifests.
2. Update [topics.json](../../config/topics.json) first. Keep each topic's `primaryAgent`, `primaryCourses`, and `supportCourses` consistent with the matching agent entry. Keep support-only courses out of `primaryExamCourses` and out of topic ownership.
3. If topic ownership changes, update the affected agent entries in `topics.json`, the relevant `.github/agents/*.agent.md` descriptions, [szz-study.instructions.md](../instructions/szz-study.instructions.md), [material-index.md](../../context/material-index.md), and [source-summaries.md](../../context/source-summaries.md) when those files mention the old ownership or support role. If the new subject area does not fit an existing specialist cleanly, add a new agent instead of replacing a useful existing agent for another course.
4. Keep progress history stable. If a topic ID remains the same, keep its [progress.json](../../progress/progress.json) entry and [agent-log.md](../../progress/questions) history. If a topic ID is added, removed, or moved, update progress and log paths deliberately, preserving useful history and marking migrated logs clearly.
5. Move or copy context only when routing requires it. Official/current course material has priority over old student notes. Old `SZZ – NISY.html` sections are secondary context; if an old section's mapping changes, update [manifest.md](../../context/shared/incoming/student-materials/manifest.md) and move the relevant `old-XX--*.md` file under the new primary agent's `incoming/student-materials/` folder.
6. Keep old SZZ images beside their text. Each split Markdown file should reference images as `images/<file>`. If an old section file moves, move its local `images/` files with it and update [image-manifest.json](../../context/shared/incoming/student-materials/image-manifest.json).
7. Do not add thesis material as a support source unless the user explicitly changes the source policy. Support-only sources are BAY(a), EVO, KKO, POV(a), and SUR.

Validate before finishing. Validation is the agent's responsibility; do not hand the checklist back to the user unless a decision is genuinely needed:

- Run JSON validation for `config/topics.json`, `progress/progress.json`, and `context/shared/incoming/student-materials/image-manifest.json`.
- Check that every topic `primaryAgent` exists and every agent `topicIds` list matches the topics assigned to it.
- Search for stale old course names, old topic names, moved paths, broken image links, and accidental thesis-material references.
- If the progress app consumes the changed data, run `npm --prefix progress-app run lint` and `npm --prefix progress-app run build`.

Finish with a concise summary of the question changes, files updated, moved context, and validation results.
