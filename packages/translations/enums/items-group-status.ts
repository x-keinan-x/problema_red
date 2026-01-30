import { ItemsGroupStatus } from 'domain-clean/enums'

export const itemsGroupStatusTranslation: Record<ItemsGroupStatus, string> = {
  [ItemsGroupStatus.CREATED]: 'Creado',
  [ItemsGroupStatus.PRE_ASSIGNED]: 'Pre asignado',
  [ItemsGroupStatus.ASSIGNED]: 'Asignado',
  [ItemsGroupStatus.DELIVERED]: 'Entregado',
  [ItemsGroupStatus.CANCELED]: 'Cancelado',
}
