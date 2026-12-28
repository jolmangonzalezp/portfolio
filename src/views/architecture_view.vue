<script setup lang="ts">
import { computed, ref } from 'vue'

defineOptions({ inheritAttrs: false })

type CaseId = 'atrios' | 'persofin'
type TabId = 'skills' | CaseId

interface Item {
  title: string
  text: string
}

interface ArchCase {
  id: CaseId
  label: string
  summary: string
  flowTitle: string
  flow: Item[]
  contextsTitle: string
  contexts: string[]
  decisions: Item[]
}

interface SkillGroup {
  title: string
  skills: Item[]
}

const skillGroups: SkillGroup[] = [
  {
    title: 'Modelado del dominio',
    skills: [
      {
        title: 'DDD y contextos delimitados',
        text: 'Cada concepto tiene un único dueño: 14 contextos en Atrios y 5 en Persofin.',
      },
      {
        title: 'Agregados e invariantes',
        text: 'Reglas que el propio agregado protege: máquinas de estado con transiciones guardadas y asientos contables inmutables.',
      },
      {
        title: 'Mapa de contextos',
        text: 'Relaciones tipadas entre contextos (cliente-proveedor, núcleo compartido, asociación) en lugar de flechas genéricas.',
      },
    ],
  },
  {
    title: 'Arquitectura',
    skills: [
      {
        title: 'Monolito modular y Clean Architecture',
        text: 'Dominio independiente del framework y módulos que se pueden extraer a servicios si la escala lo pide.',
      },
      {
        title: 'Puertos y adaptadores',
        text: 'Las reglas que cruzan contextos se consultan por un puerto, sin que un agregado acceda a los datos de otro.',
      },
      {
        title: 'Eventos y modelos de lectura',
        text: 'Eventos de dominio para reaccionar entre contextos y proyecciones de lectura separadas de la escritura.',
      },
    ],
  },
  {
    title: 'Datos y consistencia',
    skills: [
      {
        title: 'Multitenencia',
        text: 'Un schema de PostgreSQL por tenant, con el tenant resuelto fuera del dominio.',
      },
      {
        title: 'Trade-offs de consistencia',
        text: 'Eventual por defecto, y transacción atómica donde perder dinero en silencio no es aceptable.',
      },
      {
        title: 'Local-first y sincronización',
        text: 'Motor sin conexión sobre SQLite y sincronización con relojes lógicos híbridos (en diseño).',
      },
      {
        title: 'Precisión en dinero',
        text: 'Aritmética decimal o de punto fijo en todos los sistemas, nunca flotantes.',
      },
    ],
  },
  {
    title: 'Práctica de ingeniería',
    skills: [
      {
        title: 'Decisiones documentadas',
        text: 'Registro de decisiones de arquitectura: 46 ADR en Atrios, cada una con su razón.',
      },
      {
        title: 'Seguridad y trazabilidad',
        text: 'Roles y permisos, bloqueo por intentos fallidos, auditoría de solo escritura y cifrado de extremo a extremo (en diseño).',
      },
    ],
  },
]

const cases: ArchCase[] = [
  {
    id: 'atrios',
    label: 'Atrios PMS',
    summary:
      'Monolito modular con DDD y Clean Architecture, con un schema de PostgreSQL por hotel.',
    flowTitle: 'Recorrido de una petición',
    flow: [
      { title: 'Petición', text: 'Llega con código de propiedad, usuario y contraseña.' },
      {
        title: 'Filtro de tenant',
        text: 'Resuelve el hotel antes de que el dominio entre en juego.',
      },
      { title: 'Servicio de aplicación', text: 'Orquesta el caso de uso.' },
      { title: 'Dominio', text: 'Agregados que protegen sus propias reglas.' },
      { title: 'Schema del hotel', text: 'PostgreSQL, un schema por tenant.' },
    ],
    contextsTitle: '14 contextos delimitados',
    contexts: [
      'Property',
      'Identity & Access',
      'Rooms',
      'Reservations',
      'Billing',
      'Housekeeping',
      'Maintenance',
      'Employee',
      'Customer',
      'Guest',
      'Inventory',
      'POS',
      'Reporting',
      'Audit',
    ],
    decisions: [
      {
        title: 'Un schema por hotel',
        text: 'Una sola base PostgreSQL con un schema por tenant: aislamiento de datos sin operar una base por cliente. La resolución del tenant vive en infraestructura, no en el dominio.',
      },
      {
        title: 'Los contextos se referencian por id',
        text: 'Entre contextos no hay claves foráneas ni agregados compartidos, solo ids. Cada concepto de negocio tiene un único dueño.',
      },
      {
        title: 'Consistencia eventual, con una excepción',
        text: 'Las reacciones entre contextos viajan por eventos ya confirmados. Solo el cargo a la habitación desde el punto de venta corre en una transacción atómica, porque perder dinero en silencio pesa más que el desacoplamiento.',
      },
      {
        title: 'Auditoría centralizada',
        text: 'Un único oyente escucha todos los eventos de dominio y los guarda en un registro de solo escritura. Un evento nuevo en cualquier contexto queda auditado sin código extra.',
      },
    ],
  },
  {
    id: 'persofin',
    label: 'Persofin',
    summary:
      'Diseñado como un workspace de Rust con DDD: un núcleo compartido y dos interfaces, terminal y móvil.',
    flowTitle: 'Recorrido de una transacción',
    flow: [
      { title: 'Interfaz', text: 'Ratatui o Dioxus envían la acción del usuario.' },
      { title: 'Caso de uso', text: 'El núcleo arma el asiento contable.' },
      {
        title: 'Validación',
        text: 'Mínimo dos líneas, débitos iguales a créditos y cuentas válidas.',
      },
      { title: 'Guardado atómico', text: 'En SQLite se guarda el asiento completo, o nada.' },
      { title: 'Sincronización', text: 'El cambio se encola para enviarse a PostgreSQL.' },
    ],
    contextsTitle: '5 contextos delimitados',
    contexts: ['Accounting', 'Budget', 'Goals', 'Debts', 'Reports'],
    decisions: [
      {
        title: 'Un asiento inválido nunca se guarda',
        text: 'No existe borrador ni estado pendiente: si no cuadra, se rechaza. Una vez guardado, el asiento es inmutable.',
      },
      {
        title: 'Local-first',
        text: 'El motor funciona al 100 % sin conexión sobre SQLite. La red es solo un transporte opcional para sincronizar.',
      },
      {
        title: 'Un solo núcleo, dos interfaces',
        text: 'La lógica de dominio vive en crates compartidos entre la terminal y el móvil, así que ninguna regla se escribe dos veces.',
      },
      {
        title: 'Dinero sin decimales flotantes',
        text: 'Los montos usan aritmética de punto fijo, y en la base se guardan como enteros en microunidades, para evitar errores de redondeo.',
      },
    ],
  },
]

const tabs: { id: TabId; label: string }[] = [
  { id: 'skills', label: 'Habilidades' },
  ...cases.map((c) => ({ id: c.id, label: c.label })),
]

const activeId = ref<TabId>('skills')
const active = computed(() => cases.find((c) => c.id === activeId.value))
</script>

<template>
  <div class="view">
    <h1>Arquitectura</h1>

    <div class="tabs" role="group" aria-label="Sección">
      <button
        v-for="t in tabs"
        :key="t.id"
        type="button"
        class="tab"
        :class="{ active: t.id === activeId }"
        :aria-pressed="t.id === activeId"
        @click="activeId = t.id"
      >
        {{ t.label }}
      </button>
    </div>

    <div class="content">
      <template v-if="active">
        <p class="summary">{{ active.summary }}</p>

        <section class="block">
          <h2>{{ active.flowTitle }}</h2>
          <ol class="flow">
            <li v-for="(s, i) in active.flow" :key="s.title">
              <span class="step-n">{{ i + 1 }}</span>
              <div>
                <strong>{{ s.title }}</strong>
                <span>{{ s.text }}</span>
              </div>
            </li>
          </ol>
        </section>

        <section class="block">
          <h2>{{ active.contextsTitle }}</h2>
          <ul class="chips">
            <li v-for="ctx in active.contexts" :key="ctx">{{ ctx }}</li>
          </ul>
        </section>

        <section class="block">
          <h2>Decisiones clave</h2>
          <ul class="decisions">
            <li v-for="d in active.decisions" :key="d.title">
              <h3>{{ d.title }}</h3>
              <p>{{ d.text }}</p>
            </li>
          </ul>
        </section>
      </template>

      <template v-else>
        <p class="summary">Las decisiones de diseño que sé tomar, y en qué proyecto las apliqué.</p>

        <section v-for="g in skillGroups" :key="g.title" class="block">
          <h2>{{ g.title }}</h2>
          <ul class="skills">
            <li v-for="s in g.skills" :key="s.title">
              <strong>{{ s.title }}</strong>
              <span>{{ s.text }}</span>
            </li>
          </ul>
        </section>
      </template>
    </div>
  </div>
</template>

<style scoped>
.view {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: min(38rem, 70%);
  margin: 0 auto;
  min-height: 0;
  padding: 0.5rem 0;
}

h1 {
  flex-shrink: 0;
  text-align: center;
}

.tabs {
  flex-shrink: 0;
  display: flex;
  gap: 0.5rem;
  margin-bottom: 0.8rem;
}

.tab {
  padding: 0.2rem 0.9rem;
  border: 1px solid currentColor;
  border-radius: 999px;
  background: none;
  color: inherit;
  font: inherit;
  font-size: 0.8rem;
  cursor: pointer;
}

.tab.active {
  background: color-mix(in srgb, currentColor 18%, transparent);
  font-weight: 700;
}

.content {
  width: 100%;
  min-height: 0;
  padding: 0.5rem;
  overflow: auto;
  scrollbar-width: none;
  -ms-overflow-style: none;
}

.content::-webkit-scrollbar {
  display: none;
}

.summary {
  margin: 0;
  line-height: 1.5;
  text-align: center;
}

.block {
  margin-top: 1.2rem;
}

h2 {
  margin: 0 0 0.5rem;
  font-size: 1.05rem;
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

.decisions h3 {
  margin: 0 0 0.3rem;
  font-size: 0.95rem;
}

.decisions p {
  margin: 0;
  font-size: 0.85rem;
  line-height: 1.5;
}

.skills {
  display: grid;
  gap: 0.6rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.skills li {
  display: grid;
  gap: 0.1rem;
}

.skills strong {
  font-size: 0.9rem;
}

.skills span {
  font-size: 0.8rem;
  line-height: 1.4;
}
</style>
