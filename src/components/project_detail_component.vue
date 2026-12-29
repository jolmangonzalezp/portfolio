<script setup lang="ts">
import { useLocale } from '@/composables/useLocale'
import { vScrollFade } from '@/directives/scrollFade'
import ImageCarousel from '@/components/carrousel_component.vue'
import ArchitectureCase from '@/components/architecture_case_component.vue'
import type { ArchCase } from '@/types/architecture.type'
import type { ProjectImage, ProjectLink, StackItem } from '@/types/project.type'

import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'

const { t } = useLocale()

defineProps<{
  name: string
  status?: string
  images: ProjectImage[]
  description: string[]
  stack: StackItem[]
  zoomable?: boolean
  links?: ProjectLink[]
  archCase?: ArchCase
}>()
</script>

<template>
  <div class="detail">
    <header class="head">
      <h1>{{ name }}</h1>
      <span v-if="status" class="status">{{ status }}</span>
    </header>

    <div v-scroll-fade class="content">
      <ImageCarousel :images="images" :zoomable="zoomable" class="carrousel" />

      <section class="block">
        <h2>{{ t('Descripción', 'Description') }}</h2>
        <p v-for="(p, i) in description" :key="i">{{ p }}</p>
      </section>

      <ArchitectureCase v-if="archCase" :arch-case="archCase" class="block" />

      <section class="block">
        <h2>Stack</h2>
        <ul class="stack">
          <li v-for="s in stack" :key="s.name" class="stack-item">
            <component :is="s.icon" v-if="s.icon" />
            <FontAwesomeIcon v-else-if="s.fa" :icon="s.fa" :style="{ color: s.color }" />
            <img v-else :src="s.src" :alt="s.name" />
          </li>
        </ul>
      </section>

      <div v-if="links?.length" class="links">
        <a
          v-for="l in links"
          :key="l.href"
          :href="l.href"
          target="_blank"
          rel="noopener noreferrer"
        >
          {{ l.label }}
        </a>
      </div>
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

.links {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.8rem;
  margin: 1.5rem 0 1rem;
}

.links a {
  padding: 0.6rem 1.4rem;
  border: 2px solid var(--blue-1);
  border-radius: 999px;
  background: var(--blue-1);
  color: var(--blue-5);
  font-weight: 700;
  text-decoration: none;
}

.links a:hover {
  background: var(--blue-2);
}

.links a:focus-visible {
  outline: 3px solid var(--blue-2);
  outline-offset: 3px;
}
</style>
