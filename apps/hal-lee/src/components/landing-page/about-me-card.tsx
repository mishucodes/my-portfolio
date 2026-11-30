//Content:
import {aboutMyself, availability, fullName, groupedLinks, monochromePortrait, roleTitles} from "@my-portfolio/shared-data/about-me";

//Receipt Edge:
const receiptTeeth =
{
    background:
        "linear-gradient(135deg, transparent 50%, white 51%) 0 0 / 10px 5px repeat-x, " +
        "linear-gradient(225deg, transparent 50%, white 51%) 5px 0 / 10px 5px repeat-x",
};

//About Me Card:
export function AboutMeCard()
{
    return(
        <article className="w-70 shrink-0 text-neutral-900 drop-shadow-[4px_4px_8px_rgba(0,0,0,0.15)]">
            <div aria-hidden="true" className="h-1.25" style={receiptTeeth}/>
            <div className="flex flex-col gap-5 px-4 py-5 bg-white">
                <header className="flex justify-between font-mono text-sm uppercase">
                    <h2 className="font-medium">About me</h2>
                    <span>{fullName}</span>
                </header>
                <div className="border-t border-dashed border-black/30"/>
                <section className="flex flex-col gap-2">
                    <img src={monochromePortrait} alt={`Portrait of ${fullName}`} width={220} height={220} className="w-full h-43 object-cover"/>
                    <p className="text-sm leading-snug">{aboutMyself}</p>
                </section>
                <div className="border-t border-dashed border-black/30"/>
                <dl className="flex flex-col gap-3 font-mono text-xs font-medium">
                    <div className="flex items-center gap-1">
                        <dt className="flex-1 flex items-center gap-1 uppercase">
                            Role
                            <span aria-hidden="true" className="flex-1 border-t border-dotted border-black/30"/>
                        </dt>
                        <dd>{roleTitles.join(", ")}</dd>
                    </div>
                    <div className="flex items-center gap-1">
                        <dt className="flex-1 flex items-center gap-1 uppercase">
                            Status
                            <span aria-hidden="true" className="flex-1 border-t border-dotted border-black/30"/>
                        </dt>
                        <dd>{availability.isAvailable ? "Available" : "Busy"}</dd>
                    </div>
                </dl>
                <div className="border-t border-dashed border-black/30"/>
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
