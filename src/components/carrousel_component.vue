<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useLocale } from '@/composables/useLocale'
import type { ProjectImage } from '@/types/project.type'

const props = defineProps<{ images: ProjectImage[]; zoomable?: boolean }>()

const { t } = useLocale()

const index = ref(0)
const current = computed(() => props.images[index.value])
const last = () => props.images.length - 1

const dialogRef = ref<HTMLDialogElement | null>(null)

function prev() {
  index.value = index.value === 0 ? last() : index.value - 1
}
function next() {
  index.value = index.value === last() ? 0 : index.value + 1
}

// Deslizar con el dedo; con ratón se usan las flechas
const SWIPE_MIN = 40
let startX: number | null = null
let swiped = false

function onPointerDown(e: PointerEvent) {
  swiped = false
  startX = e.pointerType === 'mouse' || props.images.length < 2 ? null : e.clientX
}
function onPointerUp(e: PointerEvent) {
  if (startX === null) return
  const delta = e.clientX - startX
  startX = null
  if (Math.abs(delta) < SWIPE_MIN) return
  swiped = true
  setTimeout(() => (swiped = false), 300)
  if (delta < 0) next()
  else prev()
}

function open() {
  // Un deslizamiento no debe abrir el visor
  if (swiped) return
  dialogRef.value?.showModal()
  // El visor ocupa una entrada del historial para que "atrás" lo cierre sin salir del proyecto
  history.pushState({ ...history.state, viewer: true }, '')
}
function close() {
  dialogRef.value?.close()
}

// Cerrado con la ×, el fondo o Escape: se retira su entrada del historial
function onClosed() {
  if (history.state?.viewer) history.back()
}
function onPopState(e: PopStateEvent) {
  if (!e.state?.viewer) close()
}
onMounted(() => window.addEventListener('popstate', onPopState))
onBeforeUnmount(() => window.removeEventListener('popstate', onPopState))
</script>

<template>
  <div
    v-if="images.length"
    class="carousel"
    role="region"
    :aria-roledescription="t('carrusel', 'carousel')"
    :aria-label="t('Imágenes del proyecto', 'Project images')"
  >
    <div
      class="track"
      :style="{ transform: `translateX(-${index * 100}%)` }"
      @pointerdown="onPointerDown"
      @pointerup="onPointerUp"
      @pointercancel="startX = null"
    >
      <component
        :is="zoomable ? 'button' : 'div'"
        v-for="(img, i) in images"
        :key="img.src"
        class="slide"
        :class="{ zoomable }"
        :type="zoomable ? 'button' : undefined"
        :aria-label="zoomable ? `${t('Ampliar imagen', 'Enlarge image')}: ${img.alt}` : undefined"
        :inert="i !== index"
        @click="zoomable && open()"
      >
        <img :src="img.src" :alt="img.alt" :loading="i === 0 ? 'eager' : 'lazy'" />
      </component>
    </div>

    <template v-if="images.length > 1">
      <button
        type="button"
        class="nav prev"
        :aria-label="t('Imagen anterior', 'Previous image')"
        @click="prev"
      >
        ‹
      </button>
      <button
        type="button"
        class="nav next"
        :aria-label="t('Imagen siguiente', 'Next image')"
        @click="next"
      >
        ›
      </button>

      <div class="dots">
        <button
          v-for="(img, i) in images"
          :key="img.src"
          type="button"
          :class="{ active: i === index }"
          :aria-label="`${t('Ir a la imagen', 'Go to image')} ${i + 1}`"
          :aria-current="i === index"
          @click="index = i"
        />
      </div>
    </template>

    <dialog
      v-if="zoomable && current"
      ref="dialogRef"
      class="viewer"
      :aria-label="t('Imagen ampliada', 'Enlarged image')"
      @close="onClosed"
      @click.self="close"
      @keydown.left.prevent="prev"
      @keydown.right.prevent="next"
    >
      <div class="viewer__bar">
        <span>{{ current.alt }} ({{ index + 1 }}/{{ images.length }})</span>
        <button type="button" class="viewer__btn" :aria-label="t('Cerrar', 'Close')" @click="close">
          ×
        </button>
      </div>
      <div class="viewer__image" @click.self="close">
        <img :key="current.src" :src="current.src" :alt="current.alt" />
      </div>
      <div v-if="images.length > 1" class="viewer__bar viewer__bar--nav">
        <button
          type="button"
          class="viewer__btn"
          :aria-label="t('Imagen anterior', 'Previous image')"
          @click="prev"
        >
          ‹
        </button>
        <button
          type="button"
          class="viewer__btn"
          :aria-label="t('Imagen siguiente', 'Next image')"
          @click="next"
        >
          ›
        </button>
      </div>
    </dialog>
  </div>
</template>

<style scoped>
.carousel {
  position: relative;
  width: min(100%, 30rem);
  aspect-ratio: 16 / 9;
  margin: 0 auto;
  overflow: hidden;
  border-radius: 1rem;
  box-shadow: 0 0 1.2rem 0.3rem var(--blue-3);
}

.track {
  touch-action: pan-y;
  display: flex;
  height: 100%;
  transition: transform 0.4s ease;
}

.slide {
  flex: 0 0 100%;
  width: 100%;
  height: 100%;
  border: none;
  background: none;
}

.slide.zoomable {
  cursor: zoom-in;
}

.slide.zoomable:focus-visible {
  outline: 3px solid var(--blue-5);
  outline-offset: -3px;
}

.slide img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.nav {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 2rem;
  height: 2rem;
  border: none;
  border-radius: 50%;
  background: rgb(0 0 0 / 45%);
  color: #fff;
  font-size: 1.3rem;
  line-height: 1;
  cursor: pointer;
}

.prev {
  left: 0.5rem;
}
.next {
  right: 0.5rem;
}

.dots {
  position: absolute;
  bottom: 0.5rem;
  left: 0;
  right: 0;
  display: flex;
  justify-content: center;
  gap: 0.4rem;
  pointer-events: none;
}

.dots button {
  width: 0.55rem;
  height: 0.55rem;
  padding: 0;
  border: none;
  border-radius: 50%;
  background: rgb(255 255 255 / 55%);
  cursor: pointer;
  pointer-events: auto;
}

.dots button.active {
  background: #fff;
}

.viewer {
  width: 100vw;
  height: 100dvh;
  max-width: none;
  max-height: none;
  padding: 1rem;
  border: none;
  background: color-mix(in srgb, var(--blue-1) 94%, transparent);
  color: var(--blue-5);
}

.viewer[open] {
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
}

.viewer__bar {
  flex-shrink: 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
}

.viewer__bar--nav {
  justify-content: center;
}

.viewer__btn {
  width: 2.75rem;
  height: 2.75rem;
  border: 1px solid var(--blue-4);
  border-radius: 50%;
  background: none;
  color: inherit;
  font: inherit;
  font-size: 1.5rem;
  line-height: 1;
  cursor: pointer;
}

.viewer__btn:hover,
.viewer__btn:focus-visible {
  background: var(--blue-4);
  color: var(--blue-1);
}

.viewer__image {
  flex: 1;
  min-height: 0;
  display: flex;
  justify-content: safe center;
  align-items: center;
  overflow: auto;
}

.viewer__image img {
  max-width: 100%;
  max-height: 100%;
  border-radius: 0.5rem;
}

/* En pantallas estrechas la captura mantiene un alto legible y se desplaza de lado */
@media (max-width: 768px) {
  .viewer__image img {
    max-width: none;
    height: min(60vh, 100%);
  }
}

@media (prefers-reduced-motion: reduce) {
  .track {
    transition: none;
  }
}
</style>
