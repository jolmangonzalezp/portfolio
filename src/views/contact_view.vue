<script setup lang="ts">
import { vScrollFade } from '@/directives/scrollFade'
import { onBeforeUnmount, ref } from 'vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core'
import { faGithub, faLinkedinIn, faWhatsapp } from '@fortawesome/free-brands-svg-icons'
import { faCheck, faCopy, faEnvelope } from '@fortawesome/free-solid-svg-icons'

defineOptions({ inheritAttrs: false })

interface Channel {
  name: string
  detail: string
  href: string
  icon: IconDefinition
  external: boolean
  copy?: string
}

const available = true

const channels: Channel[] = [
  {
    name: 'Correo',
    detail: 'jolmangonzalez5@gmail.com',
    href: 'mailto:jolmangonzalez5@gmail.com',
    icon: faEnvelope,
    external: false,
    copy: 'jolmangonzalez5@gmail.com',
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

const copyStatus = ref<'idle' | 'copied' | 'failed'>('idle')
let copyTimer: ReturnType<typeof setTimeout> | undefined

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text)
    copyStatus.value = 'copied'
  } catch {
    copyStatus.value = 'failed'
  }
  clearTimeout(copyTimer)
  copyTimer = setTimeout(() => (copyStatus.value = 'idle'), 2500)
}

onBeforeUnmount(() => clearTimeout(copyTimer))
</script>

<template>
  <div v-scroll-fade class="view">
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
        <button
          v-if="c.copy"
          type="button"
          class="copy"
          aria-label="Copiar correo"
          title="Copiar correo"
          @click="copyText(c.copy)"
        >
          <FontAwesomeIcon :icon="copyStatus === 'copied' ? faCheck : faCopy" aria-hidden="true" />
        </button>
      </li>
    </ul>

    <p class="copy-status" role="status">
      <template v-if="copyStatus === 'copied'">Correo copiado</template>
      <template v-else-if="copyStatus === 'failed'">No se pudo copiar el correo</template>
    </p>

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
  padding: 0.5rem max(1.5rem, calc((100% - 34rem) / 2));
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

.channels li {
  position: relative;
}

.copy {
  position: absolute;
  top: 0.4rem;
  right: 0.4rem;
  width: 2.5rem;
  height: 2.5rem;
  border: none;
  border-radius: 50%;
  background: none;
  color: inherit;
  font-size: 1rem;
  cursor: pointer;
}

.copy:hover,
.copy:focus-visible {
  background: var(--blue-1);
  color: var(--blue-5);
}

.copy-status {
  min-height: 1.5em;
  font-size: 0.85rem;
  font-weight: 700;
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
</style>
