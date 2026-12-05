//Lib functions:
import {searchBlogsWithOptions} from '#/lib/blogs';
//Router:
import {createFileRoute} from '@tanstack/react-router';
export const Route = createFileRoute('/blogs/')(
    {
        loader: () => searchBlogsWithOptions({topicsToFilter: [], searchKeywords: "", dateSortType: "asc"}),
        component: RouteComponent,
        pendingComponent: PendingState,
        errorComponent: ErrorState,
    });
//Components:
import {AllBlogsFilterHeader} from '#/components/all-blogs-page/all-blogs-header';
import {BlogCard} from '#/components/all-blogs-page/blog-card';
import {ErrorState} from '#/components/all-blogs-page/error-state';
import {PendingState} from '#/components/all-blogs-page/pending-state';


//All Blogs Page:
function RouteComponent()
{
    const blogs = Route.useLoaderData();
    return (
        <main className='flex flex-col gap-5'>
            <AllBlogsFilterHeader/>
            <section className='flex flex-col md:flex-row justify-center items-start gap-5'>
                {
                    blogs?.map(blog => <BlogCard key={blog.slug} blog={blog}/>)
                }
            </section>
        </main>
    );
}