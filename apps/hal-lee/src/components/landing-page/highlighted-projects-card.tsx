//Content:
import {fullName} from "@my-portfolio/content/about-the-person/basic-information";
import {projects} from "@my-portfolio/content/about-the-person/projects";
//Components:
import {Layers} from "lucide-react";
import {Book} from "./book/book";
import {ContentsPage} from "./book/contents-page";
import {ProjectPage} from "./highlighted-projects/project-page";
import {ScreenshotPage} from "./highlighted-projects/screenshot-page";

//Highlighted Projects Card:
export function HighlightedProjectsCard()
{
    return(
        <Book
            title="Highlighted projects"
            author={fullName}
            coverClassName="bg-linear-to-b from-violet-100 to-violet-300 text-violet-800 dark:from-violet-900 dark:to-violet-950 dark:text-violet-200"
            coverIllustration={<Layers size={128} strokeWidth={2} absoluteStrokeWidth className="opacity-80"/>}
            renderPages={(goToPage) =>
            [
                <ContentsPage
                    goToPage={goToPage}
                    entries={projects.map((project, index) => ({title: project.title, subtitle: project.category, pageNumber: 2 + index * 2}))}
                />,
                ...projects.flatMap((project) =>
                [
                    <ProjectPage project={project}/>,
                    <ScreenshotPage project={project}/>,
                ]),
            ]}
        />
    )
}
