import { useLayoutEffect, useRef, useState } from 'react'
import ShelfItem from './ShelfItem'

const PAD_TOP = 22
const PAD_BOTTOM = 10
const SIZE = 'h-[clamp(3rem,14vw,5rem)]'

export default function Shelf({ items, onOpen, onAdd, openId }) {
    const listRef = useRef(null)
    const [rows, setRows] = useState([])
    const hasAdd = !!onAdd 
    const empty = items.length === 0 && !hasAdd

    useLayoutEffect(() => {
        const list = listRef.current
        if (!list) return

        const measure = () => {
            const next = []
            for (const kid of list.children) {
                const last = next[next.length -1]
                if (last && Math.abs(kid.offsetTop - last.top) < 3) {
                    last.height = Math.max(last.height, kid.offsetHeight)
                } else {
                    next.push({ top: kid.offsetTop, height: kid.offsetHeight })
                }
            }
            setRows((prev) => 
                prev.length === next.length &&
                prev.every((r, i) => r.top === next[i].top && r.height === next[i].height)
                ? prev
                : next,
        )
    }

    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(list)
    for (const kid of list.children) ro.observe(kid)
    return () => ro.disconnect()
    }, [items, hasAdd])

    const plank =
    'absolute inset-x-0 rounded-sm border-t-[6px] border-shelf-edge bg-shelf shadow-[0_6px_16px_rgba(0,0,0,0.4)]'

    return (
        <div className="relative">
            {empty && <div className={`${plank} inset-y-0`} />}
            
            {rows.map((r) => (
                <div
                key={r.top}
                className={plank}
                style={{ top: r.top - PAD_TOP, height: r.height + PAD_TOP + PAD_BOTTOM}}
            />
                ))}

                <div
                ref={listRef}
                className={`relative flex flex-wrap items-end gap-x-3 gap-y-14 px-5 b-2.5 pt-[22px] ${empty ? 'min-h-28' : ''}`}
                >
                    {items.map((item) => (
                        <ShelfItem key={item.id} item={item} onOpen={onOpen} editing={hasAdd} open={open.id != null && item.id === openId}  />
                    ))}
                    {onAdd && (
                        <button
                           onClick={onAdd}
                           className={`${SIZE} aspect-square shrink-0 rounded border-2 border-dashed border-faded text-2xl text-faded`}
                           >
                            +
                           </button>

                    )}
                    {onAdd && items.length === 0 && (
                        <span className="self-center text-sm text-faded">
                            Click + to add to your first item
                        </span>
                    )}
                </div>
        </div>

    )
}