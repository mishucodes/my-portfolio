import {videos, youtubeChannel} from "@my-portfolio/content/about-the-person/videos";
import {formatMonthYear} from "./format-date";

export function VideosPage()
{
    return(
        <section className="flex size-full flex-col gap-6 px-8 pt-12 pb-12">
            <header className="flex flex-col gap-2">
                <p className="font-mono text-[10px] uppercase text-card-foreground/70">YouTube</p>
                <h3 className="font-serif text-xl">{youtubeChannel.name}</h3>
            </header>
            {videos.length > 0 && (
                <ol className="flex flex-col gap-3">
                    {videos.map(({title, link, date}) => (
                        <li key={link} className="flex flex-col">
                            <a href={link} onClick={(event) => event.stopPropagation()} className="text-sm hover:underline">{title}</a>
                            <time dateTime={date.toISOString()} className="text-[11px] text-card-foreground/70">{formatMonthYear(date)}</time>
                        </li>
                    ))}
                </ol>
            )}
            <a
                href={youtubeChannel.link}
                onClick={(event) => event.stopPropagation()}
                className="mt-auto self-start font-mono text-xs underline"
            >
                Watch on YouTube
            </a>
        </section>
    )
}
