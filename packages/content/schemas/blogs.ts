import {z} from "zod";
import {blogCategories} from "../types/blogs";

export const schemaToFilterBlogs =  z.object(
    {
        topics_to_filter: z.array(z.enum(blogCategories)).default([]),
        search_keywords: z.string().default(""),
        date_sort_type: z.enum(["asc", "desc"]).default("desc")
    });
export type SchemaToFilterBlogs = z.infer<typeof schemaToFilterBlogs>;