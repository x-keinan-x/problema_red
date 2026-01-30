import { PickupFrequency, Weekday } from 'domain-clean/enums'

import { CenterDataFormSchema } from '../_components/edit-center-drawer/center-data-schema'

export function transformFormDataToActionParams(formData: CenterDataFormSchema, amountOfBeneficiary: number = 0) {
  return {
    ...formData,
    requiresTransport: formData.needsTransport,
    appliesOverstock: formData.appliesOverstock,
    isNeighborhoodAssociation: formData.isNeighborhoodCouncil,
    isMember: formData.partner,
    pickupFrequency: formData.withdrawalDeclarationFrequency || PickupFrequency.NOT_DEFINED,
    incorporationDate: formData.incorporationDate?.toISOString(),
    centerConfiguration: {
      amountOfBeneficiary,
      acceptsSeals: formData.acceptsSeals,
      receivesAlert: formData.receivesAlerts,
      appliesBasket: formData.deliveryType,
      pickedUpDays: Object.values(Weekday).reduce((acc, weekday) => {
        acc[weekday] = formData.preferredPickupDays?.some(day => day.id === weekday) || false

        return acc
      }, {} as Record<Weekday, boolean>),
      highValue: formData.isHighValue,
      distributionChannels: formData.assignedChannels || [],
    },
    operationDays: Object.values(Weekday).map(day => ({
      dayOfWeek: day,
      isActive: formData.operatingDays?.includes(day) || false
    })),
  }
}
