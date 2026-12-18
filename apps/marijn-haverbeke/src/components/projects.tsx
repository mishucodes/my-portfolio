//Content:
import {projects} from "@my-portfolio/content/about-the-person/projects";

//Component:
export function Projects()
{
    return(
        <>
            <h2 className='text-4xl sm:text-5xl font-bold'>Projects</h2>
            <br />
            <section className='flex flex-col gap-5'>
            {
                projects.map(({title, description, link, icon, bgcLight, bgcDark}, idx) =>
                    <a key={idx} href={link} target="_blank" rel="noopener noreferrer" className='flex justify-start items-center gap-5'>
                        <div className={`${bgcLight} ${bgcDark} h-20 w-20 sm:h-24 sm:w-24 rounded-full flex justify-center items-center shrink-0`}>
                            <img src={icon} alt={title} className='h-9/12 w-9/12' />
                        </div>
                        <div>
                            <h3 className='font-bold text-2xl sm:text-3xl'>{title}</h3>
                            <p className="opacity-75">{description}</p>
                        </div>
                    </a>)
            }
            </section>
        </>
    )
}