import type {Blog} from "@my-portfolio/shared-data/types/blogs";
import {Link} from "@tanstack/react-router";
import {formatMonthYear} from "#/components/landing-page/blogs-and-videos/format-date";
import {playPageTurnSound, playSound} from "#/lib/sounds";

function playHoverSound(event: React.PointerEvent<HTMLElement>)
{
    if(event.pointerType === "mouse") void playPageTurnSound(0.35);
}

export function BlogCard({blog}: {blog: Blog})
{
    return(
        <article onPointerEnter={playHoverSound} className="relative grid md:grid-cols-2 rounded-lg bg-card text-card-foreground drop-shadow-[4px_4px_8px_rgba(0,0,0,0.15)] dark:drop-shadow-[4px_4px_8px_rgba(0,0,0,0.4)] transition-transform hover:-translate-y-1 motion-reduce:transition-none has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-foreground">
            <span aria-hidden="true" className="hidden md:block absolute inset-y-0 left-1/2 w-16 -translate-x-1/2 bg-linear-to-r from-transparent via-black/10 to-transparent"/>
            <div className="order-2 md:order-1 flex flex-col gap-4 px-8 pb-8 md:p-10">
                <p className="font-mono text-[10px] uppercase text-card-foreground/70">
                    {blog.category} · <time dateTime={blog.date.toISOString()}>{formatMonthYear(blog.date)}</time>
                </p>
                <h2 className="font-serif text-2xl leading-snug">
                    <Link to="/blogs/$slug" params={{slug: blog.slug}} onClick={() => void playSound("bookOpen")} className="outline-none after:absolute after:inset-0">
                        {blog.title}
                    </Link>
                </h2>
                <p className="text-sm leading-relaxed">{blog.summary}</p>
                <span aria-hidden="true" className="mt-auto pt-2 font-mono text-xs underline">Read the blog -&gt;</span>
            </div>
            <figure className="order-1 md:order-2 flex items-center justify-center p-8 md:p-10">
                <img src={blog.cover} alt={blog.coverAltText} loading="lazy" className="h-64 md:h-72 w-auto max-w-full object-contain rounded-sm shadow-md"/>
            </figure>
        </article>
    )
}
