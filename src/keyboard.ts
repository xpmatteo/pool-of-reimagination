import type { Action } from './floor'

const keys = new Map<string, Action>([
  ['ArrowLeft', 'left'], ['ArrowRight', 'right'],
  ['ArrowUp', 'forward'], ['ArrowDown', 'back'],
])

export function listen(onAction: (action: Action) => void) {
  window.addEventListener('keydown', (event) => {
    if (event.altKey || event.metaKey || event.ctrlKey) return
    if (event.target instanceof HTMLInputElement || document.querySelector('dialog[open]')) return
    const action = keys.get(event.key)
    if (!action) return
    event.preventDefault()
    if (!event.repeat) onAction(action)
  })
}
