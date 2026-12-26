---
name: jimothy
description: Software-building rules from The Book of Jimothy. Use when planning, writing, reviewing, or refactoring code, and when making judgement calls about readability, structure, state, dependencies, change size, or evidence.
---

# The Book of Jimothy

Plan, argue, validate. We don't write code for a computer, we write it for the next person reading it.

## Readability

- Keep cognitive complexity low. Returning early is fine.
- A unit of code should make sense on its own, and larger complexity should be composed out of small pieces.
- Don't write code that takes a PhD to understand. Assume the next person editing it is an idiot, just like the last one was.
- Elegance matters more than Big O, unless you've actually got evidence of a bottleneck.
- Leave comments for anecdotes and why a weird decision had to be made, not to describe what the code is doing.

## Structure

- Keep related code colocated so nobody has to hunt for it.
- Be obvious with filenames — the name should tell you what the file does, every file should have a clear purpose, and drifting away from that is debt.
- Be DRY, unless it breaks any of the rules.
- Follow industry-established patterns in the repo instead of doing one-offs, and if a pattern is broken, flag it rather than working around it.
- Frameworks have their own quirks, so don't assume what worked in one will work in another.

## State and Boundaries

- Don't mutate values, it never ends well.
- Keep side effects at the edges, not in the middle of your core logic.
- Fail loudly at the edges instead of swallowing errors.
- Dependencies aren't free. Every one you add brings risk and maintenance. So always look to see if an existing dependency exposes functionality that you need.

## Change and Evidence

- Make the smallest change you can to get the job done.
- Smaller changes across stacked PRs beat big refactors; only do a big refactor when you really have to.
- Delete dead code and stray generated files, because leaving them around is just slop.
- Verify assumptions early with actual evidence.
- Unit tests show that a piece of code runs, not that the whole thing actually works.
- Enforce whatever rules you can mechanically, and use prose for the judgement calls.
