//Lib Functions:
import {getBlogBySlug} from '@my-portfolio/shared-data/lib/blogs';
//Content:
import {fullName} from '@my-portfolio/shared-data/about-me';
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
        head: ({loaderData}) => (
            {
                meta: loaderData ? [{title: `${loaderData.title} | ${fullName}`}, {name: 'description', content: loaderData.summary}] : [],
            }),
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