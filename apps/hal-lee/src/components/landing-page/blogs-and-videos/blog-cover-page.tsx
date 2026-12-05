import type {Blog} from "@my-portfolio/shared-data/types/blogs";

export function BlogCoverPage({blog}: {blog: Blog})
{
    return(
        <figure className="flex size-full items-center justify-center px-8 py-12">
            <img src={blog.cover} alt={blog.coverAltText} loading="lazy" className="max-h-full max-w-full object-contain rounded-sm shadow-md"/>
        </figure>
    )
}
