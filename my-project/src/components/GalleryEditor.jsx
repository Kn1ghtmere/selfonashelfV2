import { isSafeImage } from '../lib/validate'

const field = 'mt-1 w-full rounded-border border-shelf-edge bg-white/60 px-2 py-1'

export default function GalleryEditor({ content, onChange}) {
    const images = content?.images ?? []

    const set = (next) => onChange({ ...content, images: next})
    const update = (i, changes) =>
        set(images.map((im, j) => (j === i ? { ...im, ...changes } : im)))
    const remove = (i) => set(images.filter((_, j) => j !== i))
    const move = (i, dir) => {
        const j = i + dir
        if (j < 0 || j >= images.length) return
        const next = [...images]
        const [moved] = next.splice(i,1)
        next.splice(j, 0, moved)
        set(next)
    }

    return (
        <div className="space-y-3">
            {images.map((im, i) => (
                <div key={i} className="rounded border border-shelf-edge p-2">
                    <div className="flex items-center justify-between text-sm">
                        <span>Image {i + 1}</span>
                        <span className="flex gap-2">
                            <button onClick={() => move(i, -1)} disabled={i === 0} className="px-1 disabled:opacity-30">
                                ↑
                            </button>
                            <button onClick={() => move(i, 1)} disabled={i === images.length - 1} className="px-1 disabled:opacity-30">↓</button>
                            <button onClick={() => remove(i)} className="text-red-900 underline">Remove</button>
                        </span>
                    </div>

                    <div className="flex items-start gap-2">
                        {im.src && isSafeImage(im.src) && (
                            <img
                                src={im.src}
                                alt=""
                                referrerPolicy="no-referrer"
                                className="mt-1 h-12 w-12 shrink-0 rounded object-cover"
                            />        
                        )}
                        
                        <div className="min-w-0 flex-1">
                            <input
                                value={im.src ?? ''}
                                onChange={(e) => update(i, {src: e.target.value })}
                                placeholder="https://"
                                className={field}
                            />
                            {!isSafeImage(im.src) && (
                                <span className="text-xs text-red-800">Must start with https:// bro/mademoiselle</span>
                                )}
                            
                            <input
                                value={im.caption ?? ''}
                                onChange={(e) => update(i, {caption: e.target.value })}
                                placeholder="caption (optionalll)"
                                className={field}
                            />
                        </div>
                    </div>
                </div>
            ))}

            <button
                onClick={() => set([...images, {src: '', caption: ''}])}
                className="rounded border border-shelf-edge px-3 py-1 text-sm"
            >
                + Image
            </button>

        </div>
    )
}