export default function Flash({ onDone }) {

    return (
        <div
            onAnimationEnd={onDone}
            className="pointer-events-none fixed inset-0 z-[60] animate-flash"
            style={{
                background: 'radial-gradient(circle, #eaffea 0%, #39ff14 40%, #0a8f00 100%',
            }}
        />
    )
}