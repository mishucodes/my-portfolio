export const careerSummary = "How five years of reading the law turned into writing software.";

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
        title: "Reading the fine print",
        description: "Law school. Five years of statutes, contracts and judgments teach me to read slowly and argue precisely.",
        status: "past",
    },
    {
        period: "2023",
        title: "The machine talks back",
        description: "ChatGPT makes computers feel almost human. I need to know how they work, so I read CODE by Charles Petzold.",
        status: "past",
    },
    {
        period: "2024",
        title: "Down to the metal",
        description: "Tech is in a wave of layoffs. I start anyway, with C, to understand the machine before building on it. Then JavaScript.",
        status: "past",
    },
    {
        period: "2025",
        title: "Choosing code",
        description: "Law degree in hand, I pick code over a legal career, go all in on the web, and write my own language, Teddy.",
        status: "past",
    },
    {
        period: "2026",
        title: "Shipping for real",
        description: "Freelancing for clients since June, and building HelpMePractice, an exam platform covering 15 exams.",
        status: "present",
    },
    {
        period: "Next",
        title: "Where law meets code",
        description: "Deeper into backend and AI engineering, aimed at legal-tech.",
        status: "future",
    },
];
