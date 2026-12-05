import {cn} from "cn";

export function PaperSlip({className, children}: {className?: string, children: React.ReactNode})
{
    return(
        <div className={cn("w-full max-w-4xl flex flex-col gap-4 p-6 rounded-sm bg-card text-card-foreground drop-shadow-[4px_4px_8px_rgba(0,0,0,0.15)] dark:drop-shadow-[4px_4px_8px_rgba(0,0,0,0.4)]", className)}>
            {children}
        </div>
    )
}
