# FLP flp_all_2025 Selected Page Notes

Source: `context/flp-functional-logic/incoming/reference/flp_all_2025.pdf`.

This is a compact routing note for the long aggregate FLP deck. Do not load the whole PDF during normal study answers; open only the page range for the current topic.

## Topic 16-17: Lambda Calculus

Pages 29-41 cover the core lambda-calculus vocabulary and reductions:

- syntax of variables, application, and abstraction,
- free vs bound variables,
- substitution and valid substitution,
- alpha-conversion for renaming bound variables,
- beta-conversion as abstraction evaluation,
- eta-conversion and function extensionality intuition.

Pages 47-48 contain summary/task material and are useful for quick reduction drills.

Study use: start with formal syntax, then define free/bound variables and capture-avoiding substitution before showing alpha/beta/eta steps. For topic 17, add worked encodings/reductions from the focused `Lambda kalkul.pdf` and student material.

## Topic 18: Haskell, Lazy Evaluation, Types

Pages 49-89 introduce Haskell basics:

- basic types (`Int`, `Char`, `Bool`, `Float`),
- lists, tuples, function declarations, recursion, and pattern matching,
- list-processing examples suitable for oral drills.

Pages 91-121 cover user-defined types and type classes:

- algebraic data types,
- constructors and pattern matching over custom data,
- type classes and instances.

Pages 131-144 cover actions, IO, and lazy IO material.

Study use: explain Haskell as a lazy functional language, contrast values vs actions, and use small list/type-class examples. Keep deep implementation details secondary unless asked.

## Topic 19: Prolog, Unification, Built-ins, Cut

Pages 303-338 introduce Prolog and logic programming:

- program as Horn clauses and goals,
- syntax of clauses and queries,
- declarative vs operational reading,
- SLD-style goal evaluation and backtracking,
- terms, arithmetic, and unification foundations.

Pages 340-373 contain practical Prolog material, including list processing and cut-related operational behavior.

Study use: answer with the query-evaluation trace first, then explain unification and backtracking. For cut, emphasize that it is operational control and can change completeness/meaning when used carelessly.

## Topic 20: Dynamic DB and State-Space Search in Prolog

Pages 411-424 are the key selected range:

- database-changing predicates such as `assert`, `asserta`, `assertz`, `retract`, and `retractall`,
- key-value database operations such as `recorda`, `recordz`, `recorded`, and `erase`,
- `flag/3` for mutable counters/state,
- `dynamic` declarations for predicates that are added or removed at runtime,
- state-space search example using `pos/2`, `assert`, `retract`, `fail`, and cleanup.

Study use: frame dynamic database predicates as controlled mutation inside Prolog. Show why visited-state storage matters in search, and mention the logical/immediate view pitfall from the slides.

## Cross-Check Order

For normal SZZ study:

1. Prefer focused copied decks in `context/flp-functional-logic/incoming/slides/`.
2. Use this note to open only the relevant page range in `flp_all_2025.pdf`.
3. Use `context/flp-functional-logic/incoming/student-materials/` for prepared student wording and examples.
