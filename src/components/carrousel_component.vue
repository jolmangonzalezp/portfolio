<script setup lang="ts">
import { ref } from 'vue'
import type { ProjectImage } from '@/types/project.type'
const props = defineProps<{ images: ProjectImage[] }>()

const index = ref(0)
const last = () => props.images.length - 1

function prev() {
  index.value = index.value === 0 ? last() : index.value - 1
}
function next() {
  index.value = index.value === last() ? 0 : index.value + 1
}
</script>

<template>
  <div
    v-if="images.length"
    class="carousel"
    role="region"
    aria-roledescription="carrusel"
    aria-label="Imágenes del proyecto"
  >
    <div class="track" :style="{ transform: `translateX(-${index * 100}%)` }">
      <img
        v-for="(img, i) in images"
        :key="img.src"
        :src="img.src"
        :alt="img.alt"
        :loading="i === 0 ? 'eager' : 'lazy'"
      />
    </div>

    <template v-if="images.length > 1">
      <button type="button" class="nav prev" aria-label="Imagen anterior" @click="prev">‹</button>
      <button type="button" class="nav next" aria-label="Imagen siguiente" @click="next">›</button>

      <div class="dots">
        <button
          v-for="(img, i) in images"
          :key="img.src"
          type="button"
          :class="{ active: i === index }"
          :aria-label="`Ir a la imagen ${i + 1}`"
          :aria-current="i === index"
          @click="index = i"
        />
      </div>
    </template>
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
  display: flex;
  height: 100%;
  transition: transform 0.4s ease;
}

.track img {
  flex: 0 0 100%;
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
}

.dots button {
  width: 0.55rem;
  height: 0.55rem;
  padding: 0;
  border: none;
  border-radius: 50%;
  background: rgb(255 255 255 / 55%);
  cursor: pointer;
}

.dots button.active {
  background: #fff;
}

@media (prefers-reduced-motion: reduce) {
  .track {
    transition: none;
  }
}
</style>
