<script setup lang="ts">
import ProjectDetail from '@/components/project_detail_component.vue'
import { atrioCase } from '@/data/architectureCases'
import type { ProjectImage, StackItem } from '@/types/project.type'
import AtriosPms from '@/assets/pics/logos/atrio-pms.webp'
import { Java, Postgresql, Spring, Vue } from '@thesvg/vue'

defineOptions({ inheritAttrs: false })

const images: ProjectImage[] = [{ src: AtriosPms, alt: 'Atrio PMS' }]

const description = [
  'Atrio PMS es un sistema de gestión hotelera para operar un hotel completo: reservas, habitaciones, facturación, housekeeping, mantenimiento, inventario y punto de venta.',
  'Es multitenant: cada hotel tiene su propio schema dentro de una sola base PostgreSQL. El tenant se resuelve fuera del dominio, en la capa de infraestructura, así que el modelo de negocio no sabe nada de schemas ni de conexiones.',
  'Está diseñado como un monolito modular con DDD y Clean Architecture: 14 contextos delimitados, cada concepto con un único dueño, comunicados por eventos de dominio y por puertos y adaptadores. Los módulos están pensados para poder extraerse a servicios si la escala lo justifica.',
]

const stack: StackItem[] = [
  { name: 'java', icon: Java },
  { name: 'spring', icon: Spring },
  { name: 'postgres', icon: Postgresql },
  { name: 'vue', icon: Vue },
]
</script>

<template>
  <ProjectDetail
    name="Atrio PMS"
    status="En desarrollo"
    :images="images"
    :description="description"
    :stack="stack"
    :arch-case="atrioCase"
  />
</template>
