import {fullName, roleTitles, shortDescription, twitterProfileLink} from "./about-me";

//Basics:
export const siteUrl = "https://www.manishgoyal.dev";
export const siteName = fullName;
export const siteLocale = "en_IN";
export const twitterHandle = `@${new URL(twitterProfileLink).pathname.slice(1)}`;

//Pages:
export const pageCopy =
{
    home:
    {
        title: `${fullName} | ${roleTitles[0]}`,
        description: shortDescription,
    },
    blogs:
    {
        title: `Blogs | ${fullName}`,
        description: "Writing on programming, the web and law, plus reviews of the books that taught me to code.",
    },
};

//Brand Images:
export {default as faviconPng} from "../images/brand/favicon-48.png";
export {default as appleTouchIcon} from "../images/brand/apple-touch-icon.png";
import ogImageSrc from "../images/brand/og-image.png";
export const ogImage =
{
    src: ogImageSrc,
    width: 1200,
    height: 630,
    alt: `${fullName}, ${roleTitles[0]}. An engineer who reads the fine print.`,
};
