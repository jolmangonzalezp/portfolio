import type { ObjectDirective } from 'vue'

interface Entry {
  update: () => void
  observe: () => void
  observer: ResizeObserver
}

const entries = new WeakMap<HTMLElement, Entry>()

/** Marca con data-more el contenedor mientras quede contenido por debajo (ver main.css) */
export const vScrollFade: ObjectDirective<HTMLElement> = {
  mounted(el) {
    const update = () => {
      el.toggleAttribute('data-more', el.scrollHeight - el.scrollTop - el.clientHeight > 4)
    }
    const observer = new ResizeObserver(update)
    const observe = () => {
      observer.observe(el)
      for (const child of el.children) observer.observe(child)
    }
    el.addEventListener('scroll', update, { passive: true })
    entries.set(el, { update, observe, observer })
    observe()
  },
  updated(el) {
    const entry = entries.get(el)
    entry?.observe()
    entry?.update()
  },
  unmounted(el) {
    const entry = entries.get(el)
    entry?.observer.disconnect()
    if (entry) el.removeEventListener('scroll', entry.update)
    entries.delete(el)
  },
}
