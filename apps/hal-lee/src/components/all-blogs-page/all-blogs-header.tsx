//Content:
import {blogCategories} from "@my-portfolio/shared-data/types/blogs";
//Components:
import {Link} from "@tanstack/react-router";
import {Input} from "@/components/ui/input"
import {NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger} from "@/components/ui/navigation-menu";
import { Button } from "../ui/button";


//All Blogs Filter Header:
export function AllBlogsFilterHeader()
{
    return(
        <section className="p-5 flex flex-col items-center md:flex-row md:justify-between md:items-center gap-4">
            <h1 className="text-5xl font-bold">All Blogs</h1>
            <NavigationMenu className={"flex flex-col md:flex-row"}>
                <NavigationMenuList className={"w-full p-2 flex flex-col md:flex-row justify-center items-center"}>
                    <div className="flex justify-center items-center">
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
                    </div>
                    <NavigationMenuItem className={"w-full"}>
                            <Input defaultValue={"search blogs..."}/>
                    </NavigationMenuItem>
                </NavigationMenuList>
                <Button className={"w-full md:w-fit"}>Search</Button>
            </NavigationMenu>
        </section>
    )
}