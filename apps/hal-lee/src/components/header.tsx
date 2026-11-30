//Dependencies:
import {cn} from "cn";
//Content:
import {fullName, githubProfileLink, linkedinProfileLink, twitterProfileLink} from "@my-portfolio/shared-data/about-me";
//Shadcn classes:
import {buttonVariants} from "./ui/button";
//Components:
import {Link} from "@tanstack/react-router";
import {ModeToggle} from "./ui/theme/mode-toggle";
import {NotebookPen} from "lucide-react";
import {FaGithub, FaLinkedin, FaTwitter} from "react-icons/fa";


//Header:
export function Header()
{
    return(
        <header className="bg-black/10 w-screen p-5 flex justify-between items-center">
            <Link to="/" className="text-xl">{fullName}</Link>
            <div className="flex justify-center items-center gap-10">
                <nav className="flex justify-center items-center gap-4">
                    <Link to="/" className={cn(buttonVariants({variant: "outline"}), "text-sm flex justify-center items-center gap-2.5")}>
                        Blogs
                        <NotebookPen/>
                    </Link>
                    <a href={githubProfileLink} target="__blank" referrerPolicy="no-referrer">
                        <FaGithub className="h-7 w-7"/>
                    </a>
                    <a href={linkedinProfileLink} target="__blank" referrerPolicy="no-referrer">
                        <FaLinkedin className="h-7 w-7"/>
                    </a>
                    <a href={twitterProfileLink} target="__blank" referrerPolicy="no-referrer">
                        <FaTwitter className="h-7 w-7"/>
                    </a>
                </nav>
                <div className="hidden sm:block">
                    <ModeToggle/>
                </div>
            </div>
        </header>
    )
}