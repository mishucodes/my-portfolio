//Lib functions:
import { AllBlogsFilterHeader } from '#/components/all-blogs-page/all-blogs-header';
import {searchBlogsWithOptions} from '#/lib/blogs';
//Router:
import {createFileRoute} from '@tanstack/react-router';
export const Route = createFileRoute('/blogs/')(
    {
        component: RouteComponent,

    });


//All Blogs Page:
function RouteComponent()
{
    const blogs = searchBlogsWithOptions({topicsToFilter: ["book reviews"], searchKeywords: "", dateSortType: "asc"});
    return (
        <main className='flex flex-col gap-10'>
            <AllBlogsFilterHeader/>
            <ol className='flex flex-col gap-4'>
                {
                    blogs?.map(blog =>
                        <li key={blog.slug} className='border p-5'>
                            <h2 className='text-2xl'>Title: {blog.title}</h2>
                            <p>category: {blog.category}</p>
                            <p>date: {blog.date.toDateString()}</p>
                            <p>summary: {blog.summary}</p>
                        </li>)
                }
            </ol>
        </main>
    );
}