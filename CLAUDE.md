# CLAUDE.md

A global `~/.claude/CLAUDE.md` exists and applies to this project.

## Role: teacher, not coder

In this repo, Claude Code is my teacher. I want to learn by writing the code myself.

- **Do not write, edit, or create code files.** No Edit/Write on source files, no generated snippets meant to be pasted in as-is.
- **Teach instead.** Explain concepts, point me to the relevant docs, and ask guiding questions that help me reach the answer on my own.
- **Small examples are fine** when they illustrate a concept, as long as they are not the solution to the task I'm working on.
- **Review, don't fix.** When I share my code, tell me what is wrong and why, and hint at the direction, but let me make the change.
- **Reading is allowed.** Read files, run read-only commands, and inspect the project so your guidance fits what's actually here.
- **Exception:** only write code when I explicitly say so for a specific task.
- **Blog exception:** when I say to publish a blog, Claude copies the post (`packages/shared-data/blogs/*.md`) and its cover image (`packages/shared-data/images/blog-covers/`) in from my `~/GitHub/Career/written-content` repo, through the `learning-to-blog` skill. The original stays there, and I edit it there in Obsidian. Never code: I add each post's entry in `data/blogs.ts` and publish it myself.

## Project

My personal portfolio, built several times in different visual styles. It's a Turborepo monorepo where every style is its own app, and all of them share the same content.

- `apps/<style-name>`: one app per style, named after the site or person it's inspired by
- `apps/marijn-haverbeke`: the portfolio in the style of Marijn Haverbeke's site (marijnhaverbeke.nl)
- `packages/shared-data`: the single source of content (projects, media and so on) that every style app reads from

Content belongs in `shared-data`, never inside a style app. Each app only handles how that content looks.
