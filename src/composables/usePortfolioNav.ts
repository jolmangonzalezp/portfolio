import { computed, ref } from 'vue'
import { useLocale } from '@/composables/useLocale'
import { portfolioService } from '@/service/viewService'
import type { Travel, View } from '@/types/views.type'

// La vista viaja en el estado del historial: la URL siempre es la raíz
const viewInHistory = (state: unknown): View => {
  const view = (state as { view?: unknown } | null)?.view
  return portfolioService.isView(view) ? view : 'home'
}

// Al recargar se conserva la vista abierta
const activeViewId = ref<View>(viewInHistory(history.state))
// Hacia dónde se viaja al cambiar de vista
const travel = ref<Travel>(0)
// El navegador ya animó el gesto de atrás (Safari en iPhone): no se anima otra vez
const alreadyAnimated = ref(false)

const { locale } = useLocale()

const menu = computed(() => portfolioService.getMenu(locale.value))

function show(view: View, animated = false) {
  if (view === activeViewId.value) return
  alreadyAnimated.value = animated
  travel.value = portfolioService.getTravel(activeViewId.value, view)
  activeViewId.value = view
}

function setView(view: View) {
  if (view === activeViewId.value) return
  // Se copia el estado actual porque vue-router guarda ahí sus propios datos
  history.pushState({ ...history.state, view }, '')
  show(view)
}

window.addEventListener('popstate', (e) => {
  show(viewInHistory(e.state), e.hasUAVisualTransition)
})

export function usePortfolioNav() {
  const currentView = computed(() => portfolioService.getView(activeViewId.value, locale.value))
  const currentSection = computed(() => portfolioService.getSection(activeViewId.value))

  return { activeViewId, alreadyAnimated, currentView, currentSection, menu, travel, setView }
}
