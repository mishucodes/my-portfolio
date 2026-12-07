//Lib functions:
import {searchBlogsWithOptions} from '@my-portfolio/shared-data/lib/blogs';
import {schemaToFilterBlogs} from '@my-portfolio/shared-data/schemas/blogs';
//SEO:
import {pageCopy} from '@my-portfolio/shared-data/data/site';
import {pageSEO} from '@my-portfolio/shared-data/lib/seo';
//Router:
import {createFileRoute} from '@tanstack/react-router';
export const Route = createFileRoute('/blogs/')(
    {
        validateSearch: schemaToFilterBlogs,
        loaderDeps: ({search: {topics_to_filter, search_keywords, date_sort_type}}) => ({topics_to_filter, search_keywords, date_sort_type}),
        loader: ({deps}) => searchBlogsWithOptions({...deps}),
        head: () => pageSEO({...pageCopy.blogs, path: '/blogs'}),
        component: RouteComponent,
        pendingComponent: PendingState,
        errorComponent: ErrorState,
    });
//Components:
import {AllBlogsFilterHeader} from '#/components/all-blogs-page/all-blogs-header';
import {BlogCard} from '#/components/all-blogs-page/blog-card';
import {EmptyState} from '#/components/all-blogs-page/empty-state';
import {ErrorState} from '#/components/all-blogs-page/error-state';
import {PendingState} from '#/components/all-blogs-page/pending-state';


//All Blogs Page:
function RouteComponent()
{
    const blogs = Route.useLoaderData();
    return (
        <main className='flex flex-col items-center gap-10 p-5 sm:p-10'>
            <AllBlogsFilterHeader resultCount={blogs.length}/>
            {blogs.length === 0 ? <EmptyState/> : (
                <ul aria-label='Blogs' className='w-full max-w-4xl flex flex-col gap-10'>
                    {blogs.map(blog => (
                        <li key={blog.slug}>
                            <BlogCard blog={blog}/>
                        </li>
                    ))}
                </ul>
            )}
        </main>
    );
}