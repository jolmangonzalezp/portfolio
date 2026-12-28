<script setup lang="ts">
import { computed, type Component } from 'vue'

import type { View } from '@/types/views.type'
import { usePortfolioNav } from '@/composables/usePortfolioNav'
import StageComponent from '@/components/stage_component.vue'
import HomeView from '@/views/home_view.vue'
import AboutView from '@/views/about_view.vue'
import StackView from '@/views/stack_view.vue'
import ContactView from '@/views/contact_view.vue'
import ArchitectureView from '@/views/architecture_view.vue'
import ProjectsView from '@/views/project_view.vue'
import AtriosView from '@/views/atrios_view.vue'
import LoanManagerView from '@/views/loanmanager_view.vue'
import PersofinView from '@/views/persofin_view.vue'

const components: Record<View, Component> = {
  home: HomeView,
  about: AboutView,
  contact: ContactView,
  projects: ProjectsView,
  stack: StackView,
  architecture: ArchitectureView,
  atrios: AtriosView,
  loanmanager: LoanManagerView,
  persofin: PersofinView,
}

const { currentView } = usePortfolioNav()
const active = computed(() => components[currentView.value.id])
</script>

<template>
  <StageComponent>
    <component :is="active" :contents="currentView.contents" />
  </StageComponent>
</template>
