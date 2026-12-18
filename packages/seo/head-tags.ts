//Dependencies:
import type {ComponentProps} from "react";
//Content:
import type {Blog} from "@my-portfolio/content/types/blogs";
import {basedIn, fullName, monochromePortrait, roleTitles, shortDescription} from "@my-portfolio/content/about-the-person/basic-information";
import {githubProfileLink, linkedinProfileLink, twitterProfileLink, youtubeChannelLink} from "@my-portfolio/content/about-the-person/contact-details-and-links";
//SEO:
import {ogImage, siteUrl} from "./site";

type PageSEO =
{
    title: string,
    description: string,
    path: string,
    image?: {src: string, alt: string, width?: number, height?: number},
    type?: "website" | "article",
};

type HeadTags =
{
    meta: ComponentProps<"meta">[],
    links: ComponentProps<"link">[],
};

export function absoluteURL(path: string): string
{
    return new URL(path, siteUrl).href;
}

export function pageSEO({title, description, path, image = ogImage, type = "website"}: PageSEO): HeadTags
{
    const url = absoluteURL(path);
    const imageSizeTags: ComponentProps<"meta">[] = image.width === undefined || image.height === undefined ? [] :
    [
        {property: "og:image:width", content: String(image.width)},
        {property: "og:image:height", content: String(image.height)},
    ];
    const imageTags: ComponentProps<"meta">[] =
    [
        {property: "og:image", content: absoluteURL(image.src)},
        ...imageSizeTags,
        {property: "og:image:alt", content: image.alt},
        {name: "twitter:image", content: absoluteURL(image.src)},
        {name: "twitter:image:alt", content: image.alt},
    ];

    return {
        meta:
        [
            {title},
            {name: "description", content: description},
            {property: "og:type", content: type},
            {property: "og:title", content: title},
            {property: "og:description", content: description},
            {property: "og:url", content: url},
            {name: "twitter:title", content: title},
            {name: "twitter:description", content: description},
            ...imageTags,
        ],
        links: [{rel: "canonical", href: url}],
    };
}

export function jsonLDScript(data: Record<string, unknown>): ComponentProps<"script">
{
    return {type: "application/ld+json", children: JSON.stringify(data).replace(/</g, "\\u003c")};
}

export const personJSONLD =
{
    "@context": "https://schema.org",
    "@type": "Person",
    name: fullName,
    url: siteUrl,
    jobTitle: roleTitles[0],
    description: shortDescription,
    image: absoluteURL(monochromePortrait),
    address: {"@type": "PostalAddress", addressLocality: basedIn.city, addressCountry: basedIn.countryCode},
    sameAs: [githubProfileLink, linkedinProfileLink, twitterProfileLink, youtubeChannelLink],
};

export function blogPostingJSONLD(blog: Blog, path: string): Record<string, unknown>
{
    return {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: blog.title,
        description: blog.summary,
        image: absoluteURL(blog.cover),
        datePublished: blog.date.toISOString(),
        url: absoluteURL(path),
        author: {"@type": "Person", name: fullName, url: siteUrl},
    };
}
