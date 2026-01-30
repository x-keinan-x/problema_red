import { formatDateTimeLocal } from 'dates'
import { OfferorInteractionLog } from 'domain-clean/offeror-interaction-log/offeror-interaction-log.entity'
import { interactionTypeTranslation } from 'translations'

export interface InteractionDisplayData {
  id: string
  type: string
  date: string
  description: string
  registeredBy: string
}


export const mapOfferorInteractionsToDisplayData = (interactions: OfferorInteractionLog[]): InteractionDisplayData[] => {
  return interactions.map((interaction) => ({
    id: interaction.id,
    type: interactionTypeTranslation[interaction.interactionType] || 'Desconocido',
    date: formatDateTimeLocal(interaction.interactionDate),
    description: interaction.description || 'Sin descripción',
    registeredBy: interaction.registeredByUser?.firstName && interaction.registeredByUser?.fatherLastName
      ? `${interaction.registeredByUser.firstName} ${interaction.registeredByUser.fatherLastName}`
      : 'Usuario desconocido',
  }))
}
