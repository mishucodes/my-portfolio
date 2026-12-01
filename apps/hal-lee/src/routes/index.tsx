//Router:
export const Route = createFileRoute('/')({component: LandingPage});
import {createFileRoute} from '@tanstack/react-router';
//Components:
import {AboutMeCard} from '#/components/landing-page/about-me-card';
import {CareerCard} from '#/components/landing-page/career-card';
import {HighlightedProjectsCard} from '#/components/landing-page/highlighted-projects-card';
import {ToolboxCard} from '#/components/landing-page/toolbox-card';
import {WritingsAndVideosCard} from '#/components/landing-page/writings-and-videos-card';
import {CV} from '#/components/landing-page/cv';


//Page:
function LandingPage()
{
    return (
        <main className='flex flex-col sm:flex-row justify-start items-center gap-10 overflow-auto scrollbar-none'>
            <AboutMeCard/>
            <CareerCard/>
            <HighlightedProjectsCard/>
            <ToolboxCard/>
            <WritingsAndVideosCard/>
            <CV/>
        </main>
    )
}