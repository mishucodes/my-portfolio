//Router:
export const Route = createFileRoute('/')(
    {
        component: LandingPage,
        head: () =>
        {
            const {meta, links} = pageSEO({...pageCopy.home, path: '/'});
            return {meta, links, scripts: [jsonLDScript(personJSONLD)]};
        },
    });
import {createFileRoute} from '@tanstack/react-router';
//SEO:
import {pageCopy} from '@my-portfolio/shared-data/data/site';
import {jsonLDScript, pageSEO, personJSONLD} from '@my-portfolio/shared-data/lib/seo';
//Components:
import {AboutMeCard} from '#/components/landing-page/about-me-card';
import {CareerCard} from '#/components/landing-page/career-card';
import {HighlightedProjectsCard} from '#/components/landing-page/highlighted-projects-card';
import {ToolboxCard} from '#/components/landing-page/toolbox-card';
import {BlogsAndVideosCard} from '#/components/landing-page/blogs-and-videos-card';
import {CV} from '#/components/landing-page/cv';


//Page:
function LandingPage()
{
    return (
        <main className='flex flex-col sm:flex-row justify-start items-center gap-10 sm:overflow-auto scrollbar-none'>
            <AboutMeCard/>
            <CareerCard/>
            <HighlightedProjectsCard/>
            <ToolboxCard/>
            <BlogsAndVideosCard/>
            <CV/>
        </main>
    )
}