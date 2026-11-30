export const careerSummary = "Law graduate, self-taught developer, freelancing since 2026.";

export type CareerStep =
    {
        period: string,
        title: string,
        description: string,
        status: "past" | "present" | "future"
    };
export const careerSteps: CareerStep[] =
[
    {
        period: "2020",
        title: "Law school",
        description: "I start law school.",
        status: "past",
    },
    {
        period: "2022",
        title: "ChatGPT arrives",
        description: "Humanity passes the Turing test almost overnight.",
        status: "past",
    },
    {
        period: "2023",
        title: "Hooked",
        description: "Awe-struck, I get into computers, automation, programming and AI. I read Automate This by Christopher Steiner and CODE by Charles Petzold.",
        status: "past",
    },
    {
        period: "2024",
        title: "First program",
        description: "I start programming in C, the simplest and most primitive language I could find, with K. N. King's C Programming (2nd ed.).",
        status: "past",
    },
    {
        period: "2025",
        title: "Web dev & law degree",
        description: "I start learning web development, and graduate from law school in May.",
        status: "past",
    },
    {
        period: "2025-now",
        title: "Learning, building, freelancing",
        description: "Learning and building since May 2025. Freelancing since June 2026.",
        status: "present",
    },
    {
        period: "2027",
        title: "Next",
        description: "Grow from frontend to full-stack, then AI, and maybe legal-tech.",
        status: "future",
    },
];