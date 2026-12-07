//Lib Functions:
import {getBlogBySlug} from '@my-portfolio/shared-data/lib/blogs';
//Content:
import {fullName} from '@my-portfolio/shared-data/data/about-me';
import {siteUrl} from '@my-portfolio/shared-data/data/site';
//SEO:
import {absoluteURL, jsonLDScript, pageSEO} from '@my-portfolio/shared-data/lib/seo';
//Router:
import {createFileRoute, notFound} from '@tanstack/react-router';
//Components:
import {BlogHeader} from '#/components/blog-page/blog-header';
import {BlogContent} from '#/components/blog-page/blog-content';
import {PendingState} from '#/components/blog-page/pending-state';
import {ErrorState} from '#/components/blog-page/error-state';

export const Route = createFileRoute('/blogs/$slug')(
    {
        component: BlogPage,
        pendingComponent: PendingState,
        errorComponent: ErrorState,
        loader: ({params}) =>
        {
            const blog = getBlogBySlug(params.slug);
            if(blog === null) throw notFound();
            return blog;
        },
        head: ({loaderData}) =>
        {
            if(loaderData === undefined) return {};
            const path = `/blogs/${loaderData.slug}`;
            const {meta, links} = pageSEO(
                {
                    title: `${loaderData.title} | ${fullName}`,
                    description: loaderData.summary,
                    path,
                    image: {src: loaderData.cover, alt: loaderData.coverAltText},
                    type: 'article',
                });
            return {
                meta:
                [
                    ...meta,
                    {property: 'article:published_time', content: loaderData.date.toISOString()},
                    {property: 'article:author', content: fullName},
                    {property: 'article:section', content: loaderData.category},
                ],
                links,
                scripts:
                [
                    jsonLDScript(
                        {
                            '@context': 'https://schema.org',
                            '@type': 'BlogPosting',
                            headline: loaderData.title,
                            description: loaderData.summary,
                            image: absoluteURL(loaderData.cover),
                            datePublished: loaderData.date.toISOString(),
                            url: absoluteURL(path),
                            author: {'@type': 'Person', name: fullName, url: siteUrl},
                        }),
                ],
            };
        },
    })


//Blog Page:
function BlogPage()
{
    const blog = Route.useLoaderData();
    return (
        <main className="px-4 py-10 md:py-16">
            <article className="mx-auto max-w-2xl flex flex-col gap-10 p-6 md:p-12 rounded-sm bg-card text-card-foreground drop-shadow-[4px_4px_8px_rgba(0,0,0,0.15)] dark:drop-shadow-[4px_4px_8px_rgba(0,0,0,0.4)]">
                <BlogHeader blog={blog}/>
                <hr className="border-dashed border-card-foreground/30"/>
                <BlogContent content={blog.content}/>
            </article>
        </main>
    );
}