---
name: szz-material-indexing
description: "Use when: indexing SZZ materials, ingesting PDFs, classifying course files, copying Done materials, building summaries, creating manifests for SZZ study agents."
argument-hint: "context folder or course code"
---

# SZZ Material Indexing

Use this skill when adding or organizing study materials for the SZZ agent system.

## Procedure

1. Inspect the target context folder under `context/<agent>/incoming/`.
2. Compare it with `README.md`, `.github/instructions/szz-study.instructions.md`, `context/material-index.md`, `context/source-summaries.md`, and `config/topics.json`.
3. Classify each material as one of:
   - `primary`: directly covers one or more SZZ topics for a primary SZZ agent.
   - `support`: useful cross-subject context.
   - `example`: exercises, projects, notebooks, solved tasks.
   - `noise`: implementation artifacts, generated files, irrelevant outputs.
4. Treat BAY(a), EVO, KKO, POV(a), and SUR as support-only sources even when they cover an SZZ topic well.
5. Copy selected whole source PDFs/slides into `context/<agent>/incoming/` by default. Disk space is acceptable; avoid copying only when the source is noise, generated output, or a huge irrelevant directory.
6. Use page-level extraction only for unusually long aggregate decks or mixed decks where most pages are irrelevant. Keep the full original accessible as reference and create a text summary of selected pages.
7. Classify by content rather than folder name. In particular, PRL/PDA slides found under FLP should not be indexed as FLP material.
8. For PRL, separate newer 2024/25 decks from older legacy PDA/PRL decks before indexing.
9. For each agent, produce an index with:
   - source path
   - material type
   - covered topic IDs
   - short summary
   - reliability/priority
   - missing follow-up material
10. After indexing, update the relevant context README or manifest, not `progress.json` unless actual studying happened.

## Notes

- Existing downloaded material lives mainly under `/home/newyk/Documents/School/Done`.
- Keep source course names in filenames or manifest entries.
- Do not use historic grades to prioritize materials.
