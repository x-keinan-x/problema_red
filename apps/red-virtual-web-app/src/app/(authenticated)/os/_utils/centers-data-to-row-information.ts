import { Center } from 'domain-clean/center/center.entity'
import { CenterStatus, Priority } from 'domain-clean/enums'

export type CenterListItem = {
  id: string
  name: string
  fullAddress: string
  priority: Priority
  status: CenterStatus
  contactCount: number
}

export const centerDataToRowInformation = (centers: Center[]): CenterListItem[] => {
  return centers.map((center) => ({
    id: center.id,
    name: center.name,
    fullAddress: center.fullAddress,
    priority: center.priority,
    status: center.status,
    contactCount: center.centerContacts ? center.centerContacts.length : 0,
  }))
}
