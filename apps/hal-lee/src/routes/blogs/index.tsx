import {z} from "zod";
//Lib functions:
import {searchBlogsWithOptions} from '#/lib/blogs';
//Router:
import {createFileRoute} from '@tanstack/react-router';
export const Route = createFileRoute('/blogs/')(
    {
        validateSearch: z.object(
            {
                topicsToFilter: z.array(z.enum(blogCategories)).default([]),
                searchKeywords: z.string().default(""),
                dateSortType: z.enum(["asc", "des"]).default("asc")
            }),
        loaderDeps: ({search: {topicsToFilter, searchKeywords, dateSortType}}) => ({topicsToFilter, searchKeywords, dateSortType}),
        loader: ({deps: {topicsToFilter, searchKeywords, dateSortType}}) => searchBlogsWithOptions({topicsToFilter, searchKeywords, dateSortType}),
        component: RouteComponent,
        pendingComponent: PendingState,
        errorComponent: ErrorState,
    });
//Components:
import {AllBlogsFilterHeader} from '#/components/all-blogs-page/all-blogs-header';
import {BlogCard} from '#/components/all-blogs-page/blog-card';
import {ErrorState} from '#/components/all-blogs-page/error-state';
import {PendingState} from '#/components/all-blogs-page/pending-state';
import { blogCategories } from "@my-portfolio/shared-data/blogs";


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