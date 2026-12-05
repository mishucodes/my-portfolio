import {PaperSlip} from "./paper-slip";

export function PendingState()
{
    return(
        <main className="flex justify-center p-5 sm:p-10">
            <PaperSlip className="items-center p-10">
                <p role="status" className="font-mono text-xs uppercase text-card-foreground/70">Fetching the blogs...</p>
            </PaperSlip>
        </main>
    )
}
