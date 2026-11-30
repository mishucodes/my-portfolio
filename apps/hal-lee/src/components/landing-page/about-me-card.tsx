//Dependencies:
import {cn} from "cn";
//Content:
import {aboutMyself, availability, fullName, groupedLinks, monochromePortrait, roleTitles} from "@my-portfolio/shared-data/about-me";
import {currentlyLearning, techStack, wantToExplore} from "@my-portfolio/shared-data/tech-stack";

//Receipt Edge:
const receiptTeeth =
{
    background:
        "linear-gradient(135deg, transparent 50%, var(--card) 51%) 0 0 / 10px 5px repeat-x, " +
        "linear-gradient(225deg, transparent 50%, var(--card) 51%) 5px 0 / 10px 5px repeat-x",
};

//Skill Lists:
const skillLists =
[
    {heading: "Tech stack", items: techStack},
    {heading: "Currently learning", items: currentlyLearning},
    {heading: "Want to explore", items: wantToExplore},
];

//About Me Card:
export function AboutMeCard()
{
    return(
        <article className="w-70 shrink-0 text-card-foreground drop-shadow-[4px_4px_8px_rgba(0,0,0,0.15)] dark:drop-shadow-[4px_4px_8px_rgba(0,0,0,0.4)]">
            <div aria-hidden="true" className="h-1.25" style={receiptTeeth}/>
            <div className="flex flex-col gap-5 px-4 py-5 bg-card">
                <header className="flex justify-between gap-4 font-mono text-sm uppercase">
                    <h2 className="font-medium">About me</h2>
                    <span className="text-right">{roleTitles.join(", ")}</span>
                </header>
                <hr className="border-dashed border-card-foreground/30"/>
                <section className="flex flex-col gap-4">
                    <figure className="mx-auto w-48 -rotate-2 p-2 pb-3 bg-white shadow-md dark:bg-neutral-200">
                        <img src={monochromePortrait} alt={`Portrait of ${fullName}`} width={220} height={220} className="w-full aspect-square object-cover"/>
                        <figcaption className="pt-2 text-center font-mono text-xs text-neutral-900">{fullName}</figcaption>
                    </figure>
                    <p className="text-sm leading-snug">{aboutMyself}</p>
                </section>
                {skillLists.map(({heading, items}) => (
                    <section key={heading} className="flex flex-col gap-3 pt-5 border-t border-dashed border-card-foreground/30">
                        <h3 className="font-mono text-sm font-medium uppercase">{heading}</h3>
                        <dl className="flex flex-col gap-2 text-xs">
                            {items.map(({label, value}) => (
                                <div key={label}>
                                    <dt className="font-mono uppercase text-card-foreground/60">{label}</dt>
                                    <dd>{value}</dd>
                                </div>
                            ))}
                        </dl>
                    </section>
                ))}
                <hr className="border-dashed border-card-foreground/30"/>
                <ul className="flex flex-col font-mono text-xs leading-4.5">
                    {groupedLinks.map(({label, href}) => (
                        <li key={label}>
                            <a href={href}>
                                <span aria-hidden="true">-&gt; </span>
                                <span className="underline">{label}</span>
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
            <div aria-hidden="true" className="h-1.25 rotate-180" style={receiptTeeth}/>
        </article>
    )
}
