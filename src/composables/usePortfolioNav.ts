import { computed, ref } from 'vue'
import { portfolioService } from '@/service/viewService'
import type { View } from '@/types/views.type'

const activeViewId = ref<View>('home')

export function usePortfolioNav() {
  const currentView = computed(() => portfolioService.getView(activeViewId.value))
  const navigationItems = computed(() => portfolioService.getNavigation(activeViewId.value))

  function setView(view: View) {
    activeViewId.value = view
  }

  return { activeViewId, currentView, navigationItems, setView }
}
