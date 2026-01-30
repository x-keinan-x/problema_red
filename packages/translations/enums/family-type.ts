import { FamilyType } from 'domain-clean/enums'

export const familyTypeTranslation: Record<FamilyType, string> = {
  [FamilyType.FOOD]: 'Alimento',
  [FamilyType.NON_FOOD]: 'No alimento',
}
