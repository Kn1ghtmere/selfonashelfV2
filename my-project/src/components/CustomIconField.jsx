import { useState } from 'react'
import { isHttps } from '../lib/validate'

const field = 'mt-1 w-full rounded-border border-shelf-edge bg-white/60 px-2 py-1'

export default function CustomIconField({ value, onPick }) {
    const current = isHttps(value) ? value : ''
    const [draft, setDraft] = useState(current)
    const [error, setError] = useState('')

    const commit = () => {
        const text = draft.trim()
        if (!text) {
            setError('')
            return
        }
        if (!isHttps(text)) {
            setError('Must be a full link starting with https://')
            return 

        }
        setError('')
        onPick(text)
    }

    return (
        <label className="mt-2 block">
            <span className="text-sm">Custom icon :p</span>
            <div className="flex items-center gap-2">
                {current && (
                    <img
                    src={current}
                    alt=""
                    referrerPolicy="no-referrer"
                    className="h-10 w-auto shrink-0 rounded bg-shelf p-1"
                    />
                )}
                <input 
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onBlur={commit}
                onKeyDown={(e) => e.key === 'Enter' && commit()}
                placeholder="https://...."
                className={field}
                />
            </div>
            {error && <span className="text-xs text-red-800">{error}</span>}
        </label>
    )
}