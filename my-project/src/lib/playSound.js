import { isHttps } from './validate'


const VOLUME = 0.6
let current = null

export function playSound(url) {
    if(!isHttps(url)) return
    try {
        current?.pause()
        const audio = new Audio(url)
        audio.volume = VOLUME
        current = audio
        audio.play().catch(() => {})
    } catch {
        
    }
}