//Content:
import {fullName} from "@my-portfolio/shared-data/about-me";
import {writings} from "@my-portfolio/shared-data/my-writings";
import {youtubeChannel} from "@my-portfolio/shared-data/my-videos";
//Components:
import {NotebookPen} from "lucide-react";
import {Book} from "./book/book";
import {ContentsPage} from "./book/contents-page";
import {WritingPage} from "./writings-and-videos/writing-page";
import {WritingCoverPage} from "./writings-and-videos/writing-cover-page";
import {VideosPage} from "./writings-and-videos/videos-page";

//Writings & Videos Card:
export function WritingsAndVideosCard()
{
    const videosPageNumber = 2 + writings.length * 2;

    return(
        <Book
            title="Writing & videos"
            author={fullName}
            coverClassName="bg-linear-to-b from-sky-100 to-sky-300 text-sky-800 dark:from-sky-900 dark:to-sky-950 dark:text-sky-200"
            coverIllustration={<NotebookPen size={128} strokeWidth={2} absoluteStrokeWidth className="opacity-80"/>}
            renderPages={(goToPage) =>
            [
                <ContentsPage
                    goToPage={goToPage}
                    entries={[
                        ...writings.map((writing, index) => ({title: writing.title, subtitle: writing.category, pageNumber: 2 + index * 2})),
                        {title: youtubeChannel.name, subtitle: "YouTube videos", pageNumber: videosPageNumber},
                    ]}
                />,
                ...writings.flatMap((writing) =>
                [
                    <WritingPage writing={writing}/>,
                    <WritingCoverPage writing={writing}/>,
                ]),
                <VideosPage/>,
            ]}
        />
    )
}
