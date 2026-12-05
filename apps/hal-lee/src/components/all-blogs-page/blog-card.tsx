import type {Blog} from "@my-portfolio/shared-data/types/blogs";
import {Link} from "@tanstack/react-router";

export function BlogCard({blog}: {blog: Blog})
{
    return(
        <Link to="/blogs/$slug" params={{slug: blog.slug}} className="bg-black/25 border p-5 flex flex-col gap-2">
            <img src={blog.cover} alt={blog.coverAltText}/>
            <h2 className='text-xl font-bold'>{blog.title}</h2>
            <p className="font-mono opacity-50">category: {blog.category}</p>
            <p className="font-mono opacity-75">{blog.date.toDateString()}</p>
            <p className="opacity-90"><b>Summary: </b>{blog.summary}</p>
        </Link>
    )
}