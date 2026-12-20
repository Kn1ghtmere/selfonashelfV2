import { isHttps } from '../lib/validate'

const field = 'mt-1 w-full rounded border border-shelf-edge bg-white/60 px-2 py-1'

export default function UrlEditor({ type, content, onChange }) {
    const url = content?.url ?? ''
    const isEmbed = type === 'embed'
    const ok = !url || isHttps(url)

    return (
        <label className="block">
            <span className="text-sm">{isEmbed ? 'Page / video / music link' : 'Link address'}</span>
            <input
                value={url}
                onChange={(e) => onChange({...content, url: e.target.value})}
                placeholder="https://...."
                className={field}
            />
            {!ok && <span className="text-xs text-red-800">Must start with https:// nothing fishy ok?</span>}
            {isEmbed && (
                <span className="block text-xs opacity-70">
                    Some sites block being embeded ig yt and spotify links are converted for u ur welcome
                </span>
            )}
        </label>

    )
}