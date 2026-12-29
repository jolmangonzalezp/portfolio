export interface ArchItem {
  title: string
  text: string
}

export interface ArchCase {
  summary: string
  flowTitle: string
  flow: ArchItem[]
  contextsTitle: string
  contexts: string[]
  decisions: ArchItem[]
}
