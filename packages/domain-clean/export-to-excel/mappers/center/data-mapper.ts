import { Center } from 'database/schema'
import { centerStatusTranslation } from 'translations/enums/center-status'
import { communeTranslation } from 'translations/enums/commune'
import { pickupFrequencyTranslation } from 'translations/enums/pickup-frequency'
import { priorityTranslation } from 'translations/enums/priority'
import { regionTranslation } from 'translations/enums/region'

export const centerDataMapper = (center: Center) => {
  return {
    ...center,
    status: center.status ? centerStatusTranslation[center.status] : null,
    priority: center.priority ? priorityTranslation[center.priority] : null,
    pickupFrequency: center.pickupFrequency ? pickupFrequencyTranslation[center.pickupFrequency] : null,
    commune: center.commune ? communeTranslation[center.commune] : null,
    region: center.region ? regionTranslation[center.region] : null,
    requiresTransport: center.requiresTransport ? 'Sí' : 'No',
    appliesOverstock: center.appliesOverstock ? 'Sí' : 'No',
    isNeighborhoodAssociation: center.isNeighborhoodAssociation ? 'Sí' : 'No',
    isMember: center.isMember ? 'Sí' : 'No',
  }
}
