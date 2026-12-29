<script setup lang="ts">
import ProjectDetail from '@/components/project_detail_component.vue'
import { persofinCase } from '@/data/architectureCases'
import type { ProjectImage, StackItem } from '@/types/project.type'
import Persofin from '@/assets/pics/logos/persofin.png'
import { Postgresql, Ratatui, Sqlite } from '@thesvg/vue'
import { faRust } from '@fortawesome/free-brands-svg-icons/faRust'
import Dioxus from '@/assets/pics/logos/dioxus.svg'

defineOptions({ inheritAttrs: false })

const images: ProjectImage[] = [{ src: Persofin, alt: 'Persofin' }]

const description = [
  'Persofin es un sistema de finanzas personales con contabilidad por partida doble, pensado para quienes no son contadores. Cada transacción se valida antes de guardarse, y una vez registrada no se modifica.',
  'Es local-first: todo el motor funciona sin conexión sobre SQLite cifrado, y la red es solo un transporte opcional para sincronizar con PostgreSQL, con relojes lógicos híbridos y cifrado de extremo a extremo.',
  'Está organizado como un workspace de Rust con DDD: un núcleo de dominio compartido (contabilidad, presupuesto, metas, deudas y reportes), una capa de infraestructura y dos interfaces, terminal con Ratatui y móvil con Dioxus.',
]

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
    status="En Diseño"
    :images="images"
    :description="description"
    :stack="stack"
    :arch-case="persofinCase"
  />
</template>
