//Basics:
export const fullName = "Manish Goyal";
export const roleTitles = ["Web developer"];
export const availability = {isAvailable: true, message: "Available for freelance projects and team roles"};

//Images:
export {default as monochromePortrait} from "../images/my-images/portrait-monochrome.png";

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