//SEO:
import {absoluteURL} from "./head-tags";
import {pageCopy} from "./page-copy";
import {siteName} from "./site";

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
