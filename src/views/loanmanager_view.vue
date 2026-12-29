<script setup lang="ts">
import { computed } from 'vue'
import ProjectDetail from '@/components/project_detail_component.vue'
import { useLocale } from '@/composables/useLocale'
import { loanManagerCase } from '@/data/architectureCases'
import type { ProjectImage, StackItem } from '@/types/project.type'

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

const { locale, t } = useLocale()

const images = computed<ProjectImage[]>(() => [
  { src: LoanManagerDashboard, alt: t('Resumen de activos', 'Asset summary') },
  { src: LoanManagerCustomers, alt: t('Clientes', 'Customers') },
  { src: LoanManagerLoans, alt: t('Cartera de préstamos', 'Loan portfolio') },
  { src: LoanManagerPayments, alt: t('Pagos', 'Payments') },
  { src: LoanManagerReports, alt: t('Reporte general', 'General report') },
  { src: LoanManagerReportLoans, alt: t('Reporte de cartera', 'Portfolio report') },
  { src: LoanManagerReportROI, alt: t('Reporte de rentabilidad', 'Profitability report') },
  { src: LoanManagerReportFlowCash, alt: t('Reporte de flujo de caja', 'Cash flow report') },
  { src: LoanManagerReportHistoricalPayment, alt: t('Historial de pagos', 'Payment history') },
  { src: LoanManagerUsers, alt: t('Usuarios', 'Users') },
])

const description = computed<string[]>(() => [
  t(
    'LoanManager automatiza el ciclo de vida de una cartera de préstamos: al originar calcula el primer interés y la fecha del próximo pago, vigila los vencimientos para identificar las cuentas en mora y cierra un préstamo solo cuando el saldo es exactamente cero.',
    'LoanManager automates the life cycle of a loan portfolio: at origination it calculates the first interest charge and the next payment date, it watches due dates to identify accounts in default, and it closes a loan only when the balance is exactly zero.',
  ),
  t(
    'Cada pago se distribuye con una regla fija: primero cubre el interés y solo lo que sobra reduce el capital. Al bajar el capital, el interés del siguiente periodo se recalcula sobre el nuevo saldo.',
    'Every payment is allocated by a fixed rule: it covers interest first, and only the remainder reduces the principal. As the principal goes down, the interest for the next period is recalculated on the new balance.',
  ),
  t(
    'Los montos se manejan y se guardan como enteros, sin decimales. El sistema está dividido en contextos delimitados (clientes, préstamos, pagos, rutas, reportes y usuarios) y agrupa a los clientes en rutas geográficas de cobro.',
    'Amounts are handled and stored as integers, with no decimals. The system is divided into bounded contexts (customers, loans, payments, routes, reports and users) and groups customers into geographic collection routes.',
  ),
])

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
    zoomable
    :images="images"
    :description="description"
    :stack="stack"
    :arch-case="loanManagerCase[locale]"
  />
</template>
