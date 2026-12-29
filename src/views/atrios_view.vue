<script setup lang="ts">
import { computed } from 'vue'
import ProjectDetail from '@/components/project_detail_component.vue'
import { useLocale } from '@/composables/useLocale'
import { atrioCase } from '@/data/architectureCases'
import type { ProjectImage, StackItem } from '@/types/project.type'
import AtriosPms from '@/assets/pics/logos/atrio-pms.webp'
import { Java, Postgresql, Spring, Vue } from '@thesvg/vue'

defineOptions({ inheritAttrs: false })

const { locale, t } = useLocale()

const images: ProjectImage[] = [{ src: AtriosPms, alt: 'Atrio PMS' }]

const description = computed<string[]>(() => [
  t(
    'Atrio PMS es un sistema de gestión hotelera para operar un hotel completo: reservas, habitaciones, facturación, housekeeping, mantenimiento, inventario y punto de venta.',
    'Atrio PMS is a hotel management system for running an entire hotel: reservations, rooms, billing, housekeeping, maintenance, inventory and point of sale.',
  ),
  t(
    'Es multitenant: cada hotel tiene su propio schema dentro de una sola base PostgreSQL. El tenant se resuelve fuera del dominio, en la capa de infraestructura, así que el modelo de negocio no sabe nada de schemas ni de conexiones.',
    'It is multi-tenant: each hotel has its own schema inside a single PostgreSQL database. The tenant is resolved outside the domain, in the infrastructure layer, so the business model knows nothing about schemas or connections.',
  ),
  t(
    'Está diseñado como un monolito modular con DDD y Clean Architecture: 14 contextos delimitados, cada concepto con un único dueño, comunicados por eventos de dominio y por puertos y adaptadores. Los módulos están pensados para poder extraerse a servicios si la escala lo justifica.',
    'It is designed as a modular monolith with DDD and Clean Architecture: 14 bounded contexts, each concept with a single owner, communicating through domain events and through ports and adapters. The modules are designed so they can be extracted into services if scale justifies it.',
  ),
])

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
    :status="t('En desarrollo', 'In development')"
    :images="images"
    :description="description"
    :stack="stack"
    :arch-case="atrioCase[locale]"
  />
</template>
