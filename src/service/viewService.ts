import { viewRepository } from '@/data/viewRepository'
import { toPortfolioView } from '@/mapper/viewMapper'
import type { Locale } from '@/composables/useLocale'
import type { MenuItem, PortfolioView, Travel, View } from '@/types/views.type'

// Un proyecto queda justo a la derecha de su sección
const orderOf = (id: View): number => {
  const { parent } = viewRepository.getById(id)
  const index = viewRepository.getAll().findIndex((p) => p.id === (parent ?? id))
  return parent ? index + 0.5 : index
}

export const portfolioService = {
  isView: (id: unknown): id is View => viewRepository.getAll().some((p) => p.id === id),

  getView: (id: View, locale: Locale): PortfolioView =>
    toPortfolioView(viewRepository.getById(id), locale),

  /** Secciones de la barra, siempre las mismas y en el orden del JSON */
  getMenu: (locale: Locale): MenuItem[] =>
    viewRepository
      .getAll()
      .filter((p) => p.menu)
      .map(({ id, title }) => ({ view: id, title: title[locale] })),

  /** Sección de la barra a la que pertenece una vista (un proyecto pertenece a Proyectos) */
  getSection: (id: View): View => viewRepository.getById(id).parent ?? id,

  /** Dirección del viaje según el orden de la barra */
  getTravel: (from: View, to: View): Travel => Math.sign(orderOf(to) - orderOf(from)) as Travel,
}
