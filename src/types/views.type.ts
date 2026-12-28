export type View =
  | 'home'
  | 'about'
  | 'contact'
  | 'projects'
  | 'stack'
  | 'architecture'
  | 'atrios'
  | 'loanmanager'
  | 'persofin'
export type Direction = 'T' | 'B' | 'R' | 'L' | 'TR' | 'BR' | 'BL' | 'TL'

export interface NavDirection {
  view: View
  dir: Direction
}
export interface ResolvedNavItem {
  view: View
  title: string
  dir: Direction
}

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
  title: string
  nav: NavDirection[]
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
  nav: NavDirection[]
  contents: Content[]
}
