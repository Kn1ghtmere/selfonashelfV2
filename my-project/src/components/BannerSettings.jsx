import { getLayout } from '../lib/bannerLayout'

const CONTROLS = [
    ['Icon size', 'iconSize' , 10, 70, 1],
    ['Icon left / right', 'iconX', 0, 100, 1],
    ['Icon up / down', 'iconY', 0, 100, 1],
    ['Text up / down', 'textY', 0, 100, 1],
    ['Text width', 'textWidth', 30, 95, 1],
    ['Heading size' , 'headingSize', 2, 12, 0.1],
    ['Text size', 'textSize', 2, 10, 0.5],
]

export default function BannerSettings({ banner, onChange, onClose }) {
    const layout = getLayout(banner)
    const set = (key, value) => onChange({ ...banner.layout, [key]: value})

    return (
        <div className="fixed inset-x-4 bottom-16 z-40 max-h-[50vh] overflow-y-auto rounded bg-parchment p-4 text-wood-ink shadow-2xl md:inset-x-auto md:left-4 md:w-72">
            <div className="mb-2 flex items-center justify-between">
                <p className="text-sm uppercase tracking-widest">Banner layout</p>
                <button onClick={onClose} className="px-2">✕</button>
            </div>

            {CONTROLS.map(([label, key, min, max, step]) => (
                <label key={key} className="mb-2 block text-sm">
                    <span className="flex justify-between">
                        <span>{label}</span>
                        <span>{layout[key]}</span>
                    </span>
                    <input
                    type="range"
                    min={min}
                    max={max}
                    step={step}
                    value={layout[key]}
                    onChange={(e) => set(key, Number(e.target.value))}
                    className="w-full"
                    />
                </label>
            ))}

            <button onClick={() => onChange(undefined)} className="mt-1 text-sm underline">
                Reset to Default
            </button>
        </div>
    )
}