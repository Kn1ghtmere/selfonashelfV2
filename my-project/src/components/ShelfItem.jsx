import { useState } from 'react'
import { icons, resolveIcon } from '../data/icons'

export default function ShelfItem({ item, onOpen, editing = false, open = false }) {
    const [tip, setTip] = useState(null)
    const [badAlt, setBadAlt] = useState(null)
    const [clicked, setClicked] = useState(false)

    const label = item.behavior?.tooltip || item.title 
    const altResolved = item.behavior?.altIcon ? resolveIcon(item.behavior.altIcon) : null
    const altSrc = altResolved && altResolved !== badAlt ? altResolved : null
    const onClickMode = item.behavior?.altOn === 'click'
    const onOpenMode = item.behavior?.altOn === 'open'

    const showTip = (e) => {
        const r = e.currentTarget.getBoundingClientRect()
        setTip({ x: r.left + r.width / 2, y: r.top })
    }

    let baseFx = ''
    let altFx = 'opacity-0'
    if (altSrc && onClickMode) {
        baseFx = clicked ? 'opacity-0' : ''
        altFx = clicked ? 'opacity-100' : 'opacity-0'
    } else if (altSrc && onOpenMode) {
        baseFx = open ? 'opacity-0' : ''
        altFx = open ? 'opacity-100' : 'opacity-0'
    } else if (altSrc) {
        baseFx = 'group-hover:opacity-0 group-focus-visible:opacity-0'
        altFx = 'opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100'
    }

    return (
        <button
            onClick={() => {
                setTip(null)
                if (!editing && altSrc && onClickMode) setClicked((v) => !v)
                onOpen(item)
            }}
            onMouseEnter={showTip}
            onMouseLeave={() => setTip(null)}
            onFocus={showTip}
            onBlur={() => setTip(null)}
            aria-label={label}
            aria-pressed={altSrc && onClickMode? clicked : undefined}
            className="group h-[clamp(3rem,14vw,5rem)] max-w-full shrink-0 cursor-pointer"
        >
        
        <span className="relative block h-full transition-transform duration-200 group-hover:-translate-y-1.5 group-focus-visible:-translate-y-1.5">
            <img
                src={resolveIcon(item.icon)}
                alt={item.title}
                referrerPolicy="no-referrer"
                onError={(e) => {
                    e.currentTarget.onerror = null
                    e.currentTarget.src = icons.book
                }}
                className={`h-full w-auto max-w-full object-contain transition-opacity duration-300 ${baseFx}`}
                />

                {altSrc && (
                    <img
                        src={altSrc}
                        alt=""
                        aria-hidden="true"
                        referrerPolicy="no-referrer"
                        onError={() => setBadAlt(altSrc)}
                        className={`absolute inset-0 h-full w-full object-contain opacity-0 transition-opacity duration-300 ${altFx}`}
                    />
                )}
            </span>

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