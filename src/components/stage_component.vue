<script setup lang="ts">
import { nextTick, ref, watch } from 'vue'

import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core'
import {
  faEnvelope,
  faFolderOpen,
  faHouse,
  faLayerGroup,
  faUser,
} from '@fortawesome/free-solid-svg-icons'

import { useLocale } from '@/composables/useLocale'
import { usePortfolioNav } from '@/composables/usePortfolioNav'
import type { View } from '@/types/views.type'

const { t } = useLocale()
const { activeViewId, alreadyAnimated, currentView, currentSection, menu, travel, setView } =
  usePortfolioNav()

const icons: Partial<Record<View, IconDefinition>> = {
  home: faHouse,
  about: faUser,
  projects: faFolderOpen,
  skills: faLayerGroup,
  contact: faEnvelope,
}

const frameRef = ref<HTMLElement | null>(null)

function updateTitle() {
  const { id, title } = currentView.value
  document.title = id === 'home' ? 'Jolman Gonzalez' : `${title} · Jolman Gonzalez`
}
watch(currentView, updateTitle)
// Al recargar se puede empezar en otra vista; en Inicio vale el título del HTML
if (activeViewId.value !== 'home') updateTitle()

// Lleva el foco al título nuevo: el teclado sigue desde ahí y el lector de pantalla lo anuncia
watch(activeViewId, async (id) => {
  await nextTick()
  const heading = frameRef.value?.querySelector<HTMLElement>(`[data-view="${id}"] h1`)
  heading?.setAttribute('tabindex', '-1')
  heading?.focus({ preventScroll: true })
})

// El panel que sale deja de ser alcanzable mientras dura la animación
function disableLeaving(el: Element) {
  el.setAttribute('inert', '')
}
</script>

<template>
  <div class="stage">
    <div ref="frameRef" class="frame" :style="{ '--dx': travel }">
      <Transition name="travel" :css="!alreadyAnimated" @before-leave="disableLeaving">
        <section :key="currentView.id" class="node" :data-view="currentView.id">
          <div class="node__aura" aria-hidden="true">
            <div class="node__core" />
          </div>
          <div class="node__body">
            <slot :current-view="currentView.id" />
          </div>
        </section>
      </Transition>
    </div>

    <nav class="menu" :aria-label="t('Secciones', 'Sections')">
      <button
        v-for="item in menu"
        :key="item.view"
        type="button"
        class="menu__item"
        :aria-current="
          item.view === currentView.id ? 'page' : item.view === currentSection ? 'true' : undefined
        "
        @click="setView(item.view)"
      >
        <FontAwesomeIcon v-if="icons[item.view]" :icon="icons[item.view]!" aria-hidden="true" />
        <span>{{ item.title }}</span>
      </button>
    </nav>
  </div>
</template>

<style scoped>
.stage {
  position: relative;
  max-width: 900px;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  flex-direction: column;
  gap: 1.5rem;
  padding: 1.5rem 1rem 1rem;
  z-index: 999;
}

/* Hueco fijo del panel: durante el viaje conviven aquí el que sale y el que entra */
.frame {
  position: relative;
  flex: 1;
  min-height: 0;
  width: 100%;
}

/* El panel nuevo entra por el lado de su sección en la barra y el anterior sale por el opuesto */
.travel-enter-active,
.travel-leave-active {
  transition:
    transform 0.5s cubic-bezier(0.22, 0.8, 0.3, 1),
    opacity 0.4s ease;
}

.travel-leave-active {
  pointer-events: none;
}

.travel-enter-from {
  opacity: 0;
  transform: translateX(calc(var(--dx) * 70%)) scale(0.85);
}

.travel-leave-to {
  opacity: 0;
  transform: translateX(calc(var(--dx) * -70%)) scale(0.85);
}

.node {
  --cut: 15%;
  --octagon: polygon(
    var(--cut) 0,
    calc(100% - var(--cut)) 0,
    100% var(--cut),
    100% calc(100% - var(--cut)),
    calc(100% - var(--cut)) 100%,
    var(--cut) 100%,
    0 calc(100% - var(--cut)),
    0 var(--cut)
  );
  position: absolute;
  inset: 0;
  isolation: isolate;
  display: flex;
  justify-content: center;
  align-items: center;
  color: var(--blue-1);
}

.node :deep(h1[tabindex='-1']) {
  outline: none;
}

/* Halo: el filter va en la capa exterior para seguir la silueta ya recortada */
.node__aura {
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  filter: drop-shadow(0 0 14px var(--blue-2)) drop-shadow(0 0 38px var(--blue-1));
  animation: node-pulse 4s ease-in-out infinite;
}

/* Borde luminoso */
.node__core {
  position: absolute;
  inset: 0;
  clip-path: var(--octagon);
  background: linear-gradient(135deg, var(--blue-3), var(--blue-1));
  border: none;
}

/* Relleno claro hasta el borde para que el texto conserve contraste */
.node__core::after {
  content: '';
  position: absolute;
  inset: 3px;
  clip-path: var(--octagon);
  background: radial-gradient(
    ellipse at 50% 50%,
    var(--blue-5) 0%,
    var(--blue-4) 75%,
    var(--blue-3) 100%
  );
  box-shadow: inset 0 0 24px var(--blue-3);
}

.node .node__body {
  display: flex;
  flex-direction: column;
  width: 100%;
  max-height: calc(100% - 1rem);
}

@keyframes node-pulse {
  0%,
  100% {
    filter: drop-shadow(0 0 14px var(--blue-3)) drop-shadow(0 0 38px var(--blue-1));
  }

  50% {
    filter: drop-shadow(0 0 20px var(--blue-4)) drop-shadow(0 0 52px var(--blue-1));
  }
}

/* Barra fija: mismas secciones y mismo orden en todas las vistas */
.menu {
  flex-shrink: 0;
  position: relative;
  z-index: 1;
  width: 100%;
  display: flex;
  justify-content: center;
  gap: 0.6rem;
}

.menu__item {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  height: 48px;
  padding: 0 1rem;
  border: 1px solid var(--blue-3);
  border-radius: 999px;
  background: color-mix(in srgb, var(--blue-2) 80%, transparent);
  color: var(--blue-5);
  font-family: inherit;
  font-size: 0.95rem;
  white-space: nowrap;
  cursor: pointer;
  transition:
    transform 0.2s ease,
    border-color 0.2s ease;
}

.menu__item:hover {
  transform: translateY(-2px);
  border-color: var(--blue-4);
}

.menu__item:focus-visible {
  outline: 3px solid var(--blue-5);
  outline-offset: 3px;
}

/* La sección actual conserva el brillo de los cometas */
.menu__item[aria-current] {
  border-color: var(--blue-5);
  background: radial-gradient(ellipse at 50% 50%, var(--blue-5) 0%, var(--blue-4) 100%);
  color: var(--blue-1);
  font-weight: 700;
  box-shadow:
    0 0 14px 4px var(--blue-3),
    0 0 38px 10px var(--blue-1);
}

/* Icono sobre el texto para que todas las secciones quepan en una fila */
@media (max-width: 840px) {
  .stage {
    gap: 1rem;
    padding: 1rem 1rem 0.75rem;
  }

  .menu {
    gap: 0.25rem;
  }

  .menu__item {
    flex: 1 1 auto;
    flex-direction: column;
    gap: 0.2rem;
    height: 52px;
    padding: 0 0.15rem;
    border-radius: 1rem;
    font-size: 0.8rem;
  }
}

/* En móviles la barra va arriba, justo bajo la cabecera */
@media (max-width: 640px) {
  .menu {
    order: -1;
  }
}

/* Pantallas de unos 450px: vértices más pequeños para dar espacio al contenido */
@media (max-width: 480px) {
  .node {
    --cut: 1.5rem;
  }

  .menu__item {
    font-size: clamp(11px, 3.2vw, 13px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .node__aura {
    animation: none;
  }

  .travel-enter-active,
  .travel-leave-active,
  .menu__item {
    transition: none;
  }
}
</style>
