import raw from './data.json'
import type { RawData, RawView, View } from '@/types/views.type'

const data = raw as RawData

const byId = Object.fromEntries(data.pages.map((p) => [p.id, p])) as Record<View, RawView>

// Solo en desarrollo: detecta errores del JSON
if (import.meta.env.DEV) {
  for (const p of data.pages)
    if (p.parent && !byId[p.parent])
      console.error(`[data.json] "${p.id}" apunta a la vista inexistente "${p.parent}"`)
}

export const viewRepository = {
  getAll: (): RawView[] => data.pages,
  getById: (id: View): RawView => byId[id],
}
