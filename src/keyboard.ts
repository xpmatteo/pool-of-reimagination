import type { Turn } from './facing'

export function listen(onTurn: (step: Turn) => void) {
  window.addEventListener('keydown', (event) => {
    if (event.altKey || event.metaKey || event.ctrlKey) return
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
    event.preventDefault()
    if (!event.repeat) onTurn(event.key === 'ArrowRight' ? 'right' : 'left')
  })
}
