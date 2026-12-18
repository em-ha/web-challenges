# Design system rules

## Layers

A layer may only use the layers above it in this table.

| Layer | What belongs here | Test | Examples |
|---|---|---|---|
| Primitives | General-purpose elements | Could it move to a different app unchanged? | Button, Field, Dialog, Rating, Toast |
| Components | Pieces that know about books or this app | Does it use book types, labels or app wording? | StatusBadge, BookCard, StatusFilter, EmptyState |
| Patterns | Compositions that solve a user need | Does it combine components for a task? | Toolbar, BookList, BookFormDialog |
| Features | State, logic and the whole screen | Does it own data? | App, useBooks |

Foundations (colour, type, spacing, radius, focus, motion) apply to every layer.

Animated characters and illustrations are a kind of component, not a layer of their own.

## Rules

1. Reuse or extend an existing component before making a new one.
2. A lower layer never imports from a higher one.
3. Primitives do not import book types or book logic.
4. Colours, spacing and radius come from Tailwind's default scale or named theme tokens.
5. Every interactive element works with the keyboard and shows a visible focus.
6. Extract a new component only when there is a real second use or a file gets hard to read.
7. Reusable components have Storybook stories in `src/stories`, titled by layer.
8. Propose changes to these rules before making them.

## Exploring

Prototypes may break these rules. Review them against the rules before keeping them.
