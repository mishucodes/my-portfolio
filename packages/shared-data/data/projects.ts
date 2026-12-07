import helpMePracticeIcon from "../images/project-icons/help-me-practice.svg";
import teddyIcon from "../images/project-icons/teddy.svg";
import swastikLivingIcon from "../images/project-icons/swastik-living.svg";
import helpMePracticeScreenshot from "../images/project-screenshots/help-me-practice.png";
import teddyScreenshot from "../images/project-screenshots/teddy.png";
import swastikLivingScreenshot from "../images/project-screenshots/swastik-living.png";

export type Project =
    {
        slug: string,
        title: string,
        description: string,
        link: string,
        icon: string,
        bgcLight: string,
        bgcDark: string,
        screenshot: string,
        category: "personal" | "client",
        year: string,
        status: "live" | "in progress",
        role: string,
        stack: string[],
        highlights: string[],
        repoLink?: string,
    };
export const projects: Project[] =
    [
        {
            slug: "help-me-practice",
            title: "HelpMePractice",
            description: "Previous-year papers for CLAT, JEE, NEET, CAT, UPSC and more, timed like the real exam and checked as you go. Free, no sign-up.",
            link: "https://www.helpmepractice.online/",
            icon: helpMePracticeIcon,
            bgcLight: "bg-red-900/10",
            bgcDark: "dark:bg-red-200/50",
            screenshot: helpMePracticeScreenshot,
            category: "personal",
            year: "2026",
            status: "live",
            role: "Solo: design, frontend, backend and content",
            stack: ["TanStack Start", "React", "TypeScript", "TanStack Form", "PostgreSQL", "Drizzle ORM", "Zod", "Tailwind CSS", "KaTeX"],
            highlights:
            [
                "250+ past papers across 15 exams, each exam with its own timer and negative marking, so practice feels like the real paper",
                "A results page for every attempt",
                "Maths renders properly with KaTeX, which matters for JEE and CAT papers",
                "Students can report a wrong question or request a new exam, stored in PostgreSQL through Drizzle",
            ],
            repoLink: "https://github.com/mishucodes/help-me-practice",
        },
        {
            slug: "teddy",
            title: "Teddy",
            description: "A tiny programming language that compiles to JavaScript, with its own lexer, parser and in-browser playground. Built to understand how languages work.",
            link: "https://try-teddy.vercel.app",
            icon: teddyIcon,
            bgcLight: "bg-orange-900/10",
            bgcDark: "dark:bg-orange-200/50",
            screenshot: teddyScreenshot,
            category: "personal",
            year: "2025 & 2026",
            status: "live",
            role: "Solo: language design and playground",
            stack: ["TypeScript", "TanStack Start", "React", "Web Workers", "Tailwind CSS"],
            highlights:
            [
                "Hand-written lexer, parser and transpiler that turn Teddy code into an AST, then into JavaScript",
                "Code runs inside a Web Worker with a time limit, so an infinite loop can't freeze the page",
                "Wrote the language in 2025 while learning JavaScript, then added TypeScript types and a playground in 2026",
            ],
            repoLink: "https://github.com/mishucodes/teddy",
        },
        {
            slug: "swastik-living",
            title: "Swastik Living",
            description: "Website for an interior-design firm in Bhopal, with a consultation-booking flow that lands straight in their database. In progress.",
            link: "https://www.swastikliving.com/",
            icon: swastikLivingIcon,
            bgcLight: "bg-emerald-900/10",
            bgcDark: "dark:bg-emerald-200/50",
            screenshot: swastikLivingScreenshot,
            category: "client",
            year: "2026",
            status: "in progress",
            role: "Freelance: design and full build",
            stack: ["Next.js", "React", "TypeScript", "React Hook Form", "Zod", "PostgreSQL", "Tailwind CSS", "Motion"],
            highlights:
            [
                "Consultation-booking form validated with Zod and saved to PostgreSQL",
                "Pages for services, projects, resources and the firm's story",
                "Built-in sitemap, robots file and social share images for search and sharing",
            ],
        },
    ];