//Content:
import {fullName, roleTitles} from "@my-portfolio/content/about-the-person/basic-information";
import {twitterProfileLink} from "@my-portfolio/content/about-the-person/contact-details-and-links";

//Basics:
export const siteUrl = "https://www.manishgoyal.dev";
export const siteName = fullName;
export const siteLocale = "en_IN";
export const twitterHandle = `@${new URL(twitterProfileLink).pathname.slice(1)}`;

//Brand Images:
export {default as faviconPng} from "./images/favicon-48.png";
export {default as appleTouchIcon} from "./images/apple-touch-icon.png";
import ogImageSrc from "./images/og-image.png";
export const ogImage =
{
    src: ogImageSrc,
    width: 1200,
    height: 630,
    alt: `${fullName}, ${roleTitles[0]}. An engineer who reads the fine print.`,
};
