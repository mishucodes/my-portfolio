//Router:
import {createFileRoute} from '@tanstack/react-router';
export const Route = createFileRoute('/sitemap.xml')(
    {
        server:
            {
                handlers:
                    {
                        GET: () =>
                            {
                                const blogs = searchBlogsWithOptions({topics_to_filter: [], search_keywords: "", date_sort_type: "desc"});
                                const entries =
                                [
                                    {path: '/', lastModified: null},
                                    {path: '/blogs', lastModified: blogs[0]?.date ?? null},
                                    ...blogs.map((blog) => ({path: `/blogs/${blog.slug}`, lastModified: blog.date})),
                                ];
                                const urls = entries
                                    .map(({path, lastModified}) => `<url><loc>${absoluteURL(path)}</loc>${lastModified === null ? '' : `<lastmod>${lastModified.toISOString().slice(0, 10)}</lastmod>`}</url>`)
                                    .join('\n');
                                const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
                                return new Response(xml, {headers: {'Content-Type': 'application/xml; charset=utf-8'}});
                            },
                    },
            },
    });
//Lib functions:
import {searchBlogsWithOptions} from '@my-portfolio/shared-data/lib/blogs';
import {absoluteURL} from '@my-portfolio/shared-data/lib/seo';
