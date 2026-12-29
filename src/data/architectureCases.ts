import type { Localized } from '@/composables/useLocale'
import type { ArchCase } from '@/types/architecture.type'

const atrioContexts = [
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
]

export const atrioCase: Localized<ArchCase> = {
  es: {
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
    contexts: atrioContexts,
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
  en: {
    summary:
      'A modular monolith with DDD and Clean Architecture, with one PostgreSQL schema per hotel.',
    flowTitle: 'Path of a request',
    flow: [
      { title: 'Request', text: 'Arrives with a property code, username and password.' },
      { title: 'Tenant filter', text: 'Resolves the hotel before the domain comes into play.' },
      { title: 'Application service', text: 'Orchestrates the use case.' },
      { title: 'Domain', text: 'Aggregates that protect their own rules.' },
      { title: 'Hotel schema', text: 'PostgreSQL, one schema per tenant.' },
    ],
    contextsTitle: '14 bounded contexts',
    contexts: atrioContexts,
    decisions: [
      {
        title: 'One schema per hotel',
        text: 'A single PostgreSQL database with one schema per tenant: data isolation without operating a database per customer. Tenant resolution lives in infrastructure, not in the domain.',
      },
      {
        title: 'Contexts reference each other by id',
        text: 'There are no foreign keys or shared aggregates between contexts, only ids. Every business concept has a single owner.',
      },
      {
        title: 'Eventual consistency, with one exception',
        text: 'Reactions between contexts travel through already committed events. Only the room charge from the point of sale runs in an atomic transaction, because silently losing money matters more than decoupling.',
      },
      {
        title: 'Centralized auditing',
        text: 'A single listener receives every domain event and stores it in an append-only log. A new event in any context is audited without extra code.',
      },
    ],
  },
}

const persofinContexts = ['Accounting', 'Budget', 'Goals', 'Debts', 'Reports']

export const persofinCase: Localized<ArchCase> = {
  es: {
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
    contexts: persofinContexts,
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
  en: {
    summary:
      'Designed as a Rust workspace with DDD: a shared core and two interfaces, terminal and mobile.',
    flowTitle: 'Path of a transaction',
    flow: [
      { title: 'Interface', text: 'Ratatui or Dioxus sends the user action.' },
      { title: 'Use case', text: 'The core builds the journal entry.' },
      {
        title: 'Validation',
        text: 'At least two lines, debits equal to credits, and valid accounts.',
      },
      { title: 'Atomic save', text: 'SQLite stores the complete entry, or nothing.' },
      { title: 'Sync', text: 'The change is queued to be sent to PostgreSQL.' },
    ],
    contextsTitle: '5 bounded contexts',
    contexts: persofinContexts,
    decisions: [
      {
        title: 'An invalid entry is never saved',
        text: 'There is no draft or pending state: if it does not balance, it is rejected. Once saved, the entry is immutable.',
      },
      {
        title: 'Local-first',
        text: 'The engine works 100% offline on SQLite. The network is only an optional transport for syncing.',
      },
      {
        title: 'One core, two interfaces',
        text: 'The domain logic lives in crates shared by the terminal and mobile apps, so no rule is written twice.',
      },
      {
        title: 'Money without floating point',
        text: 'Amounts use fixed-point arithmetic and are stored in the database as integers in micro-units, to avoid rounding errors.',
      },
    ],
  },
}

const loanManagerContexts = [
  'Customer',
  'Loan',
  'Payment',
  'Route',
  'Report',
  'User',
  'Shared Kernel',
]

export const loanManagerCase: Localized<ArchCase> = {
  es: {
    summary:
      'Monolito modular en Laravel con DDD y arquitectura hexagonal: cada contexto separa dominio, aplicación, infraestructura y presentación.',
    flowTitle: 'Recorrido de un pago',
    flow: [
      { title: 'Controlador', text: 'Valida los datos y los convierte en un comando.' },
      { title: 'Caso de uso', text: 'Crea el pago y pide aplicarlo al préstamo.' },
      {
        title: 'Puerto hacia préstamos',
        text: 'Pagos solo conoce una interfaz; un adaptador la conecta con el contexto de préstamos.',
      },
      {
        title: 'Agregado Préstamo',
        text: 'Reparte el monto entre interés y capital, y decide si el préstamo queda pagado.',
      },
      { title: 'Persistencia', text: 'Un mapper traduce el agregado a Eloquent y MariaDB.' },
    ],
    contextsTitle: '6 contextos delimitados y un núcleo compartido',
    contexts: loanManagerContexts,
    decisions: [
      {
        title: 'El reparto del pago vive en el agregado',
        text: 'La regla de cubrir primero el interés y después el capital está en el préstamo, no en el controlador ni en la base de datos.',
      },
      {
        title: 'Préstamo inmutable',
        text: 'Cada operación devuelve un préstamo nuevo en lugar de modificar el actual, así que no quedan estados a medio cambiar en memoria.',
      },
      {
        title: 'Dinero en enteros',
        text: 'Los montos son un objeto de valor que solo admite enteros, y así se guardan en la base.',
      },
      {
        title: 'Mora automática',
        text: 'Una tarea diaria marca los préstamos vencidos y suma el interés pendiente a la deuda.',
      },
    ],
  },
  en: {
    summary:
      'A modular monolith in Laravel with DDD and hexagonal architecture: each context separates domain, application, infrastructure and presentation.',
    flowTitle: 'Path of a payment',
    flow: [
      { title: 'Controller', text: 'Validates the data and turns it into a command.' },
      { title: 'Use case', text: 'Creates the payment and asks for it to be applied to the loan.' },
      {
        title: 'Port to loans',
        text: 'Payments only knows an interface; an adapter connects it to the loans context.',
      },
      {
        title: 'Loan aggregate',
        text: 'Splits the amount between interest and principal, and decides whether the loan is paid off.',
      },
      { title: 'Persistence', text: 'A mapper translates the aggregate to Eloquent and MariaDB.' },
    ],
    contextsTitle: '6 bounded contexts and a shared kernel',
    contexts: loanManagerContexts,
    decisions: [
      {
        title: 'Payment allocation lives in the aggregate',
        text: 'The rule of covering interest first and principal second is in the loan, not in the controller or the database.',
      },
      {
        title: 'Immutable loan',
        text: 'Every operation returns a new loan instead of modifying the current one, so there are no half-changed states in memory.',
      },
      {
        title: 'Money as integers',
        text: 'Amounts are a value object that only accepts integers, and that is how they are stored in the database.',
      },
      {
        title: 'Automatic default',
        text: 'A daily task marks overdue loans and adds the pending interest to the debt.',
      },
    ],
  },
}
