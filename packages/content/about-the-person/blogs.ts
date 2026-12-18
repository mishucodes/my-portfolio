//Blog Markdowns:
import codeByCharlesPetzold_blog from "../full-page-copy-in-markdown/blogs/code-by-charles-petzold.md?raw";
import eloquentJavaScript_blog from "../full-page-copy-in-markdown/blogs/eloquent-js-by-marijn-haverbeke.md?raw";
import introductionToHTML_blog from "../full-page-copy-in-markdown/blogs/introduction-to-html.md?raw";
import aiAsAPersonalBureaucrat_blog from "../full-page-copy-in-markdown/blogs/ai-as-a-personal-bureaucrat.md?raw";
import whatIsAiEngineering_blog from "../full-page-copy-in-markdown/blogs/what-is-ai-engineering.md?raw";
//Cover Images:
import grandesChroniquesDeFrance_image from "../images/blog-covers/grandes-chroniques-de-france.png";
import codeByCharlesPetzold_image from "../images/blog-covers/code-charles-petzold.png";
import eloquentJavaScriptByMarijnHaverbeke_image from "../images/blog-covers/eloquent-js-marijn-haverbeke.png";
import theBullByPaulusPotter_image from "../images/blog-covers/the-bull-paulus-potter.png";
import theTowerOfBabelByBruegel_image from "../images/blog-covers/the-tower-of-babel-bruegel.png";

//Types:
import type {Blog} from "../types/blogs";
//All Blogs:
export const blogs: Blog[] =
[
    {
        title: "Why Everyone should read “Code” by Charles Petzold",
        slug: "code-by-charles-petzold",
        content: codeByCharlesPetzold_blog,
        summary: "It's a book that introduces us to the human side of computers & code. Why we did bother inventing them in the first place.",
        date: new Date("2025-04-14"),
        category: "book reviews",
        cover: codeByCharlesPetzold_image,
        coverAltText: "Cover of Code, second edition, authored by Charles Petzold."
    },
    {
        title: "“Eloquent JavaScript”: A Difficult Journey with a Happy Ending",
        slug: "eloquent-js-by-marijn-haverbeke",
        content: eloquentJavaScript_blog,
        summary: "A beginner's book that demands more than most. Why its slow, hard climb is exactly what makes it worth reading, and how to approach it.",
        date: new Date("2026-01-19"),
        category: "book reviews",
        cover: eloquentJavaScriptByMarijnHaverbeke_image,
        coverAltText: "Cover of Eloquent JavaScript, third edition, authored by Marijn Haverbeke."
    },
    {
        title: "Why HTML Was Such a Big Deal",
        slug: "introduction-to-html",
        content: introductionToHTML_blog,
        summary: "How an idea for linking research papers became the World Wide Web, and what that means for how we write HTML today.",
        date: new Date("2026-07-13"),
        category: "frontend blogs",
        cover: grandesChroniquesDeFrance_image,
        coverAltText: "A late 14th-century French manuscript illumination from the Grandes Chroniques de France, depicting a philosophy or university class in Paris."
    },
    {
        title: "AI as a Personal Bureaucrat",
        slug: "ai-as-a-personal-bureaucrat",
        content: aiAsAPersonalBureaucrat_blog,
        summary: "Yuval Noah Harari warns that we are the cows of the future, governed by an AI bureaucracy we can't understand. Here's the other side of his idea: an AI bureaucrat that works for you.",
        date: new Date("2026-12-10"),
        category: "ai engineering blogs",
        cover: theBullByPaulusPotter_image,
        coverAltText: "The Bull, a 1647 painting by Paulus Potter: a young bull stands beside a resting cow, sheep and a farmer leaning on a tree, under a cloudy Dutch sky. Across the bottom, in bold white letters, it reads: We are NOT the cows of the future."
    },
    {
        title: "What is AI Engineering? From Spam Filters to Foundation Models",
        slug: "what-is-ai-engineering",
        content: whatIsAiEngineering_blog,
        summary: "What AI engineering is, from spam filters to foundation models: tokens, self-supervision, prompting, RAG and fine-tuning, and what AI will and won't do.",
        date: new Date("2026-12-14"),
        category: "ai engineering blogs",
        cover: theTowerOfBabelByBruegel_image,
        coverAltText: "The Tower of Babel, a 1563 painting by Pieter Bruegel the Elder: a vast, half-built tower of stone arches rises above a crowded harbour town, with workers cutting stone and a king visiting in the foreground."
    },
];
