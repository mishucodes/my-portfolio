import {Link} from "@tanstack/react-router";
import {PaperSlip} from "./paper-slip";

export function ErrorState()
{
    return(
        <main className="flex justify-center p-5 sm:p-10">
            <PaperSlip className="items-center p-10 text-center">
                <h1 className="font-serif text-2xl leading-tight">Couldn't load the blogs</h1>
                <p className="text-sm leading-relaxed text-card-foreground/70">Something in the address may be off. Starting fresh usually fixes it.</p>
                <Link to="/blogs" search={{}} className="font-mono text-xs underline">Show all blogs</Link>
            </PaperSlip>
        </main>
    )
}
