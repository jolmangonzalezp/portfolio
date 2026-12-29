<script setup lang="ts">
import { vScrollFade } from '@/directives/scrollFade'
import { useLocale } from '@/composables/useLocale'
import { usePortfolioNav } from '@/composables/usePortfolioNav'
import type { Content } from '@/types/views.type'

import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import {
  faWhatsapp,
  faGithub,
  faTelegramPlane,
  faLinkedin,
} from '@fortawesome/free-brands-svg-icons'

defineProps<{ contents: Content[] }>()

const { setView } = usePortfolioNav()
const { t } = useLocale()
</script>

<template>
  <div v-scroll-fade class="view">
    <section class="hero">
      <div class="title">
        <h1>Jolman González</h1>
        <p class="role">Full Stack Developer</p>
      </div>
      <img src="@/assets/pics/me.webp" alt="Jolman Gonzalez" width="400" height="400" />
    </section>
    <section class="summary">
      <p>
        {{
          t(
            'Convierto ideas complejas en sistemas que funcionan y escalan. Soy desarrollador full stack con foco en backend y arquitectura: diseño sistemas con Clean Architecture y DDD, los construyo con Java y Spring o Laravel, y los llevo hasta la interfaz con Vue y TypeScript.',
            'I turn complex ideas into systems that work and scale. I am a full stack developer focused on backend and architecture: I design systems with Clean Architecture and DDD, build them with Java and Spring or Laravel, and take them all the way to the interface with Vue and TypeScript.',
          )
        }}
      </p>
    </section>
    <section class="links">
      <div class="actions">
        <button type="button" class="action primary" @click="setView('projects')">
          {{ t('Ver proyectos', 'View projects') }}
        </button>
        <button type="button" class="action" @click="setView('contact')">
          {{ t('Contacto', 'Contact') }}
        </button>
      </div>
      <a
        href="https://wa.me/573053305366"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
      >
        <FontAwesomeIcon :icon="faWhatsapp" />
      </a>
      <a
        href="https://github.com/jolmangonzalezp"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub"
      >
        <FontAwesomeIcon :icon="faGithub" />
      </a>
      <a
        href="https://t.me/jolmangonzalez"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Telegram"
      >
        <FontAwesomeIcon :icon="faTelegramPlane" />
      </a>
      <a
        href="https://www.linkedin.com/in/jolman-gonzalez/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn"
      >
        <FontAwesomeIcon :icon="faLinkedin" />
      </a>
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

.hero {
  width: 90%;
  height: auto;
  margin: 0 auto;
  padding: 1.5rem;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
}

.hero .title {
  min-width: 0;
}

.hero .title h1 {
  font-family: var(--ff-brand);
  font-size: 50px;
}

.hero .title .role {
  font-size: 25px;
  font-weight: bold;
  text-align: inherit;
  color: var(--blue-1);
}

.hero img {
  width: clamp(7rem, 22vmin, 11rem);
  height: auto;
  border-radius: 50%;
  box-shadow: 0 0 1rem 1rem var(--blue-3);
  flex-shrink: 0;
}

.summary {
  width: 95%;
  height: auto;
  margin: 1.5rem auto 0;
  padding: 1rem;
  display: flex;
  justify-content: center;
  align-items: center;
}

.summary p {
  font-size: 1.2rem;
}

.links {
  width: 95%;
  margin: 1rem auto 0;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
}

.actions {
  display: flex;
  gap: 0.8rem;
  margin: 0.5rem 1.5rem 0.5rem 0;
}

.action {
  padding: 0.6rem 1.4rem;
  border: 2px solid var(--blue-1);
  border-radius: 999px;
  background: none;
  color: var(--blue-1);
  font: inherit;
  font-weight: 700;
  white-space: nowrap;
  cursor: pointer;
  transition:
    background 0.2s ease,
    color 0.2s ease;
}

.action.primary,
.action:hover {
  background: var(--blue-1);
  color: var(--blue-5);
}

.action.primary:hover {
  background: var(--blue-2);
}

.action:focus-visible {
  outline: 3px solid var(--blue-2);
  outline-offset: 3px;
}

.links a {
  width: 4rem;
  height: 4rem;
  display: flex;
  justify-content: center;
  align-items: center;
}

.links a:hover {
  background: var(--blue-1);
  border-radius: 50%;
}

.links a svg {
  width: 3rem;
  height: 3rem;
  font-size: 2.5rem;
  color: var(--blue-1);
}

.links a:hover svg {
  color: var(--blue-4);
  border-radius: 50%;
}

@media (max-width: 480px) {
  /* Los botones van antes del resumen para que se vean sin desplazarse */
  .view {
    display: flex;
    flex-direction: column;
  }

  .view > * {
    flex-shrink: 0;
  }

  .summary {
    order: 1;
  }

  .hero {
    flex-direction: column-reverse;
    gap: 1.5rem;
    text-align: center;
  }

  .hero .title h1 {
    font-size: 2.2rem;
  }

  .hero .title .role {
    font-size: 1.2rem;
  }

  .actions {
    margin-right: 0;
  }

  .summary {
    margin-top: 0;
  }

  .summary p {
    font-size: 1rem;
  }
}
</style>
