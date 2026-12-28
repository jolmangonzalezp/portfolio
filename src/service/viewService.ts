import { viewRepository } from '@/data/viewRepository'
import { toPortfolioView } from '@/mapper/viewMapper'
import type { PortfolioView, ResolvedNavItem, View } from '@/types/views.type'

export const portfolioService = {
  getView: (id: View): PortfolioView =>
    toPortfolioView(viewRepository.getById(id)),

  getNavigation: (id: View): ResolvedNavItem[] =>
    viewRepository.getById(id).nav.map(({ view, dir }) => ({
      view,
      dir,
      title: viewRepository.getById(view).title
    }))
}
