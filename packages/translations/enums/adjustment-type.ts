import { AdjustmentType } from 'domain-clean/enums'

export const adjustmentTypeTranslation: Record<AdjustmentType, string> = {
  [AdjustmentType.POSITIVE]: 'Positivo',
  [AdjustmentType.NEGATIVE]: 'Negativo',
}
