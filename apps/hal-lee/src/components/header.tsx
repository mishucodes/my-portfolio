//Dependencies:
import {cn} from "cn";
//Content:
import {fullName} from "@my-portfolio/content/about-the-person/basic-information";
import {githubProfileLink, linkedinProfileLink, twitterProfileLink} from "@my-portfolio/content/about-the-person/contact-details-and-links";
//Shadcn classes:
import {buttonVariants} from "./ui/button";
//Components:
import {Link} from "@tanstack/react-router";
import {ModeToggle} from "./ui/theme/mode-toggle";
import {CornerDot} from "./corner-dot";
import {BookOpenText} from "lucide-react";
import {FaGithub, FaLinkedin, FaTwitter} from "react-icons/fa";


//Header:
export function Header()
{
    return(
        <header className="px-4 lg:px-8 border-t border-grid-line">
            <div className="relative mx-auto w-[round(down,100%,20px)] p-5 border-x border-grid-line flex justify-between items-center">
                <CornerDot className="-left-1 -top-1"/>
                <CornerDot className="-right-1 -top-1"/>
                <Link to="/" className="text-xl">{fullName}</Link>
                <div className="flex justify-center items-center gap-10">
                    <nav className="flex justify-center items-center gap-4">
                        <Link to="/blogs" className={cn(buttonVariants({variant: "outline"}), "text-sm flex justify-center items-center gap-2.5")}>
                            Blogs
                            <BookOpenText/>
                        </Link>
                        <a href={githubProfileLink} target="_blank" referrerPolicy="no-referrer" aria-label="GitHub">
                            <FaGithub className="h-7 w-7" aria-hidden="true"/>
                        </a>
                        <a href={linkedinProfileLink} target="_blank" referrerPolicy="no-referrer" aria-label="LinkedIn">
                            <FaLinkedin className="h-7 w-7" aria-hidden="true"/>
                        </a>
                        <a href={twitterProfileLink} target="_blank" referrerPolicy="no-referrer" aria-label="X">
                            <FaTwitter className="h-7 w-7" aria-hidden="true"/>
                        </a>
                    </nav>
                    <div className="hidden sm:block">
                        <ModeToggle/>
                    </div>
                </div>
            </div>
        </header>
    )
}