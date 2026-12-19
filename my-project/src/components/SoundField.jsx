import { isHttps } from '../lib/validate'
import { playSound } from '../lib/playSound'


const field = 'mt-1 w-full rounded border border-shelf-edge bg-white/60 px-2 py-1'

export default function SoundField({ value, onChange}) {
    const ok = !value || isHttps(value) || value.startsWith('assets/')


    return (
        <label className="block">
            <span className="text-sm">Click sound (optional tho)</span>
            <div className="flex gap-2">
                <input
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    placeholder="https://.../sound.mp3"
                    className={field}
                />
                <button
                    type="button"
                    disabled={!value || !ok}
                    onClick={() => playSound(value)}
                    className="mt-1 shrink-0 rounded border border-shelf-edge px-3 text-sm disabled:opacity-30"
                >
                     ▶ Test
                </button>
            </div>
            {!ok && <span className="text-xs text-red-800">Must start with https://</span>}
            <span className="block text-xs opacity-70">
                Needs a direct audio file link (.mp3, .wav, .ogg or um .wav ig), no page links please
                </span>
        </label>
    )
}