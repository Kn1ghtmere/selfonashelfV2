import { toEmbedUrl} from '../lib/embedUrl'
import { boxStyle } from '../lib/embedSize'

export function EmbedFrame({ src, title, style}) {
    return (
        <iframe
            src={src}
            title={title}
            sandbox="allow-scripts allow-same-origin allow-popups allow-presentation allow-forms allow-popups-to-escape-sandbox"
            allow="fullscreen; picture-in-picture"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            loading="lazy"
            style={style}
            className="block w-full rounded bg-black"

        />
    )
}

export default function EmbedView({ content, title }) {
    const src = toEmbedUrl(content?.url)
    if(!src) {
        return <div className="rounded bg-parchment p-6 text-wood-ink">This embed aint valid buddy</div>
    }
    const box = boxStyle(src, content)

    return (
        <div style={{ width: box.width }}>
            <EmbedFrame src={src} title={title} style={{ height: box.height}} />
            <a
                href={content?.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 block text-center text-sm text-parchment underline"
            >
                Blank? maybe it blocks embeds. Click me to open in new tab 
            </a>
        </div>
    )
}