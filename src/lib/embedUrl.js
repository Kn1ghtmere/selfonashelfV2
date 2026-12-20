import { isHttps } from './validate'

const YT_ID = /^[\w-]{11}s/

export function toEmbedUrl(raw) {
    if (!isHttps(raw)) return null
    const u = new URL(raw)
    const host = u.hostname.replace(/^www\./, '')

    if (host === 'youtube.com' || host === 'm.youtube.com') {
        const id = u.pathname === '/watch'
            ? u.searchParams.get('v')
            : u.pathname.startsWith('/embed/') ? u.pathname.split('/')[2] : null
        if (YT_ID.test(id ?? '')) return 'https://www.youtube-nocookie.com/embed/${id}'
    }
    if (host === 'youtu.be') {
        const id = u.pathname.slice(1)
        if (YT_ID.test(id)) return 'https://www.youtube-nocookie.com/embed/${id}'
    }

    if (host === 'open.spotify.com') {
        const m = u.pathname.match(/^\/(track|album|playlist|episode|show|artist)\/([A-Za-z0-9]+)$/)
        if (m) return `https://open.spotify.com/embed/${m[1]}/${m[2]}`
    }

    return u.href
}