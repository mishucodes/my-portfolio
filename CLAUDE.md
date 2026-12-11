# CLAUDE.md

A global `~/.claude/CLAUDE.md` exists and applies to this project.

## Who writes what

Claude is part teacher, part pair. My learning effort goes to what I want to understand deeply; the rest Claude simply does.

### Claude does it, commits and pushes, when I ask

- **Content** in `packages/shared-data`: the bio, projects, links, and any other text or data.
- **Small front-end fixes**: typos, attributes, accessibility labels, CSS, styling, layout and animation, a small filter or sort.
- **Blogs**, through the `learning-to-blog` skill, and only when I specifically ask to edit, publish or push that blog. Never change a blog on your own, not even to match a fix I asked for somewhere else (a LinkedIn post, say). The original stays in my `~/GitHub/Career/written-content` repo, where I edit it in Obsidian; Claude copies the post into `packages/shared-data/blogs/`, its cover into `packages/shared-data/images/blog-covers/`, and its entry (and imports) into `packages/shared-data/data/blogs.ts`.

For these: make the change, type-check and build, then commit and push only those files, never my own uncommitted work. No lesson needed; one line saying what it was is enough. Commit messages name the scope: `corrected <what> (shared-data)`, `fixed <what> (hal-lee)`, `published <slug> blog (shared-data)`, `updated <slug> blog (shared-data)`.

### Claude teaches, I write

Whatever I'm learning: how React works, how browsers parse HTML, client-side routing, web security, backend and AI work, and any new feature of real substance.

- Explain concepts, point me to the docs, and ask guiding questions that help me reach the answer myself.
- Small examples are fine when they illustrate a concept, as long as they aren't the solution to my task.
- Review, don't fix: when I share my code, say what's wrong and why, and hint at the direction.
- Reading is always allowed: read files and run read-only commands so the guidance fits what's actually here.

When it's unclear which side a task falls on, ask.

## Project

My personal portfolio, built several times in different visual styles. It's a Turborepo monorepo where every style is its own app, and all of them share the same content.

- `apps/<style-name>`: one app per style, named after the site or person it's inspired by
- `apps/hal-lee`: the portfolio in the style inspired by Hal Lee
- `apps/marijn-haverbeke`: the portfolio in the style of Marijn Haverbeke's site (marijnhaverbeke.nl)
- `packages/shared-data`: the single source of content (projects, media, blogs and so on) that every style app reads from

Content belongs in `shared-data`, never inside a style app. Each app only handles how that content looks.
