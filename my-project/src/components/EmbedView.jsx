import { toEmbedUrl } from '../lib/embedUrl'

export default function EmbedView({ content, title }) {
    const src = toEmbedUrl(content?.url)
    if (!src) {
        return <div className="rounded bg-parchment p-6 text-wood-ink">This embed aint valid bruh</div>
    }
    return (
        <div className="w-[90vw] max-w-3xl">
            <iframe
                src={src}
                title={title}
                sandbox="allow-scripts allow-same-origin allow-forms allow-presentation allow-popups allow-popup-to-escape-sandbox"
                allow="fullscreen; picture-in-picture"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
                loading="lazy"
                className="aspect-video w-full rounded bg-black"
            />
            <a 
                href={content.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 block text-center text-sm text-parchment underline"
            >
                Blank? the site may block embedding. Open in new tab :p
            </a>
        </div>
    )
}