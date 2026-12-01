import type {Writing} from "@my-portfolio/shared-data/my-writings";

export function WritingCoverPage({writing}: {writing: Writing})
{
    return(
        <figure className="flex size-full items-center justify-center px-8 py-12">
            <img src={writing.cover} alt={writing.coverAltText} loading="lazy" className="max-h-full max-w-full object-contain rounded-sm shadow-md"/>
        </figure>
    )
}
