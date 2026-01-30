import { FamilyType } from 'domain-clean/enums'
import { z } from 'zod'

export const createItemsGroupSchema = z.object({
  name: z.string().min(1, { message: 'El nombre es requerido' }),
  type: z.nativeEnum(FamilyType, {
    required_error: 'El tipo es requerido',
  }),
})

export type CreateItemsGroupSchema = z.infer<typeof createItemsGroupSchema>
