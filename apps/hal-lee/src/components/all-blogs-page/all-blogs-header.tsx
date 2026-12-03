//Content:
import {blogCategories} from "@my-portfolio/shared-data/blogs";
//Components:
import {Link} from "@tanstack/react-router";
import {Input} from "@/components/ui/input"
import {NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger} from "@/components/ui/navigation-menu";


//All Blogs Filter Header:
export function AllBlogsFilterHeader()
{
    return(
        <section className="flex justify-between items-center">
            <h1 className="text-5xl font-bold">All Blogs</h1>
            <NavigationMenu>
                <NavigationMenuList>
                    <NavigationMenuItem>
                        <NavigationMenuTrigger>Filter by Topic</NavigationMenuTrigger>
                        <NavigationMenuContent>
                            {
                                blogCategories.map(category =>
                                    <NavigationMenuLink key={category} render={<Link to="/blogs">{category}</Link>}/>)
                            }
                        </NavigationMenuContent>
                    </NavigationMenuItem>
                    <NavigationMenuItem>
                        <NavigationMenuTrigger>Sort by date</NavigationMenuTrigger>
                        <NavigationMenuContent>
                                <NavigationMenuLink render={<Link to="/blogs">Ascending</Link>}/>
                                <NavigationMenuLink render={<Link to="/blogs">Descending</Link>}/>
                        </NavigationMenuContent>
                    </NavigationMenuItem>
                    <NavigationMenuItem>
                            <Input defaultValue={"search blogs..."}/>
                    </NavigationMenuItem>
                </NavigationMenuList>
            </NavigationMenu>
        </section>
    )
}