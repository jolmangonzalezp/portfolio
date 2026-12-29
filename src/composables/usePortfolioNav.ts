import { computed, ref } from 'vue'
import { useLocale } from '@/composables/useLocale'
import { portfolioService } from '@/service/viewService'
import type { Travel, View } from '@/types/views.type'

const activeViewId = ref<View>('home')
// Hacia dónde se viaja al cambiar de vista
const travel = ref<Travel>(0)

const { locale } = useLocale()

const menu = computed(() => portfolioService.getMenu(locale.value))

export function usePortfolioNav() {
  const currentView = computed(() => portfolioService.getView(activeViewId.value, locale.value))
  const currentSection = computed(() => portfolioService.getSection(activeViewId.value))

  function setView(view: View) {
    if (view === activeViewId.value) return
    travel.value = portfolioService.getTravel(activeViewId.value, view)
    activeViewId.value = view
  }

  return { activeViewId, currentView, currentSection, menu, travel, setView }
}
