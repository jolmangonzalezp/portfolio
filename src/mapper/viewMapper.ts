import type { Locale } from '@/composables/useLocale'
import type { RawView, PortfolioView } from '@/types/views.type'

export const toPortfolioView = (raw: RawView, locale: Locale): PortfolioView => ({
  id: raw.id,
  title: raw.title[locale],
  contents: (raw.contents ?? []).map((c) => ({
    id: c.id,
    type: c.type,
    text: c.content,
    links: c.links ?? [],
    images: c.images ?? [],
  })),
})
