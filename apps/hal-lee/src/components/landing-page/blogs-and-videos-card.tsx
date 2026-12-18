//Content:
import {fullName} from "@my-portfolio/content/about-the-person/basic-information";
import {searchBlogsWithOptions} from "@my-portfolio/content/lib/blogs";
import {youtubeChannel} from "@my-portfolio/content/about-the-person/videos";
//Components:
import {NotebookPen} from "lucide-react";
import {Book} from "./book/book";
import {ContentsPage} from "./book/contents-page";
import {BlogPage} from "./blogs-and-videos/blog-page";
import {BlogCoverPage} from "./blogs-and-videos/blog-cover-page";
import {VideosPage} from "./blogs-and-videos/videos-page";

//Blogs & Videos Card:
export function BlogsAndVideosCard()
{
    const blogs = searchBlogsWithOptions({topics_to_filter: [], search_keywords: "", date_sort_type: "desc"});
    const videosPageNumber = 2 + blogs.length * 2;

    return(
        <Book
            title="Blogs & Videos"
            author={fullName}
            coverClassName="bg-linear-to-b from-sky-100 to-sky-300 text-sky-800 dark:from-sky-900 dark:to-sky-950 dark:text-sky-200"
            coverIllustration={<NotebookPen size={128} strokeWidth={2} absoluteStrokeWidth className="opacity-80"/>}
            renderPages={(goToPage) =>
            [
                <ContentsPage
                    goToPage={goToPage}
                    entries={[
                        ...blogs.map((blog, index) => ({title: blog.title, subtitle: blog.category, pageNumber: 2 + index * 2})),
                        {title: youtubeChannel.name, subtitle: "YouTube videos", pageNumber: videosPageNumber},
                    ]}
                />,
                ...blogs.flatMap((blog) =>
                [
                    <BlogPage blog={blog}/>,
                    <BlogCoverPage blog={blog}/>,
                ]),
                <VideosPage/>,
            ]}
        />
    )
}
