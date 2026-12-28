import type { RawView, PortfolioView } from '@/types/views.type'

export const toPortfolioView = (raw: RawView): PortfolioView => ({
  id: raw.id,
  title: raw.title,
  nav: raw.nav,
  contents: (raw.contents ?? []).map((c) => ({
    id: c.id,
    type: c.type,
    text: c.content,
    links: c.links ?? [],
    images: c.images ?? [],
  })),
})
