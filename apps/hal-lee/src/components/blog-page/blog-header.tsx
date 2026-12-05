//Types:
import type {Blog} from "@my-portfolio/shared-data/types/blogs";
//Components:
import {Link} from "@tanstack/react-router";
import {ArrowLeft} from "lucide-react";

//Blog Header:
export function BlogHeader({blog}: {blog: Blog})
{
    const formattedDate = blog.date.toLocaleDateString("en-US", {day: "numeric", month: "long", year: "numeric", timeZone: "UTC"});

    return(
        <header className="flex flex-col gap-8">
            <Link to="/blogs" className="self-start flex items-center gap-1.5 font-mono text-xs uppercase text-card-foreground/70 hover:underline">
                <ArrowLeft className="size-3.5"/>
                All blogs
            </Link>
            <div className="flex flex-col gap-3">
                <p className="font-mono text-xs uppercase text-card-foreground/70">
                    {blog.category} · <time dateTime={blog.date.toISOString()}>{formattedDate}</time>
                </p>
                <h1 className="font-serif text-3xl md:text-4xl leading-tight">{blog.title}</h1>
                <p className="text-lg leading-relaxed text-card-foreground/80">{blog.summary}</p>
            </div>
            <img src={blog.cover} alt={blog.coverAltText} className="w-full max-h-96 object-contain rounded-sm"/>
        </header>
    )
}