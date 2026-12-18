//Basic Imports:
import {HeadContent, Scripts, createRootRoute} from '@tanstack/react-router';
import {TanStackRouterDevtoolsPanel} from '@tanstack/react-router-devtools';
import {TanStackDevtools} from '@tanstack/react-devtools';
import appCss from '../styles.css?url';

//Content:
import {aboutMyself, fullName, roleTitles} from '@my-portfolio/content/about-the-person/basic-information';
//Components:
import {ThemeProvider} from '#/components/ui/theme/theme-provider';
import {Header} from '#/components/header';
import {Footer} from '#/components/footer';

//Metadata:
export const Route = createRootRoute(
    {
        head: () => (
            {
                meta:
                    [
                        {charSet: 'utf-8'},
                        {name: 'viewport', content: 'width=device-width, initial-scale=1'},
                        {title: `${fullName} | ${roleTitles.join(", ")}`},
                        {name: "description", content: aboutMyself}
                    ],
                links: [{rel: 'stylesheet', href: appCss}],
            }),
        shellComponent: RootDocument,
    });

//Layout:
function RootDocument({children}: {children: React.ReactNode})
{
    return (
        <html lang="en" suppressHydrationWarning>
            <head>
                <HeadContent />
            </head>
            <body>
                <ThemeProvider defaultTheme="system" storageKey="theme">
                    <Header/>
                    {children}
                    <Footer/>
                </ThemeProvider>
                <TanStackDevtools
                    config={{position: 'bottom-right'}}
                    plugins={[{name: 'Tanstack Router', render: <TanStackRouterDevtoolsPanel />}]}
                />
                <Scripts />
            </body>
        </html>
    )
}