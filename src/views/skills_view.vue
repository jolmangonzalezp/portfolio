<script setup lang="ts">
import { computed, ref, type Component } from 'vue'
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

import { useLocale } from '@/composables/useLocale'
import { usePortfolioNav } from '@/composables/usePortfolioNav'
import { vScrollFade } from '@/directives/scrollFade'
import type { ArchItem } from '@/types/architecture.type'
import type { View } from '@/types/views.type'

defineOptions({ inheritAttrs: false })

const { t } = useLocale()

type TabId = 'architecture' | 'stack'

interface SkillGroup {
  title: string
  skills: ArchItem[]
}

const skillGroups = computed<SkillGroup[]>(() => [
  {
    title: t('Modelado del dominio', 'Domain modeling'),
    skills: [
      {
        title: t('DDD y contextos delimitados', 'DDD and bounded contexts'),
        text: t(
          'Cada concepto tiene un único dueño: 14 contextos en Atrio y 5 en Persofin.',
          'Every concept has a single owner: 14 contexts in Atrio and 5 in Persofin.',
        ),
      },
      {
        title: t('Agregados e invariantes', 'Aggregates and invariants'),
        text: t(
          'Reglas que el propio agregado protege: máquinas de estado con transiciones guardadas y asientos contables inmutables.',
          'Rules the aggregate itself protects: state machines with guarded transitions and immutable journal entries.',
        ),
      },
      {
        title: t('Mapa de contextos', 'Context mapping'),
        text: t(
          'Relaciones tipadas entre contextos (cliente-proveedor, núcleo compartido, asociación) en lugar de flechas genéricas.',
          'Typed relationships between contexts (customer-supplier, shared kernel, partnership) instead of generic arrows.',
        ),
      },
    ],
  },
  {
    title: t('Arquitectura', 'Architecture'),
    skills: [
      {
        title: t(
          'Monolito modular y Clean Architecture',
          'Modular monolith and Clean Architecture',
        ),
        text: t(
          'Dominio independiente del framework y módulos que se pueden extraer a servicios si la escala lo pide.',
          'A framework-independent domain and modules that can be extracted into services if scale demands it.',
        ),
      },
      {
        title: t('Puertos y adaptadores', 'Ports and adapters'),
        text: t(
          'Las reglas que cruzan contextos se consultan por un puerto, sin que un agregado acceda a los datos de otro.',
          'Rules that cross contexts are queried through a port, so no aggregate accesses the data of another.',
        ),
      },
      {
        title: t('Eventos y modelos de lectura', 'Events and read models'),
        text: t(
          'Eventos de dominio para reaccionar entre contextos y proyecciones de lectura separadas de la escritura.',
          'Domain events to react across contexts, and read projections kept separate from writes.',
        ),
      },
    ],
  },
  {
    title: t('Datos y consistencia', 'Data and consistency'),
    skills: [
      {
        title: t('Multitenencia', 'Multi-tenancy'),
        text: t(
          'Un schema de PostgreSQL por tenant, con el tenant resuelto fuera del dominio.',
          'One PostgreSQL schema per tenant, with the tenant resolved outside the domain.',
        ),
      },
      {
        title: t('Trade-offs de consistencia', 'Consistency trade-offs'),
        text: t(
          'Eventual por defecto, y transacción atómica donde perder dinero en silencio no es aceptable.',
          'Eventual by default, and an atomic transaction where silently losing money is not acceptable.',
        ),
      },
      {
        title: t('Local-first y sincronización', 'Local-first and sync'),
        text: t(
          'Motor sin conexión sobre SQLite y sincronización con relojes lógicos híbridos (en diseño).',
          'An offline engine on SQLite and syncing with hybrid logical clocks (in design).',
        ),
      },
      {
        title: t('Precisión en dinero', 'Money precision'),
        text: t(
          'Montos en enteros, decimales exactos o punto fijo, nunca en flotantes.',
          'Amounts as integers, exact decimals or fixed point, never floating point.',
        ),
      },
    ],
  },
  {
    title: t('Práctica de ingeniería', 'Engineering practice'),
    skills: [
      {
        title: t('Decisiones documentadas', 'Documented decisions'),
        text: t(
          'Registro de decisiones de arquitectura: 46 ADR en Atrio, cada una con su razón.',
          'Architecture decision records: 46 ADRs in Atrio, each with its rationale.',
        ),
      },
      {
        title: t('Seguridad y trazabilidad', 'Security and traceability'),
        text: t(
          'Roles y permisos, bloqueo por intentos fallidos, auditoría de solo escritura y cifrado de extremo a extremo (en diseño).',
          'Roles and permissions, lockout after failed attempts, append-only auditing and end-to-end encryption (in design).',
        ),
      },
    ],
  },
])

const cases = computed<{ view: View; label: string }[]>(() => [
  { view: 'atrios', label: t('Ver caso Atrio PMS', 'View Atrio PMS case') },
  { view: 'persofin', label: t('Ver caso Persofin', 'View Persofin case') },
  { view: 'loanmanager', label: t('Ver caso LoanManager', 'View LoanManager case') },
])

interface Tech {
  name: string
  src?: Component // logo SVG de @thesvg/vue
  fa?: IconDefinition // o icono de Font Awesome
  color?: string
}

interface StackGroup {
  title: string
  items: Tech[]
}

const stackGroups = computed<StackGroup[]>(() => [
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
    title: t('Datos', 'Data'),
    items: [
      { name: 'PostgreSQL', src: Postgresql },
      { name: 'MariaDB', src: Mariadb },
      { name: 'SQLite', src: Sqlite },
    ],
  },
  {
    title: t('Herramientas', 'Tools'),
    items: [
      { name: 'Gradle', src: Gradle },
      { name: 'Linux', src: Linux },
      { name: 'Arch Linux', src: ArchLinux },
    ],
  },
  {
    title: t('En aprendizaje', 'Learning'),
    items: [
      { name: 'Rust', fa: faRust, color: '#d34516' },
      { name: 'Golang', fa: faGolang, color: '#00add8' },
    ],
  },
])

const tabs = computed<{ id: TabId; label: string }[]>(() => [
  { id: 'architecture', label: t('Arquitectura', 'Architecture') },
  { id: 'stack', label: 'Stack' },
])

const activeTab = ref<TabId>('architecture')

const { setView } = usePortfolioNav()
</script>

<template>
  <div class="view">
    <h1>{{ t('Habilidades', 'Skills') }}</h1>

    <div class="tabs" role="group" :aria-label="t('Tipo de habilidad', 'Skill type')">
      <button
        v-for="tab in tabs"
        :key="tab.id"
        type="button"
        class="tab"
        :class="{ active: tab.id === activeTab }"
        :aria-pressed="tab.id === activeTab"
        @click="activeTab = tab.id"
      >
        {{ tab.label }}
      </button>
    </div>

    <div :key="activeTab" v-scroll-fade class="content">
      <div v-if="activeTab === 'architecture'" class="architecture">
        <p class="summary">
          {{
            t(
              'Las decisiones de diseño que sé tomar, y en qué proyecto las apliqué.',
              'The design decisions I know how to make, and the project where I applied each one.',
            )
          }}
        </p>

        <section v-for="g in skillGroups" :key="g.title" class="block">
          <h2>{{ g.title }}</h2>
          <ul class="skills">
            <li v-for="s in g.skills" :key="s.title">
              <strong>{{ s.title }}</strong>
              <span>{{ s.text }}</span>
            </li>
          </ul>
        </section>

        <div class="cases">
          <button v-for="c in cases" :key="c.view" type="button" @click="setView(c.view)">
            {{ c.label }}
          </button>
        </div>
      </div>

      <div v-else class="groups">
        <div v-for="g in stackGroups" :key="g.title" class="group">
          <h2>{{ g.title }}</h2>
          <ul>
            <li v-for="i in g.items" :key="i.name">
              <component :is="i.src" v-if="i.src" aria-hidden="true" />
              <FontAwesomeIcon v-else-if="i.fa" :icon="i.fa" :style="{ color: i.color }" />
              <span>{{ i.name }}</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.view {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  min-height: 0;
  padding: 0.5rem 0;
}

h1 {
  flex-shrink: 0;
  text-align: center;
}

.tabs {
  flex-shrink: 0;
  display: flex;
  gap: 0.5rem;
  margin-bottom: 0.8rem;
}

.tab {
  padding: 0.2rem 0.9rem;
  border: 1px solid currentColor;
  border-radius: 999px;
  background: none;
  color: inherit;
  font: inherit;
  font-size: 0.8rem;
  cursor: pointer;
}

.tab.active {
  background: color-mix(in srgb, currentColor 18%, transparent);
  font-weight: 700;
}

.content {
  width: 100%;
  min-height: 0;
  padding: 0.5rem 0;
  overflow-x: hidden;
  overflow-y: auto;
  scrollbar-width: none;
  -ms-overflow-style: none;
}

.content::-webkit-scrollbar {
  display: none;
}

.architecture {
  width: min(38rem, 88%);
  margin: 0 auto;
}

.architecture h2 {
  margin: 0 0 0.5rem;
  font-size: 1.05rem;
}

.summary {
  text-align: center;
}

.block {
  margin-top: 1.2rem;
}

.skills {
  display: grid;
  gap: 0.6rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.skills li {
  display: grid;
  gap: 0.1rem;
}

.skills strong {
  font-size: 0.9rem;
}

.skills span {
  font-size: 0.8rem;
  line-height: 1.4;
}

.cases {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.8rem;
  margin: 1.5rem 0 1rem;
}

.cases button {
  padding: 0.6rem 1.4rem;
  border: 2px solid var(--blue-1);
  border-radius: 999px;
  background: none;
  color: inherit;
  font: inherit;
  font-weight: 700;
  cursor: pointer;
}

.cases button:hover {
  background: var(--blue-1);
  color: var(--blue-5);
}

.cases button:focus-visible,
.tab:focus-visible {
  outline: 3px solid var(--blue-2);
  outline-offset: 3px;
}

.group h2 {
  margin: 0 0 0.4rem;
}

.groups {
  width: 100%;
  margin: 0 auto;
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
