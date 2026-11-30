import {CornerDot} from "./corner-dot";

export function CuttingMat({children}: {children: React.ReactNode})
{
    return (
        <div className="flex-1 flex flex-col px-4 lg:px-8 pb-4">
            <div className="relative flex-1 mx-auto w-[round(down,100%,20px)] cutting-mat border-r border-b border-grid-line">
                <CornerDot className="-left-1 -top-1"/>
                <CornerDot className="-right-1 -top-1"/>
                <CornerDot className="-left-1 -bottom-1"/>
                <CornerDot className="-right-1 -bottom-1"/>
                {children}
            </div>
        </div>
    )
}
