//Router:
import {createFileRoute} from '@tanstack/react-router';
export const Route = createFileRoute('/')({component: LandingPage});

//Content:
import {fullName} from "@my-portfolio/shared-data/about-me";

//Page
function LandingPage()
{
    return (
        <main>
            <h1>{fullName}</h1>
        </main>
    );
}