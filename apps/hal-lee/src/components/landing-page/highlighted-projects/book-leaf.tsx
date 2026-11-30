type BookLeafProps =
{
    index: number,
    leafCount: number,
    currentLeaf: number,
    onTurn: (leaf: number) => void,
    front: React.ReactNode,
    back: React.ReactNode,
};

export function BookLeaf({index, leafCount, currentLeaf, onTurn, front, back}: BookLeafProps)
{
    const isTurned = index < currentLeaf;

    return(
        <div
            className="book-leaf absolute inset-y-0 right-0 w-1/2 origin-left transform-3d cursor-pointer"
            style={{transform: isTurned ? "rotateY(-180deg)" : "rotateY(0deg)", zIndex: isTurned ? index + 1 : leafCount - index}}
            onClick={() => onTurn(isTurned ? index : index + 1)}
        >
            <div className="absolute inset-0 backface-hidden" inert={index !== currentLeaf}>{front}</div>
            <div className="absolute inset-0 backface-hidden rotate-y-180" inert={index !== currentLeaf - 1}>{back}</div>
        </div>
    )
}
