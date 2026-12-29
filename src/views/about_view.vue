<script setup lang="ts">
import { useLocale } from '@/composables/useLocale'
import { vScrollFade } from '@/directives/scrollFade'
defineOptions({ inheritAttrs: false })

const { t } = useLocale()
</script>

<template>
  <div v-scroll-fade class="view">
    <h1>{{ t('Sobre mí', 'About me') }}</h1>
    <section class="lead">
      <p>
        {{
          t(
            'Convierto ideas complejas en sistemas que funcionan y escalan.',
            'I turn complex ideas into systems that work and scale.',
          )
        }}
      </p>
      <p>
        {{
          t(
            'Soy desarrollador full stack con foco en backend y arquitectura. Diseño sistemas con Clean Architecture y DDD, los construyo con Java y Spring o Laravel, y los llevo hasta la interfaz con Vue y TypeScript.',
            'I am a full stack developer focused on backend and architecture. I design systems with Clean Architecture and DDD, build them with Java and Spring or Laravel, and take them all the way to the interface with Vue and TypeScript.',
          )
        }}
      </p>
    </section>
    <section class="how-work">
      <h2>{{ t('Cómo trabajo', 'How I work') }}</h2>
      <ul>
        <li>
          {{
            t(
              'Comparo alternativas y dejo las decisiones documentadas',
              'I compare alternatives and document the decisions',
            )
          }}
        </li>
        <li>
          {{
            t(
              'Avanzo por etapas en lugar de construir todo de una vez',
              'I work in stages instead of building everything at once',
            )
          }}
        </li>
        <li>{{ t('Diseño primero, código después', 'Design first, code second') }}</li>
      </ul>
    </section>
    <section class="current">
      <h2>{{ t('Ahora mismo', 'Right now') }}</h2>
      <ul>
        <li>
          {{
            t(
              'Atrio PMS, un sistema de gestión de propiedades hoteleras multitenant',
              'Atrio PMS, a multi-tenant hotel property management system',
            )
          }}
        </li>
        <li>
          {{ t('Persofin, una app de finanzas personales', 'Persofin, a personal finance app') }}
        </li>
        <li>{{ t('Aprendiendo Rust', 'Learning Rust') }}</li>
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
