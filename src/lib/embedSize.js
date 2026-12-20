export const MIN_W = 200
export const MIN_H = 120
const MAX = 4000


export function defaultBox(src) {
    const { hostname, pathname } = new URL(src)
    if (hostname.includes('youtube') || hostname.includes('youtu.be')) {
        return { w: 768, h: 432}
    }
    if (hostname === 'open.spotify.com') {
        return { w: 640, h: /\/embed\/(track|episode)\//.test(pathname) ? 152 : 352}
    }
    return { w: 896, h: 600}
}


const num = (v, min, fallback) => 
    typeof v === 'number' && Number.isFinite(v) ? Math.min(Math.max(v, min), MAX) : fallback


export function boxSize(src, content) {
    const d = defaultBox(src, content)
    return { w: num(content?.width, MIN_W, d.w), h: num(content?.height, MIN_H, d.h)}
}


export function boxStyle(src, content) {
    const { w, h } = boxSize(src, content)
    return { width: `min(${w}px, 90vw)`, height: `min(${h}px, 80vh)`}
}