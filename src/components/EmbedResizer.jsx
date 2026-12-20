import { useRef, useState } from 'react'
import Modal from './Modal'
import { EmbedFrame } from './EmbedView'
import { toEmbedUrl } from '../lib/embedUrl'
import { boxSize, MIN_W, MIN_H } from '../lib/embedSize'

const clamp = (v, min, max) => Math.round(Math.min(Math.max(v,min), max))
const maxW = () => Math.max(MIN_W, Math.min(window.innerWidth * 0.9, window.innerWidth - 72))
const maxH = () => Math.max(MIN_H, Math.min(window.innerHeight * 0.8, window.innerHeight - 150))


export default function EmbedResizer({ content, title, onSave, onClose }) {
    const src = toEmbedUrl(content?.url)
    const drag = useRef(null)
    const [dragging, setDragging] = useState(false)
    const [size, setSize] = useState(() => {
        const s = src ? boxSize(src, content) : { w: 640, h: 360 }
        return { w: clamp(s.w, MIN_W, maxW()), h: clamp(s.h, MIN_H, maxH())}
    })

    if (!src) return null

    const onDown = (e) => {
        e.currentTarget.setPointerCapture(e.pointerId)
        drag.current = { x: e.clientX, y: e.clientY, w: size.w, h: size.h}
        setDragging(true)
    }

    const onMove = (e) => {
        const d = drag.current
        if (!d) return
        setSize({
            w: clamp(d.w + 2 * (e.clientX - d.x), MIN_W, maxW()),
            h: clamp(d.h + 2 * (e.clientY - d.y), MIN_H, maxH()),
        })
    }

    const onUp = (e) => {
        drag.current = null
        setDragging(false)
    }

    return (
        <Modal onClose={onClose}>
            <div style={{ width: size.w }}>
                <div className="mb-2 flex flex-wrap items-center gap-3 text-sm text-parchment">
                    <span>{size.w} x {size.h}</span>
                    <button
                        onClick={() => {
                            onSave(undefined, undefined)
                            onClose()
                        }}
                        className="underline"
                    >
                        Reset
                    </button>
                    <button onClick={onClose} className="underline">Cancel</button>
                    <button
                        onClick={() => {
                            onSave(size.w, size.h)
                            onClose()
                        }}
                        className="rounded bg-parchment px-3 py-1 text-wood-ink"
                    >
                        Done
                    </button>
                </div>
                
                <div className="relative" style={{ width: size.w, height: size.h }}>
                    <EmbedFrame
                    src={src}
                    title={title}
                    style={{ height: '100%', pointerEvents: dragging ? 'none' : 'auto'}}
                />
                <div 
                onPointerDown={onDown}
                onPointerMove={onMove}
                onPointerUp={onUp}
                onPointerCancel={onUp}
                className="absolute -bottom-8 -right-8 flex h-8 w-8 cursor-nwse-resize touch-none select-none items-center justify-center rounded bg-parchment text-wood-ink"
                >
                    ↘
                </div>
                </div>
            </div>
        </Modal>
    )
}