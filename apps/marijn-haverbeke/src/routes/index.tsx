//Router:
import {createFileRoute} from '@tanstack/react-router';
export const Route = createFileRoute('/')({component: LandingPage});


import { Projects } from '#/components/projects';

//Page
function LandingPage()
{
    return (
        <main className='p-5 py-10'>
            <Projects/>
        </main>
    );
}