//Dependencies:
import {useId, useRef, useState} from "react";
import {cn} from "cn";
//Components:
import {ChevronLeft, ChevronRight, X} from "lucide-react";
import {Button} from "#/components/ui/button";
import {playPageTurnSound, playSound, preloadSounds} from "#/lib/sounds";
import {BookCover} from "./book-cover";
import {BookLeaf} from "./book-leaf";
import {BookPage} from "./book-page";

type BookProps =
{
    title: string,
    author: string,
    coverClassName: string,
    coverIllustration: React.ReactNode,
    renderPages: (goToPage: (pageNumber: number) => void) => React.ReactNode[],
};

//Book:
export function Book({title, author, coverClassName, coverIllustration, renderPages}: BookProps)
{
    const dialogRef = useRef<HTMLDialogElement>(null);
    const [currentLeaf, setCurrentLeaf] = useState(0);
    const id = useId();

    const pages = renderPages(goToPage);
    const paddedPages = pages.length % 2 === 0 ? pages : [...pages, null];
    const leafNumbers = Array.from({length: paddedPages.length / 2}, (_, index) => index + 1);
    const leafCount = leafNumbers.length + 1;

    const leftPage = currentLeaf >= 2 ? (currentLeaf - 1) * 2 : null;
    const rightPage = currentLeaf >= 1 && currentLeaf < leafCount ? currentLeaf * 2 - 1 : null;
    const visiblePages = [leftPage, rightPage].filter((page) => page !== null);
    const pageLabel = visiblePages.length === 0 ? "Cover" : `Page ${visiblePages.join("–")}`;

    function turnTo(leaf: number)
    {
        const nextLeaf = Math.max(0, Math.min(leaf, leafCount));
        if(nextLeaf === currentLeaf) return;

        if(nextLeaf === 0) void playSound("bookClose");
        else if(currentLeaf === 0) void playSound("bookOpen");
        else void playPageTurnSound();

        setCurrentLeaf(nextLeaf);
    }

    function goToPage(pageNumber: number)
    {
        turnTo(Math.floor(pageNumber / 2) + 1);
        document.getElementById(`${id}-page-${pageNumber}`)?.scrollIntoView({behavior: "smooth"});
    }

    function openBook()
    {
        void preloadSounds();
        dialogRef.current?.showModal();
        setTimeout(() =>
        {
            if(dialogRef.current?.open) turnTo(1);
        }, 150);
    }

    function closeBook()
    {
        dialogRef.current?.close();
    }

    function handleClose()
    {
        if(currentLeaf > 0) void playSound("bookClose");
        setCurrentLeaf(0);
    }

    function handleKeyDown(event: React.KeyboardEvent<HTMLDialogElement>)
    {
        if(event.key === "ArrowRight") turnTo(currentLeaf + 1);
        if(event.key === "ArrowLeft") turnTo(currentLeaf - 1);
    }

    function handleBackdropClick(event: React.MouseEvent<HTMLDialogElement>)
    {
        if(event.target === event.currentTarget) closeBook();
    }

    return(
        <>
            <button type="button" aria-haspopup="dialog" onClick={openBook} className="w-75 shrink-0 aspect-3/4 cursor-pointer drop-shadow-[4px_4px_8px_rgba(0,0,0,0.15)] dark:drop-shadow-[4px_4px_8px_rgba(0,0,0,0.4)] transition-transform hover:-translate-y-1 hover:-rotate-1 motion-reduce:transition-none">
                <BookCover title={title} author={author} illustration={coverIllustration} className={coverClassName}/>
            </button>

            <dialog
                ref={dialogRef}
                aria-labelledby={`${id}-title`}
                onClose={handleClose}
                onKeyDown={handleKeyDown}
                onClick={handleBackdropClick}
                className="size-full max-w-none max-h-none p-0 bg-transparent text-foreground open:flex flex-col backdrop:bg-black/50 backdrop:backdrop-blur-sm"
            >
                <Button variant="ghost" size="icon-lg" aria-label="Close book" onClick={closeBook} className="fixed top-4 right-4 z-10">
                    <X className="size-6"/>
                </Button>
                <h2 id={`${id}-title`} className="sr-only">{title}</h2>

                <div className="m-auto flex flex-col items-center gap-6 w-full">
                    <div className="hidden md:block w-[min(90vw,60rem,calc((100dvh_-_10rem)_*_1.5))] aspect-3/2">
                        <div
                            className="relative size-full perspective-distant transition-transform duration-700 motion-reduce:transition-none"
                            style={{transform: currentLeaf === 0 ? "translateX(-25%)" : "translateX(0)"}}
                        >
                            <div aria-hidden="true" className={cn("absolute inset-y-0 right-0 w-1/2 p-3 pl-0 rounded-[4px_12px_12px_4px]", coverClassName)}>
                                <div className="size-full rounded-r-lg bg-black/15"/>
                            </div>
                            <BookLeaf
                                index={0}
                                leafCount={leafCount}
                                currentLeaf={currentLeaf}
                                onTurn={turnTo}
                                front={<BookCover title={title} author={author} illustration={coverIllustration} className={coverClassName}/>}
                                back={
                                    <div className={cn("size-full p-3 pr-0 rounded-[12px_4px_4px_12px]", coverClassName)}>
                                        <div className="size-full rounded-l-lg bg-black/15"/>
                                    </div>
                                }
                            />
                            {leafNumbers.map((leaf) => (
                                <BookLeaf
                                    key={leaf}
                                    index={leaf}
                                    leafCount={leafCount}
                                    currentLeaf={currentLeaf}
                                    onTurn={turnTo}
                                    front={
                                        <div className="size-full py-3 pr-3">
                                            <BookPage side="right" pageNumber={leaf * 2 - 1}>{paddedPages[leaf * 2 - 2]}</BookPage>
                                        </div>
                                    }
                                    back={
                                        <div className="size-full py-3 pl-3">
                                            <BookPage side="left" pageNumber={leaf * 2}>{paddedPages[leaf * 2 - 1]}</BookPage>
                                        </div>
                                    }
                                />
                            ))}
                        </div>
                    </div>

                    <div className="hidden md:flex items-center gap-4">
                        <Button variant="ghost" size="icon-lg" aria-label="Previous page" onClick={() => turnTo(currentLeaf - 1)} disabled={currentLeaf === 0}>
                            <ChevronLeft className="size-6"/>
                        </Button>
                        <p aria-live="polite" className="min-w-24 text-center font-mono text-sm">{pageLabel}</p>
                        <Button variant="ghost" size="icon-lg" aria-label="Next page" onClick={() => turnTo(currentLeaf + 1)} disabled={currentLeaf === leafCount}>
                            <ChevronRight className="size-6"/>
                        </Button>
                    </div>

                    <div className="md:hidden flex flex-col items-center gap-6 w-full px-4 py-16">
                        {pages.map((page, index) => (
                            <div key={index} className="w-full max-w-sm min-h-112">
                                <BookPage side="right" pageNumber={index + 1} id={`${id}-page-${index + 1}`}>{page}</BookPage>
                            </div>
                        ))}
                    </div>
                </div>
            </dialog>
        </>
    )
}
