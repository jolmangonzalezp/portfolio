<script setup lang="ts">
import { computed } from 'vue'
import ProjectDetail from '@/components/project_detail_component.vue'
import { useLocale } from '@/composables/useLocale'
import { persofinCase } from '@/data/architectureCases'
import type { ProjectImage, StackItem } from '@/types/project.type'
import Persofin from '@/assets/pics/logos/persofin.png'
import { Postgresql, Ratatui, Sqlite } from '@thesvg/vue'
import { faRust } from '@fortawesome/free-brands-svg-icons/faRust'
import Dioxus from '@/assets/pics/logos/dioxus.svg'

defineOptions({ inheritAttrs: false })

const { locale, t } = useLocale()

const images: ProjectImage[] = [{ src: Persofin, alt: 'Persofin' }]

const description = computed<string[]>(() => [
  t(
    'Persofin es un sistema de finanzas personales con contabilidad por partida doble, pensado para quienes no son contadores. Cada transacción se valida antes de guardarse, y una vez registrada no se modifica.',
    'Persofin is a personal finance system with double-entry accounting, designed for people who are not accountants. Every transaction is validated before it is saved, and once recorded it is never modified.',
  ),
  t(
    'Es local-first: todo el motor funciona sin conexión sobre SQLite cifrado, y la red es solo un transporte opcional para sincronizar con PostgreSQL, con relojes lógicos híbridos y cifrado de extremo a extremo.',
    'It is local-first: the whole engine works offline on encrypted SQLite, and the network is only an optional transport for syncing with PostgreSQL, using hybrid logical clocks and end-to-end encryption.',
  ),
  t(
    'Está organizado como un workspace de Rust con DDD: un núcleo de dominio compartido (contabilidad, presupuesto, metas, deudas y reportes), una capa de infraestructura y dos interfaces, terminal con Ratatui y móvil con Dioxus.',
    'It is organized as a Rust workspace with DDD: a shared domain core (accounting, budget, goals, debts and reports), an infrastructure layer and two interfaces, terminal with Ratatui and mobile with Dioxus.',
  ),
])

const stack: StackItem[] = [
  { name: 'rust', fa: faRust, color: '#d34516' },
  { name: 'ratatui', icon: Ratatui },
  { name: 'dioxus', src: Dioxus },
  { name: 'sqlite', icon: Sqlite },
  { name: 'postgres', icon: Postgresql },
]
</script>

<template>
  <ProjectDetail
    name="Persofin"
    :status="t('En diseño', 'In design')"
    :images="images"
    :description="description"
    :stack="stack"
    :arch-case="persofinCase[locale]"
  />
</template>
