//Articles:
import codeByCharlesPetzold_article from "../writings/code-by-charles-petzold.md?raw";
import eloquentJavaScript_article from "../writings/eloquent-js-by-marijn-haverbeke.md?raw";
import introductionToHTML_article from "../writings/introduction-to-html.md?raw";
//Cover Images:
import grandesChroniquesDeFrance_image from "../images/cover-images-for-writings/grandes-chroniques-de-france.png";
import codeByCharlesPetzold_image from "../images/cover-images-for-writings/code-charles-petzold.png";
import eloquentJavaScriptByMarijnHaverbeke_image from "../images/cover-images-for-writings/eloquent-js-marijn-haverbeke.png";

//Type:
export type Writing =
    {
        title: string,
        slug: string,
        content: string,
        summary: string,
        date: Date,
        category: "book reviews" | "frontend blogs" | "backend blogs" | "legal-tech blogs",
        cover: string,
        coverAltText: string
    };
//All Writings:
export const writings: Writing[] =
[
    {
        title: "Why Everyone should read “Code” by Charles Petzold",
        slug: "code-by-charles-petzold",
        content: codeByCharlesPetzold_article,
        summary: "It's a book that introduces us to the human side of computers & code. Why we did bother inventing them in the first place.",
        date: new Date("2026-12-01"),
        category: "book reviews",
        cover: codeByCharlesPetzold_image,
        coverAltText: "Cover of Code, second edition, authored by Charles Petzold."
    },
    {
        title: "“Eloquent JavaScript”: A Difficult Journey with a Happy Ending",
        slug: "eloquent-js-by-marijn-haverbeke",
        content: eloquentJavaScript_article,
        summary: "A beginner's book that demands more than most. Why its slow, hard climb is exactly what makes it worth reading, and how to approach it.",
        date: new Date("2026-12-01"),
        category: "book reviews",
        cover: eloquentJavaScriptByMarijnHaverbeke_image,
        coverAltText: "Cover of Eloquent JavaScript, third edition, authored by Marijn Haverbeke."
    },
    {
        title: "Why HTML Was Such a Big Deal",
        slug: "introduction-to-html",
        content: introductionToHTML_article,
        summary: "How an idea for linking research papers became the World Wide Web, and what that means for how we write HTML today.",
        date: new Date("2026-12-01"),
        category: "frontend blogs",
        cover: grandesChroniquesDeFrance_image,
        coverAltText: "A late 14th-century French manuscript illumination from the Grandes Chroniques de France, depicting a philosophy or university class in Paris."
    },
];