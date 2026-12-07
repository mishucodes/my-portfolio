//Router:
import {createFileRoute} from '@tanstack/react-router';
export const Route = createFileRoute('/robots.txt')(
    {
        server:
            {
                handlers:
                    {
                        GET: () => new Response(robotsFile(), {headers: {'Content-Type': 'text/plain; charset=utf-8'}}),
                    },
            },
    });
//Lib functions:
import {robotsFile} from '@my-portfolio/shared-data/lib/seo';
