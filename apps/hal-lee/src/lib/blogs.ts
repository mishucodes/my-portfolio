import type {Blog, BlogCategories} from "@my-portfolio/shared-data/blogs";
import {blogs} from "@my-portfolio/shared-data/blogs";

//01. Get by slug:
export function getBlogBySlug(slug: string): Blog | null //return null in case blog is not foound
{
    const blog = blogs.find((blog) => blog.slug === slug);
    return blog || null;
}


//02. Get by options:
type BlogSearchParams = {topicsToFilter: BlogCategories[], searchKeywords: string, dateSortType: "asc" | "des"};
export function searchBlogsWithOptions({topicsToFilter, searchKeywords, dateSortType}: BlogSearchParams): Blog[]
{
    let blogsToReturn: Blog[] = [...blogs];

    if(topicsToFilter.length > 0) blogsToReturn = blogs.filter((blog) => topicsToFilter.includes(blog.category));
    
    const cleanedSearchKeywords = searchKeywords.trim().toLowerCase();
    if(cleanedSearchKeywords.length > 0)
        blogsToReturn = blogsToReturn.filter((blog) =>
            {
                if(blog.title.toLowerCase().includes(cleanedSearchKeywords)) return true;
                if(blog.summary.toLowerCase().includes(cleanedSearchKeywords)) return true;
                if(blog.content.toLowerCase().includes(cleanedSearchKeywords)) return true;
                if(blog.category.toLowerCase().includes(cleanedSearchKeywords)) return true;
                return false;
            });

    if(dateSortType === "asc") blogsToReturn.sort((blogA, blogB) => blogA.date < blogB.date ? -1 : 1);
    if(dateSortType === "des") blogsToReturn.sort((blogA, blogB) => blogA.date > blogB.date ? -1 : 1);
    
    return blogsToReturn;
}