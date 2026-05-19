// Capa disuasiva: bloquea atajos comunes de inspección y pausa la ejecución
// si DevTools está abierto. NO es seguridad real — el código que llega al
// navegador siempre es legible por alguien decidido. Activar solo en prod.

const BLOCKED_KEYS = new Set(['F12'])
const BLOCKED_CTRL_KEYS = new Set(['u', 's'])
const BLOCKED_CTRL_SHIFT_KEYS = new Set(['i', 'j', 'c'])

function preventDefault(event: Event) {
  event.preventDefault()
  event.stopPropagation()
}

function onKeyDown(event: KeyboardEvent) {
  const key = event.key?.toLowerCase()
  if (!key) return

  if (BLOCKED_KEYS.has(event.key)) {
    preventDefault(event)
    return
  }

  const isMod = event.ctrlKey || event.metaKey
  if (!isMod) return

  if (event.shiftKey && BLOCKED_CTRL_SHIFT_KEYS.has(key)) {
    preventDefault(event)
    return
  }

  if (!event.shiftKey && BLOCKED_CTRL_KEYS.has(key)) {
    preventDefault(event)
  }
}

function onContextMenu(event: MouseEvent) {
  preventDefault(event)
}

function onCopy(event: ClipboardEvent) {
  const target = event.target as HTMLElement | null
  // Permitir copiar dentro de inputs/textareas/áreas editables
  if (
    target &&
    (target.tagName === 'INPUT' ||
      target.tagName === 'TEXTAREA' ||
      target.isContentEditable)
  ) {
    return
  }
  preventDefault(event)
}

const DEBUGGER_TRAP = new Function('debugger')

function debuggerTrap() {
  // Si DevTools está cerrado: ejecución instantánea.
  // Si está abierto y el panel "Sources" activo: pausa al hit del debugger.
  // La medición del retraso indica que se abrió.
  const start = performance.now()
  try {
    DEBUGGER_TRAP()
  } catch {
    /* no-op */
  }
  const delta = performance.now() - start
  if (delta > 120) {
    // DevTools detectado — limpiamos el documento.
    try {
      document.body.innerHTML =
        '<div style="font-family:system-ui;padding:48px;text-align:center;color:#fff;background:#06070d;min-height:100vh;">Sesión bloqueada por motivos de seguridad.</div>'
    } catch {
      /* no-op */
    }
  }
}

let installed = false

export function installDevtoolsGuard() {
  if (installed || typeof window === 'undefined') return
  installed = true

  window.addEventListener('keydown', onKeyDown, { capture: true })
  window.addEventListener('contextmenu', onContextMenu, { capture: true })
  window.addEventListener('copy', onCopy, { capture: true })

  // Trampa periódica: el intervalo es corto pero el trabajo es mínimo.
  window.setInterval(debuggerTrap, 1500)
}
