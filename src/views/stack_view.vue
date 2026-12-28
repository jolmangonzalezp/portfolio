<script setup lang="ts">
import type { Component } from 'vue'
import {
  ArchLinux,
  Gradle,
  Java,
  Laravel,
  Linux,
  Mariadb,
  Postgresql,
  Spring,
  Sqlite,
  Typescript,
  Vite,
  Vue,
} from '@thesvg/vue'

import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faGolang, faRust, type IconDefinition } from '@fortawesome/free-brands-svg-icons'

interface Tech {
  name: string
  src?: Component // logo SVG de @thesvg/vue
  fa?: IconDefinition // o icono de Font Awesome
  color?: string
}

interface Group {
  title: string
  items: Tech[]
}

const groups: Group[] = [
  {
    title: 'Frontend',
    items: [
      { name: 'Vue', src: Vue },
      { name: 'TypeScript', src: Typescript },
      { name: 'Vite', src: Vite },
    ],
  },
  {
    title: 'Backend',
    items: [
      { name: 'Java', src: Java },
      { name: 'Spring', src: Spring },
      { name: 'Laravel', src: Laravel },
    ],
  },
  {
    title: 'Datos',
    items: [
      { name: 'PostgreSQL', src: Postgresql },
      { name: 'MariaDB', src: Mariadb },
      { name: 'SQLite', src: Sqlite },
    ],
  },
  {
    title: 'Herramientas',
    items: [
      { name: 'Gradle', src: Gradle },
      { name: 'Linux', src: Linux },
      { name: 'Arch Linux', src: ArchLinux },
    ],
  },
  {
    title: 'En aprendizaje',
    items: [
      { name: 'Rust', fa: faRust, color: '#d34516' },
      { name: 'Golang', fa: faGolang, color: '#00add8' },
    ],
  },
]
</script>

<template>
  <div class="view">
    <h1>Stack</h1>
    <section class="groups">
      <div v-for="g in groups" :key="g.title" class="group">
        <h2>{{ g.title }}</h2>
        <ul>
          <li v-for="i in g.items" :key="i.name">
            <component :is="i.src" aria-hidden="true" v-if="i.src" />
            <FontAwesomeIcon v-else-if="i.fa" :icon="i.fa" :style="{ color: i.color }" />
            <span>{{ i.name }}</span>
          </li>
        </ul>
      </div>
    </section>
  </div>
</template>

<style scoped>
.view {
  width: 100%;
  min-height: 0;
  padding: 0.5rem 0;
  overflow-x: hidden;
  overflow-y: auto;
  scrollbar-width: none;
  -ms-overflow-style: none;
}

.view::-webkit-scrollbar {
  display: none;
}

h1 {
  text-align: center;
}

h2 {
  margin: 0 0 0.4rem;
}

.groups {
  width: 100%;
  margin: 1rem auto 0;
  display: flex;
  justify-content: flex-start;
  align-items: center;
  flex-wrap: wrap;
}

.groups .group {
  width: min(21rem, 100%);
  margin: 1rem auto 0;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: center;
}

.groups .group ul {
  width: min(17rem, 100%);
  display: flex;
  justify-content: space-around;
  align-items: center;
}

.groups .group ul li {
  width: 5.5rem;
  height: 5.5rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  text-align: center;
}

.groups .group ul li svg {
  font-size: 4rem;
}
</style>
