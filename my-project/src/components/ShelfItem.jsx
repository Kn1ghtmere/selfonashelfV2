import { useState } from 'react'
import { icons, resolveIcon } from '../data/icons'

export default function ShelfItem({ item, onOpen }) {
    const [tip, setTip] = useState(null)
    const label = item.behavior?.tooltip || item.title 

    const showTip = (e) => {
        const r = e.currentTarget.getBoundingClientRect()
        setTip({ x: r.left + r.width / 2, y: r.top })
    }

    return (
        <button
            onClick={() => {
                setTip(null)
                onOpen(item)
            }}
            onMouseEnter={showTip}
            onMouseLeave={() => setTip(null)}
            onFocus={showTip}
            onBlur={() => setTip(null)}
            aria-label={label}
            className="group h-[clamp(3rem,14vw,5rem)] max-w-full shrink-0 cursor-pointer"
        >
            <img
                src={resolveIcon(item.icon)}
                alt={item.title}
                referrerPolicy="no-referrer"
                onError={(e) => {
                    e.currentTarget.onerror = null
                    e.currentTarget.src = icons.book
                }}
                className="h-full w-auto max-w-full object-contain transition-transform duration-200 group-hover:-translate-y-1.5"
                />

                {tip && label && (
                    <span
                        role="tooltip"
                        style={{ left: tip.x, top: tip.y - 8 }}
                        className="pointer-events-none fixed z-30 w-max max-w-[16rem] -translate-x-1/2 -translate-y-full rounded bg-ink px-2 py-1 text-xs text-parchment shadow-lg"
                    >
                        {label}
                    </span>
                )}
        </button>
    )
}