<script setup lang="ts">
import ProjectDetail from '@/components/project_detail_component.vue'
import type { ProjectImage, ProjectLink, StackItem } from '@/types/project.type'

import LoanManagerDashboard from '@/assets/pics/loanmanager/01.webp'
import LoanManagerCustomers from '@/assets/pics/loanmanager/02.webp'
import LoanManagerLoans from '@/assets/pics/loanmanager/03.webp'
import LoanManagerPayments from '@/assets/pics/loanmanager/04.webp'
import LoanManagerReports from '@/assets/pics/loanmanager/05.webp'
import LoanManagerReportLoans from '@/assets/pics/loanmanager/06.webp'
import LoanManagerReportROI from '@/assets/pics/loanmanager/07.webp'
import LoanManagerReportFlowCash from '@/assets/pics/loanmanager/08.webp'
import LoanManagerReportHistoricalPayment from '@/assets/pics/loanmanager/09.webp'
import LoanManagerUsers from '@/assets/pics/loanmanager/10.webp'
import { Laravel, Mariadb, Php, Vue } from '@thesvg/vue'

defineOptions({ inheritAttrs: false })

const images: ProjectImage[] = [
  { src: LoanManagerDashboard, alt: 'Resumen de activos' },
  { src: LoanManagerCustomers, alt: 'Clientes' },
  { src: LoanManagerLoans, alt: 'Cartera de préstamos' },
  { src: LoanManagerPayments, alt: 'Pagos' },
  { src: LoanManagerReports, alt: 'Reporte general' },
  { src: LoanManagerReportLoans, alt: 'Reporte de cartera' },
  { src: LoanManagerReportROI, alt: 'Reporte de rentabilidad' },
  { src: LoanManagerReportFlowCash, alt: 'Reporte de flujo de caja' },
  { src: LoanManagerReportHistoricalPayment, alt: 'Historial de pagos' },
  { src: LoanManagerUsers, alt: 'Usuarios' },
]

const description = [
  'LoanManager automatiza el ciclo de vida de una cartera de préstamos: al originar calcula el interés futuro y programa la devolución del capital, vigila los vencimientos para identificar las cuentas en mora y cierra un préstamo solo cuando el saldo es exactamente cero.',
  'Cada pago se distribuye con una regla fija: primero cubre el interés acumulado y solo lo que sobra reduce el capital. Al bajar el capital, el interés del siguiente periodo se recalcula sobre el nuevo saldo.',
  'Los montos se manejan con estructuras de datos pensadas para dinero, sin errores de redondeo. El sistema está dividido en contextos delimitados (clientes, préstamos, pagos y seguridad), con permisos por usuario y soporte para varias rutas geográficas.',
]

const links: ProjectLink[] = [
  { label: 'Ver código', href: 'https://github.com/jolmangonzalezp/LoanManager' },
]

const stack: StackItem[] = [
  { name: 'php', icon: Php },
  { name: 'laravel', icon: Laravel },
  { name: 'mariadb', icon: Mariadb },
  { name: 'vue', icon: Vue },
]
</script>

<template>
  <ProjectDetail
    name="LoanManager"
    :links="links"
    zoomable
    :images="images"
    :description="description"
    :stack="stack"
  />
</template>
