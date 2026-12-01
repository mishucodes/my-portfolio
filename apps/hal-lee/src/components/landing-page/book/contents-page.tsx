type ContentsEntry =
{
    title: string,
    subtitle: string,
    pageNumber: number,
};

type ContentsPageProps =
{
    entries: ContentsEntry[],
    goToPage: (pageNumber: number) => void,
};

export function ContentsPage({entries, goToPage}: ContentsPageProps)
{
    return(
        <div className="flex size-full flex-col items-center justify-center gap-10 px-8 py-12">
            <h3 className="font-mono text-xs uppercase text-card-foreground/70">Contents</h3>
            <ol className="flex w-full flex-col gap-5">
                {entries.map(({title, subtitle, pageNumber}) => (
                    <li key={title}>
                        <button
                            type="button"
                            onClick={(event) =>
                            {
                                event.stopPropagation();
                                goToPage(pageNumber);
                            }}
                            className="group w-full cursor-pointer text-left"
                        >
                            <span className="flex items-center gap-2 text-sm">
                                <span className="group-hover:underline">{title}</span>
                                <span aria-hidden="true" className="flex-1 border-t border-dotted border-card-foreground/40"/>
                                <span>{pageNumber}</span>
                            </span>
                            <span className="block text-[11px] capitalize text-card-foreground/70">{subtitle}</span>
                        </button>
                    </li>
                ))}
            </ol>
        </div>
    )
}
