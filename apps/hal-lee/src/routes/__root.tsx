//Dependencies:
import {HeadContent, Scripts, createRootRoute} from '@tanstack/react-router';
import {TanStackRouterDevtoolsPanel} from '@tanstack/react-router-devtools';
import {TanStackDevtools} from '@tanstack/react-devtools';
import appCss from '../styles.css?url';
//SEO:
import {appleTouchIcon, faviconPng, siteLocale, siteName, twitterHandle} from '@my-portfolio/shared-data/data/site';
//Components:
import {ThemeProvider} from '#/components/ui/theme/theme-provider';
import {Header} from '#/components/header';
import {CuttingMat} from '#/components/cutting-mat';

//Metadata:
export const Route = createRootRoute(
    {
        head: () => (
            {
                meta:
                    [
                        {charSet: 'utf-8'},
                        {name: 'viewport', content: 'width=device-width, initial-scale=1'},
                        {title: siteName},
                        {name: 'author', content: siteName},
                        {name: 'theme-color', content: '#1f4a35'},
                        {property: 'og:site_name', content: siteName},
                        {property: 'og:locale', content: siteLocale},
                        {name: 'twitter:card', content: 'summary_large_image'},
                        {name: 'twitter:site', content: twitterHandle},
                        {name: 'twitter:creator', content: twitterHandle},
                    ],
                links:
                    [
                        {rel: 'stylesheet', href: appCss},
                        {rel: 'icon', href: faviconPng, sizes: '48x48', type: 'image/png'},
                        {rel: 'apple-touch-icon', href: appleTouchIcon},
                    ]
            }),
        shellComponent: RootDocument,
    });

//Layout:
function RootDocument({ children }: {children: React.ReactNode})
{
    return (
        <html lang="en" suppressHydrationWarning>
            <head>
                <HeadContent />
            </head>
            <body>
                <ThemeProvider defaultTheme="system" storageKey="theme">
                    <div className="min-h-screen flex flex-col">
                        <div className="h-6 px-4 lg:px-8">
                            <div className="mx-auto w-[round(down,100%,20px)] h-full border-x border-grid-line"/>
                        </div>
                        <Header/>
                        <CuttingMat>{children}</CuttingMat>
                    </div>
                    <TanStackDevtools config={{position: 'bottom-right'}} plugins={[{name: 'Tanstack Router', render: <TanStackRouterDevtoolsPanel />}]}/>
                    <Scripts />
                </ThemeProvider>
            </body>
        </html>
    )
}