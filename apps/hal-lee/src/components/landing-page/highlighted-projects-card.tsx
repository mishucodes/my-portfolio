//Content:
import {fullName} from "@my-portfolio/shared-data/about-me";
import {projects} from "@my-portfolio/shared-data/projects";
//Components:
import {Book} from "./highlighted-projects/book";
import {ContentsPage} from "./highlighted-projects/contents-page";
import {ProjectPage} from "./highlighted-projects/project-page";
import {ScreenshotPage} from "./highlighted-projects/screenshot-page";

//Highlighted Projects Card:
export function HighlightedProjectsCard()
{
    return(
        <Book
            title="Highlighted projects"
            author={fullName}
            coverClassName="bg-rose-900 text-rose-50 dark:bg-rose-950"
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
