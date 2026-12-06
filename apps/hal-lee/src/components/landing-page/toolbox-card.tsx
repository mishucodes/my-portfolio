//Content:
import {currentlyLearning, techStack} from "@my-portfolio/shared-data/data/tech-stack";

//Toolbox Card:
export function ToolboxCard()
{
    return(
        <article className="w-80 shrink-0 flex flex-col gap-5 p-5 rounded-lg bg-stone-200 dark:bg-stone-700 bg-[radial-gradient(circle,rgb(0_0_0/0.2)_1.5px,transparent_2px)] bg-size-[18px_18px] drop-shadow-[4px_4px_8px_rgba(0,0,0,0.15)] dark:drop-shadow-[4px_4px_8px_rgba(0,0,0,0.4)]">
            <h2 className="self-start px-3 py-1 rounded-sm bg-white font-mono text-sm uppercase tracking-widest text-neutral-900 shadow-sm">Toolbox</h2>
            {techStack.map(({label, value}) => (
                <section key={label} className="flex flex-col gap-2">
                    <h3 className="font-mono text-xs uppercase text-stone-700 dark:text-stone-300">{label}</h3>
                    <ul className="flex flex-wrap gap-1.5">
                        {value.split(", ").map((tool) => (
                            <li key={tool} className="px-2 py-0.5 rounded-sm bg-neutral-900 font-mono text-[11px] uppercase tracking-wide text-white shadow-sm even:-rotate-1">{tool}</li>
                        ))}
                    </ul>
                </section>
            ))}
            <section className="flex flex-col gap-2 pt-4 border-t border-dashed border-stone-500">
                <h3 className="font-mono text-xs uppercase text-stone-700 dark:text-stone-300">Currently learning</h3>
                <ul className="flex flex-wrap gap-1.5">
                    {currentlyLearning.map(({label, value}) => (
                        <li key={label} className="px-2 py-0.5 rounded-sm bg-yellow-300 font-mono text-[11px] uppercase tracking-wide text-neutral-900 shadow-sm even:rotate-1">{value}</li>
                    ))}
                </ul>
            </section>
        </article>
    )
}
