import type {ComponentProps} from "react";
import type {Blog} from "../types/blogs";
import {ogImage, pageCopy, siteName, siteUrl} from "../data/site";
import {basedIn, fullName, githubProfileLink, linkedinProfileLink, monochromePortrait, roleTitles, shortDescription, twitterProfileLink, youtubeChannelLink} from "../data/about-me";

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

const aiTrainingCrawlers = ["GPTBot", "ClaudeBot", "Google-Extended", "Applebot-Extended", "CCBot", "meta-externalagent", "Bytespider"];

export function robotsFile(): string
{
    const trainingRules = aiTrainingCrawlers.map((crawler) => `User-agent: ${crawler}\nDisallow: /`).join("\n\n");
    return `User-agent: *\nAllow: /\n\n${trainingRules}\n\nSitemap: ${absoluteURL("/sitemap.xml")}\n`;
}

type SitemapEntry = {path: string, lastModified: Date | null};

export function sitemapFile(entries: SitemapEntry[]): string
{
    const urls = entries
        .map(({path, lastModified}) => `<url><loc>${absoluteURL(path)}</loc>${lastModified === null ? "" : `<lastmod>${lastModified.toISOString().slice(0, 10)}</lastmod>`}</url>`)
        .join("\n");
    return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

type LlmsSection = {heading: string, links: {title: string, path: string, description?: string}[]};

export function llmsFile(sections: LlmsSection[]): string
{
    const body = sections
        .map(({heading, links}) => `## ${heading}\n\n${links.map(({title, path, description}) => `- [${title}](${absoluteURL(path)})${description === undefined ? "" : `: ${description}`}`).join("\n")}`)
        .join("\n\n");
    return `# ${siteName}\n\n> ${pageCopy.home.description}\n\n${body}\n`;
}
