import { CenterWithRelations } from 'domain-clean/center/center.entity'
import { Weekday, CenterStatus, Priority, Commune, Region } from 'domain-clean/enums'
import { weekdayTranslation } from 'translations'

import { CenterDataFormSchema } from '../_components/edit-center-drawer/center-data-schema'

export function centerDataToFormData(data: CenterWithRelations): CenterDataFormSchema {
  return {
    name: data.name || '',
    status: data.status || CenterStatus.ACTIVE,
    priority: data.priority || Priority.NORMAL,
    description: data.description ?? '',
    incorporationDate: data.incorporationDate ? new Date(data.incorporationDate + 'T00:00:00') : undefined,
    deliveryType: Boolean(data.centerConfiguration?.appliesBasket),
    preferredPickupDays: data.centerConfiguration?.pickedUpDays 
      ? (Object.keys(data.centerConfiguration.pickedUpDays) as Weekday[])
          .filter(day => data.centerConfiguration!.pickedUpDays[day])
          .map(day => ({
            id: day,
            name: weekdayTranslation[day]
          }))
      : [],
    acceptsSeals: Boolean(data.centerConfiguration?.acceptsSeals),
    receivesAlerts: Boolean(data.centerConfiguration?.receivesAlert),
    isHighValue: Boolean(data.centerConfiguration?.highValue),
    needsTransport: Boolean(data.requiresTransport),
    isNeighborhoodCouncil: Boolean(data.isNeighborhoodAssociation),
    appliesOverstock: Boolean(data.appliesOverstock),
    partner: Boolean(data.isMember),
    withdrawalDeclarationFrequency: data.pickupFrequency,
    lastUpdateDate: data.updatedAt ? new Date(data.updatedAt) : undefined,
    addressStreet: data.addressStreet || '',
    addressNumber: data.addressNumber || '',
    commune: data.commune || Commune.SANTIAGO,
    region: data.region || Region.METROPOLITANA_DE_SANTIAGO,
    addressNotes: data.addressNotes || '',
    assignedChannels: data.centerConfiguration?.distributionChannels || [],
    operatingDays: data.centerConfiguration?.operationDays 
      ? data.centerConfiguration.operationDays
          .filter(od => od.isActive)
          .map(od => od.dayOfWeek)
      : [],
  }
}
