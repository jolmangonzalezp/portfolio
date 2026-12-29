<script setup lang="ts">
import { computed } from 'vue'
import { useLocale } from '@/composables/useLocale'
import { vScrollFade } from '@/directives/scrollFade'
import { usePortfolioNav } from '@/composables/usePortfolioNav'
import type { View } from '@/types/views.type'

import LoanManager from '@/assets/pics/logos/loanmanager.webp'
import AtriosPMS from '@/assets/pics/logos/atrio-pms.webp'
import Persofin from '@/assets/pics/logos/persofin.png'

const { t } = useLocale()

interface ProjectImage {
  src: string
  alt: string
}

interface Project {
  view: View
  name: string
  logo?: ProjectImage
  status?: string
  summary: string
}
const projects = computed<Project[]>(() => [
  {
    view: 'loanmanager',
    name: 'LoanManager',
    logo: { src: LoanManager, alt: 'LoanManager' },
    summary: t('Sistema de gestión de préstamos.', 'Loan management system.'),
  },
  {
    view: 'atrios',
    name: 'Atrio PMS',
    logo: { src: AtriosPMS, alt: 'Atrio PMS' },
    status: t('En desarrollo', 'In development'),
    summary: t(
      'Sistema hotelero multitenant, con un espacio de datos aislado por hotel.',
      'Multi-tenant hotel system, with an isolated data space for each hotel.',
    ),
  },
  {
    view: 'persofin',
    name: 'Persofin',
    logo: { src: Persofin, alt: 'Persofin' },
    status: t('En diseño', 'In design'),
    summary: t(
      'Finanzas personales con contabilidad para quienes no son contadores.',
      'Personal finance with real accounting, for people who are not accountants.',
    ),
  },
])

const { setView } = usePortfolioNav()
</script>

<template>
  <h1>{{ t('Proyectos', 'Projects') }}</h1>
  <section v-scroll-fade class="projects">
    <div
      v-for="p in projects"
      :key="p.view"
      class="project"
      role="button"
      tabindex="0"
      @click="setView(p.view)"
      @keydown.enter="setView(p.view)"
      @keydown.space.prevent="setView(p.view)"
    >
      <header>
        <h2>{{ p.name }}</h2>
        <span v-if="p.status" class="status">{{ p.status }}</span>
      </header>
      <div class="logo" v-if="p.logo?.src">
        <img :src="p.logo?.src" :alt="p.logo?.alt" />
      </div>

      <p>{{ p.summary }}</p>
    </div>
  </section>
</template>

<style scoped>
h1 {
  text-align: center;
}

.projects {
  width: 95%;
  max-height: calc(100% - 4.5rem);
  margin: 0 auto;
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: stretch;
  flex-wrap: wrap;
  overflow: auto;
  scrollbar-width: none;
  -ms-overflow-style: none;
}

.projects::-webkit-scrollbar {
  display: none;
}

.projects .project {
  width: min(20rem, calc(100% - 2rem));
  margin: 1rem;
  cursor: pointer;
  box-shadow: 0 0 1.2rem 0.3rem var(--blue-3);
  border-radius: 2rem;
  padding: 1rem;
  min-height: 13rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 0.6rem;
  transition:
    transform 0.2s ease,
    background 0.2s ease;
}

.projects .project:hover,
.projects .project:focus-visible {
  transform: translateY(-4px);
  background: color-mix(in srgb, var(--blue-5) 45%, transparent);
}

.projects .project:focus-visible {
  outline: 3px solid var(--blue-2);
}

.projects .project p {
  text-align: center;
}

@media (prefers-reduced-motion: reduce) {
  .projects .project {
    transition: none;
  }
}

.projects .project header {
  width: 100%;
  text-align: center;
}

.projects .project header h2 {
  text-align: center;
}

.projects .project header span {
  padding: 0.1rem 0.6rem;
  border: 1px solid currentColor;
  border-radius: 999px;
  font-size: 0.75rem;
  font-style: italic;
}

.projects .project .logo {
  height: 3rem;
  text-align: center;
}

.projects .project .logo img {
  height: 100%;
}
</style>
