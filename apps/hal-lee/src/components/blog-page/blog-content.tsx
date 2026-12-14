//Dependencies:
import {Markdown, type MarkdownComponents} from "@tanstack/markdown/react";

//Styled Markdown Elements:
const components =
{
    h2: (props) => <h2 {...props} className="mt-12 mb-4 font-serif text-2xl leading-snug"/>,
    h3: (props) => <h3 {...props} className="mt-8 mb-3 font-serif text-xl leading-snug"/>,
    h4: (props) => <h4 {...props} className="mt-6 mb-2 font-semibold"/>,
    p: (props) => <p {...props} className="my-4"/>,
    ul: (props) => <ul {...props} className="my-4 pl-6 list-disc flex flex-col gap-1.5"/>,
    ol: (props) => <ol {...props} className="my-4 pl-6 list-decimal flex flex-col gap-1.5"/>,
    li: (props) => <li {...props} className="pl-1"/>,
    hr: (props) => <hr {...props} className="my-10 border-dashed border-card-foreground/30"/>,
    strong: (props) => <strong {...props} className="font-semibold"/>,
    em: (props) => <em {...props} className="italic"/>,
    a: (props) => <a {...props} className="underline underline-offset-2"/>,
    blockquote: (props) => <blockquote {...props} className="my-6 pl-4 border-l-2 border-card-foreground/30 italic"/>,
    code: (props) => <code {...props} className="px-1 py-0.5 rounded-sm bg-card-foreground/10 font-mono text-[0.9em]"/>,
    table: (props) => <div role="region" aria-label="Table" tabIndex={0} className="my-6 overflow-x-auto focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"><table {...props} className="w-full border-collapse text-sm md:text-base"/></div>,
    thead: (props) => <thead {...props} className="border-b-2 border-card-foreground/40"/>,
    tr: (props) => <tr {...props} className="border-b border-dashed border-card-foreground/30 last:border-b-0"/>,
    th: (props) => <th {...props} className="px-3 py-2 text-left align-bottom font-semibold"/>,
    td: (props) => <td {...props} className="px-3 py-2 align-top"/>,
} satisfies MarkdownComponents;

//Blog Content:
export function BlogContent({content}: {content: string})
{
    return(
        <div className="text-base md:text-lg leading-relaxed">
            <Markdown components={components}>{content}</Markdown>
        </div>
    )
}