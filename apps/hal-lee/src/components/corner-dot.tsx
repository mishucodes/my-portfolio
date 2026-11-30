import {cn} from "cn";

export function CornerDot({className}: {className: string})
{
    return <div aria-hidden="true" className={cn("absolute size-2 rounded-full border border-grid-line bg-background", className)}/>;
}
