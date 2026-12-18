import {blogCategories} from "../types/blogs";
import type {Blog, BlogCategoriesUnion} from "../types/blogs";
import {blogs} from "../about-the-person/blogs";
import type {SchemaToFilterBlogs} from "../schemas/blogs";

//01. Get by slug:
export function getBlogBySlug(slug: string): Blog | null
{
    const blog = blogs.find((blog) => blog.slug === slug);
    return blog || null;
}


//02. Get by options:
type BlogSearchParams = SchemaToFilterBlogs;
export function searchBlogsWithOptions({topics_to_filter, search_keywords, date_sort_type}: BlogSearchParams): Blog[]
{
    let blogsToReturn: Blog[] = [...blogs];

    if(topics_to_filter.length > 0) blogsToReturn = blogs.filter((blog) => topics_to_filter.includes(blog.category));
    
    const cleanedSearchKeywords = search_keywords.trim().toLowerCase();
    if(cleanedSearchKeywords.length > 0)
        blogsToReturn = blogsToReturn.filter((blog) =>
            {
                if(blog.title.toLowerCase().includes(cleanedSearchKeywords)) return true;
                if(blog.summary.toLowerCase().includes(cleanedSearchKeywords)) return true;
                if(blog.content.toLowerCase().includes(cleanedSearchKeywords)) return true;
                if(blog.category.toLowerCase().includes(cleanedSearchKeywords)) return true;
                return false;
            });

    if(date_sort_type === "asc") blogsToReturn.sort((blogA, blogB) => blogA.date < blogB.date ? -1 : 1);
    if(date_sort_type === "desc") blogsToReturn.sort((blogA, blogB) => blogA.date > blogB.date ? -1 : 1);
    
    return blogsToReturn;
}


//03. Get categories that have blogs:
export function getBlogCategoriesInUse(): BlogCategoriesUnion[]
{
    return blogCategories.filter((category) => blogs.some((blog) => blog.category === category));
}
