//Router:
import {createFileRoute} from '@tanstack/react-router';
export const Route = createFileRoute('/robots.txt')(
    {
        server:
            {
                handlers:
                    {
                        GET: () =>
                            {
                                const text = `User-agent: *\nAllow: /\n\nSitemap: ${absoluteURL('/sitemap.xml')}\n`;
                                return new Response(text, {headers: {'Content-Type': 'text/plain; charset=utf-8'}});
                            },
                    },
            },
    });
//Lib functions:
import {absoluteURL} from '@my-portfolio/shared-data/lib/seo';
