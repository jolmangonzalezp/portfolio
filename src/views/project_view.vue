<script setup lang="ts">
import { usePortfolioNav } from '@/composables/usePortfolioNav'
import type { View } from '@/types/views.type'

import LoanManager from '@/assets/pics/logos/loanmanager.webp'
import AtriosPMS from '@/assets/pics/logos/atrio-pms.webp'
import Persofin from '@/assets/pics/logos/persofin.png'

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
const projects: Project[] = [
  {
    view: 'loanmanager',
    name: 'LoanManager',
    logo: { src: LoanManager, alt: 'Loan Manager' },
    summary: 'Sistema de gestión de préstamos.',
  },
  {
    view: 'atrios',
    name: 'Atrios PMS',
    logo: { src: AtriosPMS, alt: 'Atrios PMS' },
    status: 'En desarrollo',
    summary: 'Sistema hotelero multitenant, con un espacio de datos aislado por hotel.',
  },
  {
    view: 'persofin',
    name: 'Persofin',
    logo: { src: Persofin, alt: 'Persofin' },
    status: 'En diseño',
    summary: 'Finanzas personales con contabilidad para quienes no son contadores.',
  },
]

const { setView } = usePortfolioNav()
</script>

<template>
  <h1>Proyectos</h1>
  <section class="projects">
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
        <span class="status">{{ p.status }}</span>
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
  align-items: center;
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
}

.projects .project header {
  width: 100%;
}

.projects .project header h2 {
  text-align: center;
}

.projects .project header span {
  font-style: italic;
  text-align: center;
}

.projects .project .logo {
  height: 3rem;
  text-align: center;
}

.projects .project .logo img {
  height: 100%;
}
</style>
