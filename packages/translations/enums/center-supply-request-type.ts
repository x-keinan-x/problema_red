import { CenterSupplyRequestType } from 'domain-clean/enums'

export const centerSupplyRequestTypeTranslation: Record<CenterSupplyRequestType, string> = {
  [CenterSupplyRequestType.FOOD]: 'Alimento',
  [CenterSupplyRequestType.NON_FOOD]: 'No Alimento',
}
