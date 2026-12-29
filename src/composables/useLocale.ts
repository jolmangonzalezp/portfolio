import { ref, watchEffect } from 'vue'

export type Locale = 'es' | 'en'
export type Localized<T = string> = Record<Locale, T>

const STORAGE_KEY = 'locale'

// La elección guardada manda; si no hay, decide el idioma del navegador
function initialLocale(): Locale {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === 'es' || saved === 'en') return saved
  } catch {
    // Almacenamiento bloqueado: se usa el idioma del navegador
  }
  return navigator.language.toLowerCase().startsWith('es') ? 'es' : 'en'
}

const locale = ref<Locale>(initialLocale())

watchEffect(() => {
  document.documentElement.lang = locale.value
})

function setLocale(value: Locale) {
  locale.value = value
  try {
    localStorage.setItem(STORAGE_KEY, value)
  } catch {
    // Sin almacenamiento, el idioma dura lo que dure la visita
  }
}

/** Texto en el idioma activo. Úsalo en plantillas o dentro de computed para que reaccione */
const t = (es: string, en: string): string => (locale.value === 'es' ? es : en)

export function useLocale() {
  return { locale, setLocale, t }
}
