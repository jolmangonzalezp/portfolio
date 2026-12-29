import type { ArchCase } from '@/types/architecture.type'

export const atrioCase: ArchCase = {
  summary: 'Monolito modular con DDD y Clean Architecture, con un schema de PostgreSQL por hotel.',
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
}

export const persofinCase: ArchCase = {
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
}
