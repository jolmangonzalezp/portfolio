<script setup lang="ts">
import { RouterView } from 'vue-router'

import { useLocale, type Locale } from '@/composables/useLocale'
import { usePortfolioNav } from '@/composables/usePortfolioNav'
import StarfieldComponent from './components/starfield_component.vue'

const { setView } = usePortfolioNav()
const { locale, setLocale, t } = useLocale()

const languages: { id: Locale; name: string }[] = [
  { id: 'es', name: 'Español' },
  { id: 'en', name: 'English' },
]
</script>

<template>
  <StarfieldComponent />
  <header>
    <button
      type="button"
      class="logo"
      :aria-label="t('Jolman Gonzalez, ir al inicio', 'Jolman Gonzalez, go to home')"
      @click="setView('home')"
    >
      <span class="logo-mark" aria-hidden="true" />
    </button>
    <div class="languages" role="group" :aria-label="t('Idioma', 'Language')">
      <button
        v-for="l in languages"
        :key="l.id"
        type="button"
        :lang="l.id"
        :aria-label="`${l.id.toUpperCase()}, ${l.name}`"
        :aria-pressed="l.id === locale"
        @click="setLocale(l.id)"
      >
        {{ l.id.toUpperCase() }}
      </button>
    </div>
  </header>
  <main>
    <RouterView />
  </main>
</template>

<style scoped>
header {
  width: 100%;
  height: var(--header-height);
  margin: 0;
  padding: 0;
  border-bottom: 0.188rem solid var(--blue-4);
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-direction: row;
  font-family: var(--ff-body);
}

header .logo {
  height: var(--header-height);
  padding: 0;
  background: none;
  border: none;
  cursor: pointer;
  display: flex;
  flex-direction: row;
  justify-content: flex-start;
  align-items: center;
}

/* La imagen solo aporta la silueta; el color sale de la paleta */
header .logo .logo-mark {
  height: var(--header-height);
  aspect-ratio: 1123 / 794;
  background: var(--blue-4);
  mask: url('@/assets/pics/logo-light.webp') center / contain no-repeat;
}

header .languages {
  display: flex;
  margin-right: 1rem;
  border: 1px solid var(--blue-4);
  border-radius: 999px;
  overflow: hidden;
}

header .languages button {
  min-width: 44px;
  min-height: 40px;
  font: inherit;
  font-size: 0.9rem;
  color: var(--blue-4);
  background: none;
  border: none;
  cursor: pointer;
}

header .languages button[aria-pressed='true'] {
  font-weight: 700;
  color: var(--blue-1);
  background: var(--blue-4);
}

header button:focus-visible {
  outline: 2px solid var(--blue-4);
  outline-offset: -4px;
}

header .languages button[aria-pressed='true']:focus-visible {
  outline-color: currentColor;
}

main {
  overflow: clip;
  height: calc(100vh - var(--header-height));
  /* Alto visible real: en móviles 100vh incluye lo que tapa la barra del navegador */
  height: calc(100dvh - var(--header-height));
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  font-family: var(--ff-body);
}
</style>
