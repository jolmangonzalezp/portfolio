<script setup lang="ts">
import { useLocale } from '@/composables/useLocale'
import type { ArchCase } from '@/types/architecture.type'

defineProps<{ archCase: ArchCase }>()

const { t } = useLocale()
</script>

<template>
  <section>
    <h2>{{ t('Arquitectura', 'Architecture') }}</h2>
    <p>{{ archCase.summary }}</p>

    <h3>{{ archCase.flowTitle }}</h3>
    <ol class="flow">
      <li v-for="(s, i) in archCase.flow" :key="s.title">
        <span class="step-n">{{ i + 1 }}</span>
        <div>
          <strong>{{ s.title }}</strong>
          <span>{{ s.text }}</span>
        </div>
      </li>
    </ol>

    <h3>{{ archCase.contextsTitle }}</h3>
    <ul class="chips">
      <li v-for="ctx in archCase.contexts" :key="ctx">{{ ctx }}</li>
    </ul>

    <h3>{{ t('Decisiones clave', 'Key decisions') }}</h3>
    <ul class="decisions">
      <li v-for="d in archCase.decisions" :key="d.title">
        <h4>{{ d.title }}</h4>
        <p>{{ d.text }}</p>
      </li>
    </ul>
  </section>
</template>

<style scoped>
h2 {
  margin: 0 0 0.4rem;
  font-size: 1.05rem;
}

h3 {
  margin: 1.2rem 0 0.5rem;
  font-size: 0.95rem;
}

.flow {
  display: grid;
  gap: 0.6rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.flow li {
  display: grid;
  grid-template-columns: 1.6rem 1fr;
  gap: 0.7rem;
  align-items: start;
}

.step-n {
  display: grid;
  place-items: center;
  width: 1.6rem;
  height: 1.6rem;
  border: 1px solid currentColor;
  border-radius: 50%;
  font-size: 0.75rem;
}

.flow strong {
  display: block;
}

.flow span:not(.step-n) {
  font-size: 0.85rem;
  line-height: 1.4;
}

.chips {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.chips li {
  padding: 0.1rem 0.6rem;
  border-radius: 999px;
  font-size: 0.75rem;
  background: color-mix(in srgb, currentColor 14%, transparent);
}

.decisions {
  display: grid;
  gap: 0.7rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.decisions li {
  padding: 0.7rem 0.9rem;
  border-radius: 1rem;
  background: color-mix(in srgb, currentColor 8%, transparent);
}

.decisions p {
  margin: 0;
  font-size: 0.85rem;
  line-height: 1.5;
}

.decisions h4 {
  margin: 0 0 0.3rem;
  font-size: 0.95rem;
}
</style>
