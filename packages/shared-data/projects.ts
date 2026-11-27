type Project =
    {
        slug: string,
        title: string,
        description: string,
        link: string,
        icon: string,
        screenshot: string,
        category: "personal" | "client",
    };

export const projects: Project[] =
    [
        {
            slug: "help-me-practice",
            title: "HelpMePractice",
            description: "Previous-year papers for CLAT, JEE, NEET, CAT, UPSC and more, timed like the real exam and checked as you go. Free, no sign-up.",
            link: "https://www.helpmepractice.online/",
            icon: "helpMePracticeIcon",
            screenshot: "helpMePracticeScreenshot",
            category: "personal",
        },
        {
            slug: "teddy",
            title: "Teddy",
            description: "A tiny programming language that compiles to JavaScript, with its own lexer, parser and in-browser playground. Built to understand how languages work.",
            link: "https://try-teddy.vercel.app",
            icon: "teddyIcon",
            screenshot: "teddyScreenshot",
            category: "personal",
        },
        {
            slug: "swastik-living",
            title: "Swastik Living",
            description: "Website for an interior-design firm in Bhopal. In progress.",
            link: "https://www.swastikliving.com/",
            icon: "swastikLivingIcon",
            screenshot: "swastikLivingScreenshot",
            category: "client",
        },
    ];