<script setup lang="ts">
import { vScrollFade } from '@/directives/scrollFade'
defineOptions({ inheritAttrs: false })
</script>

<template>
  <div v-scroll-fade class="view">
    <h1>Sobre mí</h1>
    <section class="lead">
      <p>Convierto ideas complejas en sistemas que funcionan y escalan.</p>
      <p>
        Soy desarrollador full stack con foco en backend y arquitectura. Diseño sistemas con Clean
        Architecture y DDD, los construyo con Java y Spring o Laravel, y los llevo hasta la interfaz
        con Vue y TypeScript.
      </p>
    </section>
    <section class="how-work">
      <h2>Cómo trabajo</h2>
      <ul>
        <li>Comparo alternativas y dejo las decisiones documentadas</li>
        <li>Avanzo por etapas en lugar de construir todo de una vez</li>
        <li>Diseño primero, código después</li>
      </ul>
    </section>
    <section class="current">
      <h2>Ahora mismo</h2>
      <ul>
        <li>Atrio PMS, un sistema de gestión de propiedades hoteleras multitenant</li>
        <li>Persofin, una app de finanzas personales</li>
        <li>Aprendiendo Rust</li>
      </ul>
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

ul li {
  list-style: inside;
}

.lead,
.how-work,
.current {
  width: 90%;
  max-width: 70ch;
  margin: 1rem auto 0;
}

.lead p + p {
  margin-top: 0.6rem;
}
</style>
