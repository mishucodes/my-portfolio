import {cn} from "cn";

type BookPageProps =
{
    side: "left" | "right",
    pageNumber: number,
    id?: string,
    children: React.ReactNode,
};

export function BookPage({side, pageNumber, id, children}: BookPageProps)
{
    return(
        <div id={id} className={cn("relative size-full overflow-hidden bg-card text-card-foreground", side === "left" ? "rounded-l-lg" : "rounded-r-lg")}>
            <div aria-hidden="true" className={cn("absolute inset-y-0 w-8 from-black/10 to-transparent", side === "left" ? "right-0 bg-linear-to-l" : "left-0 bg-linear-to-r")}/>
            <div className="relative size-full">{children}</div>
            <span className={cn("absolute bottom-3 font-mono text-[10px] text-card-foreground/70", side === "left" ? "left-4" : "right-4")}>{pageNumber}</span>
        </div>
    )
}
