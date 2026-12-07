//Router:
import {createFileRoute} from '@tanstack/react-router';
export const Route = createFileRoute('/llms.txt')(
    {
        server:
            {
                handlers:
                    {
                        GET: () =>
                            {
                                const blogs = searchBlogsWithOptions({topics_to_filter: [], search_keywords: "", date_sort_type: "desc"});
                                const text = llmsFile(
                                    [
                                        {
                                            heading: 'Pages',
                                            links:
                                            [
                                                {title: 'Home', path: '/'},
                                                {title: 'Blogs', path: '/blogs', description: pageCopy.blogs.description},
                                            ],
                                        },
                                        {
                                            heading: 'Blogs',
                                            links: blogs.map((blog) => ({title: blog.title, path: `/blogs/${blog.slug}`, description: blog.summary})),
                                        },
                                    ]);
                                return new Response(text, {headers: {'Content-Type': 'text/plain; charset=utf-8'}});
                            },
                    },
            },
    });
//Lib functions:
import {searchBlogsWithOptions} from '@my-portfolio/shared-data/lib/blogs';
import {llmsFile} from '@my-portfolio/shared-data/lib/seo';
//Content:
import {pageCopy} from '@my-portfolio/shared-data/data/site';
