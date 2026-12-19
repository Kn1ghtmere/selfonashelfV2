import confetti from 'canvas-confetti'

const COLORS = ['#4CAF50', '#388E3C', '#BDBDBD', '#757575', '#FFFFFF']


export function boom(delay = 2400) {
    setTimeout(() => {
        confetti({
            particleCount: 100,
            spread: 360,
            startVelocity: 35,
            shapes: ['square'],
            scalar: 1.8,
            colors: COLORS,
        })
    }, delay)
}