import type { Localized } from '@/composables/useLocale'

export type View =
  'home' | 'about' | 'contact' | 'projects' | 'skills' | 'atrios' | 'loanmanager' | 'persofin'

export interface MenuItem {
  view: View
  title: string
}

/** Sentido horizontal del viaje: -1 izquierda, 1 derecha, 0 sin desplazamiento */
export type Travel = -1 | 0 | 1

// JSON crudo
export interface RawLink {
  id: number
  link: string
}
export interface RawImage {
  id: number
  image: string
}
export interface RawContent {
  id: number
  type: string
  content: string
  links?: RawLink[]
  images?: RawImage[]
}
export interface RawView {
  id: View
  title: Localized
  menu?: boolean
  parent?: View
  contents?: RawContent[]
}
export interface RawData {
  pages: RawView[]
}

// Modelo de la app
export interface Content {
  id: number
  type: string
  text: string
  links: RawLink[]
  images: RawImage[]
}
export interface PortfolioView {
  id: View
  title: string
  contents: Content[]
}
