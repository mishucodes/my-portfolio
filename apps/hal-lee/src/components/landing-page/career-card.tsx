//Content:
import {careerSteps, careerSummary} from "@my-portfolio/content/about-the-person/career";

//Career Card:
export function CareerCard()
{
    return(
        <article className="w-75 shrink-0 drop-shadow-[4px_4px_8px_rgba(0,0,0,0.15)] dark:drop-shadow-[4px_4px_8px_rgba(0,0,0,0.4)]">
            <div className="bg-yellow-100 text-neutral-900 dark:bg-yellow-950 dark:text-yellow-50 [clip-path:polygon(0_0,calc(100%-28px)_0,100%_28px,100%_100%,0_100%)]">
                <header className="flex flex-col gap-1 p-4 border-b border-black/20 dark:border-white/20">
                    <h2 className="text-xl font-semibold">Career</h2>
                    <p className="text-xs leading-snug text-neutral-900/70 dark:text-yellow-50/70">{careerSummary}</p>
                </header>
                <ol>
                    {careerSteps.map(({period, title, description, status}) => (
                        <li key={period} className="grid grid-cols-[5.5rem_1fr] border-b last:border-b-0 border-black/20 dark:border-white/20">
                            <span className="p-3 border-r border-black/20 dark:border-white/20 font-mono text-xs">{period}</span>
                            <div className="flex flex-col gap-1 p-3">
                                <h3 className="flex items-center gap-2 text-sm font-semibold">
                                    {title}
                                    {status !== "past" && (
                                        <span className="px-1.5 rounded-full border border-current font-mono text-[10px] font-normal uppercase">
                                            {status === "present" ? "Now" : "Goal"}
                                        </span>
                                    )}
                                </h3>
                                <p className="text-xs leading-snug text-neutral-900/70 dark:text-yellow-50/70">{description}</p>
                            </div>
                        </li>
                    ))}
                </ol>
            </div>
        </article>
    )
}
