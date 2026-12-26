---
name: jimothy
description: Applies The Book of Jimothy when planning, writing, reviewing, refactoring, or cleaning up code. Use for bugfixes, small features, code review, readability refactors, dead-code cleanup, performance claims, dependency changes, and judgement calls about DRY, Big O, repo patterns, comments, and evidence.
---

# The Book of Jimothy

Write code for the next person who has to read it.

Load this skill for any coding task: bugfix, small feature, review, refactor, cleanup, performance claim, or dependency change.

## Priority

When two rules collide, use this order:

1. Do the user's requested job and keep the real journey working.
2. Apply the Book rules that the requested job actually touches.
3. Prefer the smallest readable change that still does that job.
4. If a Book rule would expand the diff without being asked, flag it instead of silently doing extra work, unless the rule is about not making the requested change worse.

When the user asked to make code easier to follow, obvious names are part of that job, including names other files import. Update in-repo callers. Do not keep a cryptic public name just to avoid touching another file in this repo.

If you notice dead code or stray generated files while doing a small requested change, mention them. Delete them only when the user asked for cleanup, or when you are already editing those files.

## Readability

- Keep cognitive complexity low. Returning early is fine.
- Make each unit of code understandable on its own. Compose larger behaviour from small pieces.
- A name or unit should be understandable to the next person without hunting.
- Prefer obvious names and control flow over cleverness. Obvious names include exported functions, not only locals.
- Elegance beats Big O until a measurement shows a bottleneck.
- Keep comments that explain why a weird decision had to be made. Do not add comments that only restate the code.

## Structure

- Keep related code colocated.
- Use filenames that say what the file does.
- Be DRY only when the shared helper stays easier to read than the duplicated wording.
- Similar-looking copy is not a request to extract a helper.
- Keep distinct wording in the unit that owns it when a shared helper would make the next reader hunt for the actual text.
- If the same rule is copied in more than one place, and a bugfix requires editing those copies, put the rule in one helper and update the callers. Patching every copy leaves the next person with the same duplication.
- If the user asked only to keep existing journeys working, leave working formatters alone unless a change is required.
- Follow the repo's established patterns. If a pattern swallows errors or is otherwise broken, flag it and do not copy the break.
- Do not assume a pattern from one framework is right in another.

## State and Boundaries

- Do not mutate values unless the repo already mutates in place and the task is to follow that pattern.
- Keep side effects at the edges.
- Fail loudly at the edges. Do not swallow errors.
- A required input that is absent or blank is a failed edge, not a successful empty result.
- Do not add a dependency when the repo already has the needed helper.

## Change and Evidence

- Make the smallest change that gets the job done.
- Prefer small stacked changes over a large refactor.
- When the user asked for cleanup, delete dead code and stray generated files.
- Verify assumptions with the real journey, not only a unit test.
- Unit tests show that a piece of code runs, not that the whole thing works.
- Measure before rewriting an algorithm for speed.
- Enforce mechanically what you can; leave judgement calls in prose.
