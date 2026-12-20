import { isHttps } from '../lib/validate'

export default function LinkView({ content, title }) {
    const url = content?.url
    if (!isHttps(url)) {
        return <div className="rounded bg-parchment p-6 text-wood-ink">This link aint valid bruh</div>
    }
    return (
        <div className="max-w-sm rounded bg-parchment p-6 text-center text-wood-ink shadow-2xl">
            <p className="mb-3">{title}</p>
            <a href={url} target="_blank" rel="noopener noreferrer" className="break-all underline">
                {url}
            </a>
        </div>
    )
}