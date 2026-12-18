import type {Project} from "@my-portfolio/content/about-the-person/projects";

export function ScreenshotPage({project}: {project: Project})
{
    return(
        <figure className="flex size-full flex-col justify-center gap-3 px-6 py-12">
            <img src={project.screenshot} alt={`Screenshot of ${project.title}`} loading="lazy" className="w-full aspect-16/10 object-cover object-top rounded-md border border-card-foreground/15 shadow-md"/>
            <figcaption className="text-center font-mono text-[10px] uppercase text-card-foreground/70">{project.title}</figcaption>
        </figure>
    )
}
