import {cn} from "cn";

type BookCoverProps =
{
    title: string,
    author: string,
    className: string,
};

export function BookCover({title, author, className}: BookCoverProps)
{
    return(
        <span className={cn("relative flex size-full flex-col justify-between overflow-hidden p-6 pl-10 text-left rounded-[4px_12px_12px_4px]", className)}>
            <span aria-hidden="true" className="absolute inset-y-0 left-0 w-6 bg-linear-to-r from-black/30 to-transparent"/>
            <span aria-hidden="true" className="absolute inset-y-0 left-6 w-px bg-white/15"/>
            <span className="flex flex-col gap-3">
                <span className="font-serif text-2xl leading-tight">{title}</span>
                <span aria-hidden="true" className="border-t-4 border-double border-current opacity-40"/>
            </span>
            <span className="font-mono text-xs uppercase opacity-70">{author}</span>
        </span>
    )
}
