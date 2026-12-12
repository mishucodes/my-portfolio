//Content:
import type {BlogCategoriesUnion} from "@my-portfolio/shared-data/types/blogs";
import {getBlogCategoriesInUse} from "@my-portfolio/shared-data/lib/blogs";
import {schemaToFilterBlogs} from "@my-portfolio/shared-data/schemas/blogs";
import type {SchemaToFilterBlogs} from "@my-portfolio/shared-data/schemas/blogs";
//Dependencies:
import {useId} from "react";
import {cn} from "cn";
import {Link, useNavigate, useSearch} from "@tanstack/react-router";
//Components:
import {Button} from "#/components/ui/button";
import {PaperSlip} from "./paper-slip";

const defaultFilters = schemaToFilterBlogs.parse({});
const blogCategoriesInUse = getBlogCategoriesInUse();
const sortOptions: {value: SchemaToFilterBlogs["date_sort_type"], label: string}[] =
[
    {value: "desc", label: "Newest first"},
    {value: "asc", label: "Oldest first"},
];
const labelClassName = "font-mono text-[10px] uppercase text-card-foreground/70";
const pillClassName = "px-2 py-0.5 rounded-full border font-mono text-[10px] uppercase cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-card-foreground";
const selectedPillClassName = "bg-card-foreground text-card border-card-foreground";
const unselectedPillClassName = "border-card-foreground/40 hover:border-card-foreground";


//All Blogs Filter Header:
export function AllBlogsFilterHeader({resultCount}: {resultCount: number})
{
    const {topics_to_filter, search_keywords, date_sort_type} = useSearch({from: "/blogs/"});
    const navigate = useNavigate({from: "/blogs/"});
    const id = useId();

    const hasActiveFilters =
        topics_to_filter.length > 0
        || search_keywords !== defaultFilters.search_keywords
        || date_sort_type !== defaultFilters.date_sort_type;

    function toggleTopic(topic: BlogCategoriesUnion)
    {
        const nextTopics = topics_to_filter.includes(topic)
            ? topics_to_filter.filter((selectedTopic) => selectedTopic !== topic)
            : [...topics_to_filter, topic];
        void navigate({search: (previous) => ({...previous, topics_to_filter: nextTopics})});
    }

    function sortBy(sortType: SchemaToFilterBlogs["date_sort_type"])
    {
        void navigate({search: (previous) => ({...previous, date_sort_type: sortType})});
    }

    function searchBlogs(event: React.FormEvent<HTMLFormElement>)
    {
        event.preventDefault();
        const keywords = new FormData(event.currentTarget).get("keywords");
        void navigate({search: (previous) => ({...previous, search_keywords: typeof keywords === "string" ? keywords.trim() : ""})});
    }

    return(
        <PaperSlip>
            <header className="flex flex-wrap justify-between items-baseline gap-x-4 gap-y-1">
                <h1 className="font-serif text-2xl leading-tight">Blogs</h1>
                <div className="flex gap-3 font-mono text-[10px] uppercase text-card-foreground/70">
                    <p role="status">{resultCount} {resultCount === 1 ? "blog" : "blogs"}</p>
                    {hasActiveFilters && (
                        <Link to="/blogs" search={{}} className="underline text-card-foreground">Clear filters</Link>
                    )}
                </div>
            </header>

            <form key={search_keywords} role="search" onSubmit={searchBlogs} className="flex flex-col gap-2">
                <label htmlFor={`${id}-keywords`} className={labelClassName}>Search</label>
                <div className="flex items-end gap-3">
                    <input
                        id={`${id}-keywords`}
                        name="keywords"
                        type="search"
                        defaultValue={search_keywords}
                        placeholder="Title, topic or any word..."
                        className="flex-1 min-w-0 h-9 bg-transparent border-b border-card-foreground/30 text-base md:text-sm placeholder:text-card-foreground/50 outline-none focus-visible:border-card-foreground"
                    />
                    <Button type="submit" className="px-4">Search</Button>
                </div>
            </form>

            <hr className="border-dashed border-card-foreground/30"/>

            <div className="flex flex-wrap justify-between gap-x-8 gap-y-4">
                <div role="group" aria-labelledby={`${id}-topics`} className="flex flex-col gap-2">
                    <h2 id={`${id}-topics`} className={labelClassName}>Topics</h2>
                    <div className="flex flex-wrap gap-1.5">
                        {blogCategoriesInUse.map((topic) => (
                            <button
                                key={topic}
                                type="button"
                                aria-pressed={topics_to_filter.includes(topic)}
                                onClick={() => toggleTopic(topic)}
                                className={cn(pillClassName, topics_to_filter.includes(topic) ? selectedPillClassName : unselectedPillClassName)}
                            >
                                {topic}
                            </button>
                        ))}
                    </div>
                </div>
                <div role="group" aria-labelledby={`${id}-sort`} className="flex flex-col gap-2">
                    <h2 id={`${id}-sort`} className={labelClassName}>Sort by date</h2>
                    <div className="flex flex-wrap gap-1.5">
                        {sortOptions.map(({value, label}) => (
                            <button
                                key={value}
                                type="button"
                                aria-pressed={date_sort_type === value}
                                onClick={() => sortBy(value)}
                                className={cn(pillClassName, date_sort_type === value ? selectedPillClassName : unselectedPillClassName)}
                            >
                                {label}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </PaperSlip>
    )
}
