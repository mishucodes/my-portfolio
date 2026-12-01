import {cn} from "cn";

type BookCoverProps =
{
    title: string,
    author: string,
    illustration: React.ReactNode,
    className: string,
};

export function BookCover({title, author, illustration, className}: BookCoverProps)
{
    return(
        <span className={cn("relative flex size-full flex-col items-center overflow-hidden px-6 pt-12 pb-6 pl-10 text-center rounded-[4px_12px_12px_4px]", className)}>
            <span aria-hidden="true" className="absolute inset-y-0 left-0 w-6 bg-white/30 dark:bg-white/10 border-r border-black/10"/>
            <span className="text-2xl font-semibold tracking-tight">{title}</span>
            <span aria-hidden="true" className="flex flex-1 items-center justify-center">{illustration}</span>
            <span className="font-mono text-xs uppercase">{author}</span>
        </span>
    )
}
