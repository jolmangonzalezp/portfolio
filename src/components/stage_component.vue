<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'

import { usePortfolioNav } from '@/composables/usePortfolioNav'
import type { Direction } from '@/types/views.type'

const { currentView, navigationItems, setView } = usePortfolioNav()

// Filas de izquierda a derecha cuando los cometas dejan de rodear el nodo
const TOP: Direction[] = ['TL', 'T', 'TR', 'R']
const BOTTOM: Direction[] = ['L', 'BL', 'B', 'BR']

const pick = (dirs: Direction[]) =>
  dirs.flatMap((dir) => navigationItems.value.filter((item) => item.dir === dir))

const topItems = computed(() => pick(TOP))
const bottomItems = computed(() => pick(BOTTOM))

const stageRef = ref<HTMLElement | null>(null)
const nodeRef = ref<HTMLElement | null>(null)
let observer: ResizeObserver | null = null

function fitTails() {
  const stage = stageRef.value
  const node = nodeRef.value
  if (!stage || !node) return

  const n = node.getBoundingClientRect()
  const ix = n.width * 0.15
  const iy = n.height * 0.15
  const poly: [number, number][] = [
    [n.left + ix, n.top],
    [n.right - ix, n.top],
    [n.right, n.top + iy],
    [n.right, n.bottom - iy],
    [n.right - ix, n.bottom],
    [n.left + ix, n.bottom],
    [n.left, n.bottom - iy],
    [n.left, n.top + iy],
  ]

  stage.querySelectorAll<HTMLElement>('.connector').forEach((btn) => {
    // El ángulo viene del CSS (--angle); la cola sale por el lado opuesto
    const deg = parseFloat(getComputedStyle(btn).getPropertyValue('--angle'))
    if (Number.isNaN(deg)) return
    const rad = (deg * Math.PI) / 180
    const dx = -Math.cos(rad)
    const dy = -Math.sin(rad)

    const r = btn.getBoundingClientRect()
    const px = r.left + r.width / 2
    const py = r.top + r.height / 2

    let hit = Infinity
    for (let i = 0; i < poly.length; i++) {
      const [ax, ay] = poly[i]!
      const [bx, by] = poly[(i + 1) % poly.length]!
      const ex = bx - ax
      const ey = by - ay
      const denom = dx * ey - dy * ex
      if (Math.abs(denom) < 1e-9) continue
      const t = ((ax - px) * ey - (ay - py) * ex) / denom
      const u = ((ax - px) * dy - (ay - py) * dx) / denom
      if (t > 0 && u >= 0 && u <= 1 && t < hit) hit = t
    }

    if (Number.isFinite(hit)) {
      btn.style.setProperty('--tail-length', `${Math.max(hit + 24, 80).toFixed(1)}px`)
    }
  })
}

watch(navigationItems, () => nextTick(fitTails))

onMounted(() => {
  observer = new ResizeObserver(fitTails)
  if (stageRef.value) observer.observe(stageRef.value)
  document.fonts.ready.then(fitTails)
})

onBeforeUnmount(() => observer?.disconnect())
</script>
<template>
  <div ref="stageRef" class="stage">
    <nav class="connectors" aria-label="Navegación superior">
      <button
        v-for="item in topItems"
        :key="item.view"
        type="button"
        class="connector"
        :data-dir="item.dir"
        @click="setView(item.view)"
      >
        <span class="connector__comet">
          <span class="connector__tail" aria-hidden="true" />
          <span class="connector__head">{{ item.title }}</span>
        </span>
      </button>
    </nav>

    <section ref="nodeRef" class="node" :data-view="currentView.id">
      <div class="node__aura" aria-hidden="true">
        <div class="node__core" />
      </div>
      <div class="node__body">
        <slot :current-view="currentView.id" />
      </div>
    </section>

    <nav class="connectors" aria-label="Navegación inferior">
      <button
        v-for="item in bottomItems"
        :key="item.view"
        type="button"
        class="connector"
        :data-dir="item.dir"
        @click="setView(item.view)"
      >
        <span class="connector__comet">
          <span class="connector__tail" aria-hidden="true" />
          <span class="connector__head">{{ item.title }}</span>
        </span>
      </button>
    </nav>
  </div>
</template>

<style scoped>
.stage {
  position: relative;
  max-width: 900px;
  width: calc(100% - 250px);
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  padding: 1rem;
  z-index: 999;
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
  position: relative;
  isolation: isolate;
  width: 100%;
  height: calc(100% - 200px);
  display: flex;
  justify-content: center;
  align-items: center;
  color: var(--blue-1);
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
/* Borde luminoso (antes #fff → #d9c2ff) */
.node__core {
  position: absolute;
  inset: 0;
  clip-path: var(--octagon);
  background: linear-gradient(135deg, var(--blue-3), var(--blue-1));
  border: none;
}

/* Relleno (antes arrancaba en #fff) */
.node__core::after {
  content: '';
  position: absolute;
  inset: 3px;
  clip-path: var(--octagon);
  background: radial-gradient(
    ellipse at 50% 50%,
    var(--blue-5) 0%,
    var(--blue-4) 45%,
    var(--blue-3) 80%,
    var(--blue-2) 100%
  );
  box-shadow: inset 0 0 24px var(--blue-1);
}

.node .node__body {
  display: flex;
  flex-direction: column;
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

@media (prefers-reduced-motion: reduce) {
  .node__aura {
    animation: none;
  }
}

.connector {
  position: absolute;
  z-index: 1;
  isolation: isolate;
  pointer-events: auto;
  width: 132px;
  height: 48px;
  padding: 0;
  border: none;
  background: none;
  cursor: pointer;
}

/* Cabeza = fondo del item, con el texto dentro */
.connector__head {
  position: absolute;
  inset: 0;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 14px;
  border-radius: 999px;
  color: var(--blue-1);
  font-size: 14px;
  font-weight: 600;
  line-height: 1.15;
  text-align: center;
  background: radial-gradient(
    ellipse at var(--front, 50% 50%),
    var(--blue-5) 0%,
    var(--blue-4) 35%,
    var(--blue-3) 75%,
    var(--blue-4) 100%
  );
  box-shadow:
    0 0 14px 5px var(--blue-3),
    0 0 38px 14px var(--blue-1),
    inset 0 0 10px var(--blue-5);
  animation: head-pulse 3s ease-in-out infinite;
  transition: scale 0.2s;
}

/* Cola: nace en el centro de la cabeza y sale por el lado opuesto a --angle */
.connector__tail {
  position: absolute;
  z-index: 0;
  left: 50%;
  top: calc(50% - 22px);
  width: var(--tail-length, 120px);
  height: 44px;
  transform-origin: 0 50%;
  transform: rotate(calc(var(--angle, 0deg) + 180deg));
  filter: blur(2.5px);
  pointer-events: none;
  animation: tail-flicker 3s ease-in-out infinite;
}

.connector__tail::before,
.connector__tail::after {
  content: '';
  position: absolute;
  inset: 0;
}

/* Cuerpo difuso: fino en la cabeza, ancho y desvanecido al final */
.connector__tail::before {
  clip-path: polygon(0 42%, 100% 0, 100% 100%, 0 58%);
  background: linear-gradient(
    90deg,
    var(--blue-5),
    var(--blue-4) 30%,
    var(--blue-3) 65%,
    var(--blue-2)
  );
}

/* Haz brillante central */
.connector__tail::after {
  clip-path: polygon(0 47%, 100% 38%, 100% 62%, 0 53%);
  background: linear-gradient(90deg, var(--blue-5), var(--blue-3) 75%);
}

.connector:hover .connector__head,
.connector:focus-visible .connector__head {
  scale: 1.06;
}

@keyframes head-pulse {
  0%,
  100% {
    filter: brightness(1);
  }

  50% {
    filter: brightness(1.12);
  }
}

@keyframes tail-flicker {
  0%,
  100% {
    opacity: 0.75;
  }

  50% {
    opacity: 1;
  }
}

@media (prefers-reduced-motion: reduce) {
  .connector__head,
  .connector__tail {
    animation: none;
  }
}

.connector[data-dir='T'] {
  bottom: calc(100% - 5rem);
  left: 50%;
  transform: translateX(-50%);
}

.connector[data-dir='B'] {
  top: calc(100% - 5rem);
  left: 50%;
  transform: translateX(-50%);
}

.connector[data-dir='L'] {
  right: calc(100% + 2.5rem);
  top: 50%;
  transform: translateY(-50%);
}

.connector[data-dir='R'] {
  left: calc(100% + 2.5rem);
  top: 50%;
  transform: translateY(-50%);
}

.connector[data-dir='TL'] {
  bottom: calc(100% - 5rem);
  right: calc(100% + 2.5rem);
}

.connector[data-dir='TR'] {
  bottom: calc(100% - 5rem);
  left: calc(100% + 2.5rem);
}

.connector[data-dir='BL'] {
  top: calc(100% - 5rem);
  right: calc(100% + 2.5rem);
}

.connector[data-dir='BR'] {
  top: calc(100% - 5rem);
  left: calc(100% + 2.5rem);
}

.connector[data-dir='R'] {
  --angle: 0deg;
  --label-x: 71px;
  --label-y: 0px;
  --tail-length: 132px;
}

.connector[data-dir='BR'] {
  --angle: 45deg;
  --label-x: 58px;
  --label-y: 26px;
  --tail-length: 215px;
}

.connector[data-dir='B'] {
  --angle: 90deg;
  --label-x: 0px;
  --label-y: 34px;
  --tail-length: 75px;
}

.connector[data-dir='BL'] {
  --angle: 135deg;
  --label-x: -58px;
  --label-y: 26px;
  --tail-length: 215px;
}

.connector[data-dir='L'] {
  --angle: 180deg;
  --label-x: -71px;
  --label-y: 0px;
  --tail-length: 132px;
}

.connector[data-dir='TL'] {
  --angle: 225deg;
  --label-x: -58px;
  --label-y: -26px;
  --tail-length: 215px;
}

.connector[data-dir='T'] {
  --angle: 270deg;
  --label-x: 0px;
  --label-y: -34px;
  --tail-length: 75px;
}

.connector[data-dir='TR'] {
  --angle: 315deg;
  --label-x: 58px;
  --label-y: -26px;
  --tail-length: 215px;
}

.connector__tail::before {
  clip-path: polygon(0 0, 100% 42%, 100% 58%, 0 100%);
  background: linear-gradient(
    270deg,
    var(--blue-5),
    var(--blue-4) 30%,
    var(--blue-3) 65%,
    var(--blue-2)
  );
}

/* Break 1: cometas sin cola, repartidos en una fila sobre el nodo y otra debajo */
@media (max-width: 1272px) {
  .stage {
    width: 100%;
    gap: 1.5rem;
  }

  .node {
    flex: 1;
    height: auto;
    min-height: 0;
  }

  .connectors {
    flex-shrink: 0;
    width: 100%;
    min-height: 48px;
    display: flex;
    flex-wrap: wrap;
    justify-content: space-evenly;
    gap: 1rem;
  }

  .connectors .connector {
    position: relative;
    inset: auto;
    transform: none;
  }

  .connector__tail {
    display: none;
  }
}

/* Cometas compactos: hasta cuatro caben en una sola fila */
@media (max-width: 640px) {
  .stage {
    gap: 1rem;
  }

  .connectors {
    min-height: 40px;
    flex-wrap: nowrap;
    gap: 0.4rem;
  }

  .connectors .connector {
    flex: 1 1 0;
    min-width: 0;
    max-width: 110px;
    height: 40px;
  }

  .connector__head {
    padding: 0 4px;
    font-size: 11px;
  }
}

/* Pantallas de unos 450px: vértices más pequeños para dar espacio al contenido */
@media (max-width: 480px) {
  .node {
    --cut: 1.5rem;
  }
}
</style>
