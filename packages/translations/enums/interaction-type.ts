import { InteractionType } from 'domain-clean/enums'

export const interactionTypeTranslation: Record<InteractionType, string> = {
  [InteractionType?.CALL]: 'Llamada',
  [InteractionType?.EMAIL]: 'Email',
  [InteractionType?.VISIT]: 'Visita',
  [InteractionType?.OTHER]: 'Otro',
}
