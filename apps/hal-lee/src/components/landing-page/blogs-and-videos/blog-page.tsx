import type {Blog} from "@my-portfolio/shared-data/types/blogs";
import {formatMonthYear} from "./format-date";

export function BlogPage({blog}: {blog: Blog})
{
    return(
        <article className="flex size-full flex-col gap-4 px-8 pt-12 pb-12">
            <header className="flex flex-col gap-2">
                <p className="font-mono text-[10px] uppercase text-card-foreground/70">
                    {blog.category} · <time dateTime={blog.date.toISOString()}>{formatMonthYear(blog.date)}</time>
                </p>
                <h3 className="font-serif text-xl leading-snug">{blog.title}</h3>
            </header>
            <p className="text-sm leading-relaxed">{blog.summary}</p>
            <a
                href={`/blogs/${blog.slug}`}
                onClick={(event) => event.stopPropagation()}
                className="mt-auto self-start font-mono text-xs underline"
            >
                Read the blog
            </a>
        </article>
    )
}
