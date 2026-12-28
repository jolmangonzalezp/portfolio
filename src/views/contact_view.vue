<script setup lang="ts">
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core'
import { faGithub, faLinkedinIn, faWhatsapp } from '@fortawesome/free-brands-svg-icons'
import { faEnvelope } from '@fortawesome/free-solid-svg-icons'

defineOptions({ inheritAttrs: false })

interface Channel {
  name: string
  detail: string
  href: string
  icon: IconDefinition
  external: boolean
}

const available = true

const channels: Channel[] = [
  {
    name: 'Correo',
    detail: 'jolmangonzalez5@gmail.com',
    href: 'mailto:jolmangonzalez5@gmail.com',
    icon: faEnvelope,
    external: false,
  },
  {
    name: 'GitHub',
    detail: 'jolmangonzalezp',
    href: 'https://github.com/jolmangonzalezp',
    icon: faGithub,
    external: true,
  },
  {
    name: 'LinkedIn',
    detail: 'jolman-gonzalez',
    href: 'https://www.linkedin.com/in/jolman-gonzalez',
    icon: faLinkedinIn,
    external: true,
  },
  {
    name: 'WhatsApp',
    detail: 'Escríbeme por chat',
    href: 'https://wa.me/573053305366',
    icon: faWhatsapp,
    external: true,
  },
]
</script>

<template>
  <div class="view">
    <h1>Contacto</h1>
    <p class="lead">¿Tienes un proyecto o una oportunidad? Escríbeme.</p>

    <ul class="channels">
      <li v-for="c in channels" :key="c.name">
        <a
          class="channel"
          :href="c.href"
          :target="c.external ? '_blank' : undefined"
          :rel="c.external ? 'noopener noreferrer' : undefined"
        >
          <FontAwesomeIcon :icon="c.icon" aria-hidden="true" />
          <span class="name">{{ c.name }}</span>
          <span class="detail">{{ c.detail }}</span>
        </a>
      </li>
    </ul>

    <p v-if="available" class="availability">
      <span class="dot" aria-hidden="true" />
      Disponible para empleo y proyectos freelance
    </p>
  </div>
</template>

<style scoped>
.view {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.8rem;
  width: 100%;
  min-height: 0;
  padding: 0.5rem 15%;
  text-align: center;
  overflow-x: hidden;
  overflow-y: auto;
  scrollbar-width: none;
  -ms-overflow-style: none;
}

.view::-webkit-scrollbar {
  display: none;
}

.view > * {
  flex-shrink: 0;
}

.lead {
  margin: 0;
  text-align: center;
  line-height: 1.5;
}

.availability {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  margin: 0;
  padding: 0.15rem 0.8rem;
  border: 1px solid currentColor;
  border-radius: 999px;
  font-size: 0.75rem;
}

.dot {
  width: 0.5rem;
  height: 0.5rem;
  border-radius: 50%;
  background: #2ecc71;
}

.channels {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
  width: 100%;
  margin: 0.6rem 0 0;
  padding: 0;
  list-style: none;
}

.channel {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.2rem;
  padding: 0.8rem 1rem;
  border-radius: 1.2rem;
  box-shadow: 0 0 1.2rem 0.3rem var(--blue-3);
  color: inherit;
  text-decoration: none;
  transition: transform 0.2s ease;
}

.channel svg {
  font-size: 1.5rem;
}

.channel .name {
  font-weight: 700;
}

.channel .detail {
  font-size: 0.75rem;
  overflow-wrap: anywhere;
}

.channel:hover,
.channel:focus-visible {
  transform: translateY(-2px);
}

@media (prefers-reduced-motion: reduce) {
  .channel {
    transition: none;
  }
}

@media (max-width: 480px) {
  .view {
    padding: 0.5rem 1.5rem;
  }
}
</style>
