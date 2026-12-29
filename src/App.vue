<script setup lang="ts">
import { RouterView } from 'vue-router'

import { usePortfolioNav } from '@/composables/usePortfolioNav'
import StarfieldComponent from './components/starfield_component.vue'

import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faHome } from '@fortawesome/free-regular-svg-icons'

const { setView } = usePortfolioNav()
</script>

<template>
  <StarfieldComponent />
  <header>
    <div class="logo">
      <span class="logo-mark" role="img" aria-label="Jolman Gonzalez" />
    </div>
    <div class="btns">
      <button type="button" aria-label="Inicio" @click="setView('home')">
        <FontAwesomeIcon :icon="faHome" />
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
  width: 400px;
  height: var(--header-height);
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

header .btns {
  height: var(--header-height);
  height: 60px;
  display: flex;
  flex-direction: row;
  justify-content: flex-end;
  align-items: center;
}

header .btns button {
  width: var(--header-height);
  height: var(--header-height);
  display: flex;
  flex-direction: row;
  justify-content: flex-end;
  align-items: center;
  padding: 10px;
  cursor: pointer;
  background: none;
  border: none;
}

header .btns button svg {
  width: 100%;
  height: 90%;
  display: flex;
  flex-direction: row;
  justify-content: flex-end;
  align-items: center;
  color: var(--blue-4);
}

main {
  overflow: clip;
  height: calc(100vh - var(--header-height));
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  font-family: var(--ff-body);
}
</style>
