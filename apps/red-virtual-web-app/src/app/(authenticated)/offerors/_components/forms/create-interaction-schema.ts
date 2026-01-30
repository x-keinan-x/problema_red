import { InteractionType } from 'domain-clean/enums'
import { z } from 'zod'

export const createInteractionSchema = z.object({
  interactionType: z.nativeEnum(InteractionType, {
    required_error: 'El tipo de interacción es requerido',
  }),
  interactionDate: z.string().min(1, 'La fecha de interacción es requerida'),
  interactionTime: z.string().min(1, 'La hora de interacción es requerida'),
  description: z.string().min(1, 'La descripción es requerida').max(500, 'La descripción no puede exceder 500 caracteres'),
})

export type CreateInteractionFormData = z.infer<typeof createInteractionSchema>
