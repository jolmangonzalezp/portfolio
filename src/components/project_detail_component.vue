<script setup lang="ts">
import ImageCarousel from '@/components/carrousel_component.vue'
import type { ProjectImage, StackItem } from '@/types/project.type'

import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'

defineProps<{
  name: string
  status?: string
  images: ProjectImage[]
  description: string[]
  stack: StackItem[]
}>()
</script>

<template>
  <div class="detail">
    <header class="head">
      <h1>{{ name }}</h1>
      <span v-if="status" class="status">{{ status }}</span>
    </header>

    <div class="content">
      <ImageCarousel :images="images" class="carrousel" />

      <section class="block">
        <h2>Descripción</h2>
        <p v-for="(p, i) in description" :key="i">{{ p }}</p>
      </section>

      <section class="block">
        <h2>Stack</h2>
        <ul class="stack">
          <li v-for="t in stack" :key="t.name" class="stack-item">
            <component :is="t.icon" v-if="t.icon" />
            <FontAwesomeIcon v-else-if="t.fa" :icon="t.fa" :style="{ color: t.color }" />
            <img v-else :src="t.src" :alt="t.name" />
          </li>
        </ul>
      </section>
    </div>
  </div>
</template>

<style scoped>
.detail {
  display: flex;
  flex-direction: column;
  margin: 0 auto;
  width: 90%;
  min-height: 0;
  padding: 0.5rem 0;
}

.head {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
}

.status {
  padding: 0.1rem 0.6rem;
  border: 1px solid currentColor;
  border-radius: 999px;
  font-size: 0.7rem;
  font-style: italic;
  white-space: nowrap;
}

.content {
  flex: 0 1 auto;
  min-height: 0;
  padding: 1rem;
  display: flex;
  flex-direction: column;
  justify-content: safe center;
  align-items: center;
  overflow: auto;
  scrollbar-width: none;
  -ms-overflow-style: none;
}

.content::-webkit-scrollbar {
  display: none;
}

.content > * {
  flex-shrink: 0;
}

.block {
  margin-top: 1.2rem;
  width: 100%;
  max-width: min(70ch, 80%);
}

.content .carrousel {
  width: min(100%, 25rem);
  height: auto;
  aspect-ratio: 16 / 9;
}

h2 {
  margin: 0 0 0.4rem;
  font-size: 1.05rem;
}

p {
  margin: 0 0 0.6rem;
  line-height: 1.5;
}

.stack {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 0.6rem;
  margin: 0 auto;
  padding: 0;
  list-style: none;
}

.stack .stack-item {
  position: relative;
  padding: 0.1rem 0.6rem;
}

.stack .stack-item svg,
.stack .stack-item img {
  height: 2rem;
  width: auto;
}
</style>
