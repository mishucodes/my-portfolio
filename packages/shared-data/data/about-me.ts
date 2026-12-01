//Basics:
export const fullName = "Manish Goyal";
export const roleTitles = ["Web developer"];
export const availability = {isAvailable: true, message: "Available for freelance projects and team roles"};
export const aboutMyself = "I studied law and taught myself web development. I build fast, accessible websites and write about the fundamentals behind them on my blog.";

//Personal Facts:
export const personalFacts =
[
    {label: "Background", value: "Law"},
    {label: "Location", value: "Delhi, India"},
    {label: "Timezone", value: "IST (UTC+5:30)"},
    {label: "Focus", value: "Fast, accessible websites"},
    {label: "Exploring", value: "Legal-tech & AI"},
    {label: "Hobbies", value: "Reading, lifting, cooking"},
];

//Images:
export {default as monochromePortrait} from "../images/my-images/portrait-monochrome.png";

//Documents:
export {default as cvFile} from "../CV.pdf";

//Links:
export const githubProfileLink = "https://github.com/mishucodes";
export const linkedinProfileLink = "https://www.linkedin.com/in/manishgoyal-dev/";
export const twitterProfileLink = "https://x.com/mishucodes";
export const youtubeChannelLink = "https://www.youtube.com/@understandingwebdev";
export const personalEmail = "manishgoyal5683@gmail.com";

//Grouped Links:
export const groupedLinks =
[
    {label: "Github", href: githubProfileLink},
    {label: "LinkedIn", href: linkedinProfileLink},
    {label: "Twitter", href: twitterProfileLink},
    {label: "YouTube", href: youtubeChannelLink},
    {label: "Email", href: `mailto:${personalEmail}`},
]