import {Link} from "@tanstack/react-router";
import {PaperSlip} from "./paper-slip";

export function EmptyState()
{
    return(
        <PaperSlip className="items-center p-10 text-center">
            <h2 className="font-serif text-2xl leading-tight">Nothing here</h2>
            <p className="text-sm leading-relaxed text-card-foreground/70">No blog matches these filters. Try fewer topics or a different word.</p>
            <Link to="/blogs" search={{}} className="font-mono text-xs underline">Clear filters</Link>
        </PaperSlip>
    )
}
