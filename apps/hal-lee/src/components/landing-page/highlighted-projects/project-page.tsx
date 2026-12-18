import type {Project} from "@my-portfolio/content/about-the-person/projects";

export function ProjectPage({project}: {project: Project})
{
    return(
        <article className="flex size-full flex-col gap-4 px-8 pt-12 pb-12">
            <header className="flex items-center gap-3">
                <img src={project.icon} alt="" width={40} height={40} className="size-10 shrink-0 p-1.5 rounded-md bg-white object-contain"/>
                <div className="flex flex-col">
                    <p className="font-mono text-[10px] uppercase text-card-foreground/70">{project.category} project</p>
                    <h3 className="font-serif text-xl">{project.title}</h3>
                </div>
            </header>
            <p className="text-sm leading-relaxed">{project.description}</p>
            <a
                href={project.link}
                onClick={(event) => event.stopPropagation()}
                className="mt-auto self-start font-mono text-xs underline"
            >
                Visit {new URL(project.link).hostname}
            </a>
        </article>
    )
}
