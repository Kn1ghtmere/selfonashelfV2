import { useEffect, useState } from 'react'
import { isSafeImage } from '../lib/validate'


export default function GalleryView({ content }) {
    const images = (content?.images ?? []).filter((im) => im.src && isSafeImage(im.src))
    const [current, setCurrent] = useState(0)

    useEffect(() => {
        const onKey = (e) => {
            if (e.key === 'ArrowLeft') setCurrent((c) => im.src && Math.max(0, c - 1))
            if (e.key === 'ArrowRight') setCurrent((c) => Math.min(images.length - 1, c + 1))
        }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
    }, [images.length])

    if (!images.length) {
        
        return <div className="rounded bg-parchment p-8 text-wood-ink">Nothing in this gallery yet maybe they don hav a camera</div>
    }

    const safe = Math.min(current, images.length - 1)
    const img = images[safe]

    return (
        <div className="relative flex h-[80vh] w-[90vw] max-w-3xl flex-col rounded bg-page px-6 pb-16 text-wood-ink shadow-2xl">
            <div className="flex min-h-0 flex-1 items-center justify-center">
                <img
                    src={img.src}
                    alt={img.caption}
                    referrerPolicy="no-referrer"
                    className="max-h-full max-w-full object-contain"
                />
            </div>

            {img.caption && <p className="mt-3 text-center text-lg">{img.caption}</p>}

            <button
                onClick={() => setCurrent(safe - 1)}
                disabled={safe === 0}
                className="absolute bottom-4 left-4 border border-[#c9b99a] px-3 py-1.5 text-sm disabled:opacity-30"
                >
                    ←
                </button>
                <span className="absolute bottom-5 left-1/2 -translate-x-1/2 text-xs tracking-widest text-[#9a8870]">
                {safe + 1} / {images.length}
                </span>
                <button
                    onClick={() => setCurrent(safe + 1)}
                    disabled={safe === images.length - 1}
                    className="absolute bottom-4 right-4 border border-[#c9b99a] px-3 py-1.5 text-sm disabled:opacity-30"
                    >
                        →

                </button>
            
        </div>
    
    )
}