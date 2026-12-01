import type {Writing} from "@my-portfolio/shared-data/my-writings";
import {formatMonthYear} from "./format-date";

export function WritingPage({writing}: {writing: Writing})
{
    return(
        <article className="flex size-full flex-col gap-4 px-8 pt-12 pb-12">
            <header className="flex flex-col gap-2">
                <p className="font-mono text-[10px] uppercase text-card-foreground/70">
                    {writing.category} · <time dateTime={writing.date.toISOString()}>{formatMonthYear(writing.date)}</time>
                </p>
                <h3 className="font-serif text-xl leading-snug">{writing.title}</h3>
            </header>
            <p className="text-sm leading-relaxed">{writing.summary}</p>
            <a
                href={`/articles/${writing.slug}`}
                onClick={(event) => event.stopPropagation()}
                className="mt-auto self-start font-mono text-xs underline"
            >
                Read the article
            </a>
        </article>
    )
}
