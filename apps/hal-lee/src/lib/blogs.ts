import type {Blog} from "@my-portfolio/shared-data/blogs";
import {blogs} from "@my-portfolio/shared-data/blogs";

export function getBlog(slug: string): Blog | null //return null in case blog is not foound
{
    const blog = blogs.find((blog) => blog.slug === slug);
    return blog || null;
}