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
                                const xml = sitemapFile(
                                    [
                                        {path: '/', lastModified: null},
                                        {path: '/blogs', lastModified: blogs[0]?.date ?? null},
                                        ...blogs.map((blog) => ({path: `/blogs/${blog.slug}`, lastModified: blog.date})),
                                    ]);
                                return new Response(xml, {headers: {'Content-Type': 'application/xml; charset=utf-8'}});
                            },
                    },
            },
    });
//Lib functions:
import {searchBlogsWithOptions} from '@my-portfolio/shared-data/lib/blogs';
import {sitemapFile} from '@my-portfolio/shared-data/lib/seo';
