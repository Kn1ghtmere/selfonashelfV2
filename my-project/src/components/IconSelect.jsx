import { icons, resolveIcon } from '../data/icons'
import CustomIconField from './CustomIconField'

export default function IconSelect({ value, onPick, allowNone = false }) {
    const on = 'border-wood-ink bg-white/60 ring-2 ring-wood-ink'
    const off = 'border-shelf-edge'

    return (
        <div>
            <div className="mt-1 flex flex-wrap gap-2">
                {allowNone && (
                    <button
                        type="button"
                        onClick={() => onPick(undefined)}
                        className={`rounded border px-3 py-1 text-sm ${!value ? on : off}`}
                    >
                        None
                    </button>
                )}
                {Object.keys(icons).map((key) => (
                    <button
                        key={key}
                        type="button"
                        onClick={() => onPick(key)}
                        className={`h-12 rounded border p-1 ${value === key ? on : off}`}
                    >
                        <img src={resolveIcon(key)} alt={key} className="h-full w-auto" />
                    </button>
                ))}
            </div>
            <CustomIconField value={value} onPick={onPick} />
        </div>
    )
}