import {aboutMyself} from "@my-portfolio/content/about-the-person/basic-information";
import {groupedLinks} from "@my-portfolio/content/about-the-person/contact-details-and-links";

export function Footer()
{
    return(
        <footer className="p-10 flex flex-col gap-1">
            <hr />
            <br />
            <h2 className="font-bold text-2xl">About</h2>
            <p>{aboutMyself}</p>
            <div className="block md:hidden my-4">
                <h2 className="font-bold text-2xl">Contact</h2>
                <nav className="flex flex-col gap-1">
                {
                    groupedLinks.map(({label, href}, idx) =>
                        <a key={idx} href={href} className="underline">{label}</a>)
                }
                </nav>
            </div>
        </footer>
    )
}