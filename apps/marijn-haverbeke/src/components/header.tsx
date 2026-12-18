//Content:
import {fullName, roleTitles} from "@my-portfolio/content/about-the-person/basic-information";
import {groupedLinks} from "@my-portfolio/content/about-the-person/contact-details-and-links";
import { ModeToggle } from "./ui/theme/mode-toggle";

//Component:
export function Header()
{
    return(
        <header className='bg-red-500/5 p-10 flex flex-col gap-2'>
            <div className='flex justify-between items-center'>
                <h1 className='font-bold text-3xl sm:text-5xl'>{fullName}</h1>
                <ModeToggle/>
            </div>
            <div className='flex justify-between items-center'>
                <span className='capitalize'>{roleTitles.join(", ")}</span>
                <nav className='hidden md:flex gap-2 capitalize'>
                    {
                        groupedLinks.map(({label, href}, idx) =>
                            <a key={idx} href={href} className='hover:underline'>{label}</a>)
                    }
                </nav>
            </div>
            <hr />
        </header>
    )
}