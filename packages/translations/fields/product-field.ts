import { ProductField } from 'database/schema'

export const productFieldTranslation: Record<ProductField, string> = {
  displayId: 'Código',
  name: 'nombre',
  familyId: 'familia de producto',
  unitOfMeasure: 'unidad de medida',
  priority: 'prioridad',
  channels: 'canales de distribución',
  dailyLimit: 'límite diario',
  applyBasket: 'aplica canasta',
  appliesSnack: 'aplica colación',
  ageSegments: 'segmentos de edad',
  rationsPerThousand: 'raciones por mil',
  recoveryRate: 'tasa de recuperación',
  requiresSize: 'requiere talla',
  isUnit: 'es unidad',
  isShared: 'es compartido',
  consumptionAmount: 'cantidad de consumo',
  daysInterval: 'intervalo de días',
  beneficiariesCount: 'cantidad de beneficiarios',
  sizingModel: 'modelo de tallaje',
  isActive: 'estado activo',
}
