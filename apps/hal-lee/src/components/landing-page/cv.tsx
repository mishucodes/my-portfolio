//Dependencies:
import {cn} from "cn";
//Content:
import {cvFile} from "@my-portfolio/content/shared-across-the-website/downloads";
import {fullName, roleTitles} from "@my-portfolio/content/about-the-person/basic-information";
//Components:
import {Download, Paperclip} from "lucide-react";
import {buttonVariants} from "#/components/ui/button";

//Decorative text lines (percent widths):
const fakeLines = [100, 92, 96, 70, 100, 88, 60];

//CV:
export function CV()
{
    return(
        <article className="relative w-70 shrink-0 aspect-[1/1.414] rotate-1 flex flex-col gap-5 p-6 pt-8 rounded-sm bg-card text-card-foreground drop-shadow-[4px_4px_8px_rgba(0,0,0,0.15)] dark:drop-shadow-[4px_4px_8px_rgba(0,0,0,0.4)]">
            <Paperclip aria-hidden="true" size={36} strokeWidth={1.5} absoluteStrokeWidth className="absolute -top-4 left-6 -rotate-12 text-neutral-500"/>
            <header className="flex flex-col gap-1">
                <h2 className="font-mono text-[10px] uppercase text-card-foreground/70">Curriculum vitae</h2>
                <p className="font-serif text-2xl leading-tight">{fullName}</p>
                <p className="text-sm text-card-foreground/70">{roleTitles.join(", ")}</p>
            </header>
            <hr className="border-card-foreground/20"/>
            <div aria-hidden="true" className="flex flex-col gap-2.5">
                {fakeLines.map((width, index) => (
                    <span key={index} className="h-1.5 rounded-full bg-card-foreground/10" style={{width: `${width}%`}}/>
                ))}
            </div>
            <div className="mt-auto flex items-center gap-4">
                <a href={cvFile} download={`${fullName} CV.pdf`} className={cn(buttonVariants({variant: "default"}), "px-4")}>
                    <Download/>
                    Download PDF
                </a>
                <a href={cvFile} className="font-mono text-xs underline">View</a>
            </div>
        </article>
    )
}
