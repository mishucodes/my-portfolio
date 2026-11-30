//Router:
import {createFileRoute} from '@tanstack/react-router';
export const Route = createFileRoute('/')({component: LandingPage});

//Components:


//Page:
function LandingPage()
{
    return (
        <main>
            <p className='text-5xl'>default font</p>
            <p className='text-5xl font-serif'>serif font</p>
            <p className='text-5xl font-mono'>mono font</p>
        </main>
    )
}