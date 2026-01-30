import { z } from 'zod'

export const addSelectedItemFormSchema = (maxSelection: number) => z.object({
  packagingId: z.string().min(1, { message: 'El embalaje del SKU es requerido' }),
  quantity: z.coerce.number().min(1, { message: 'La cantidad debe ser mayor que 0' })
  .max(maxSelection, { message: `La cantidad no puede ser mayor a ${maxSelection}` })
})

export type AddSelectedItemFormSchema = z.infer<ReturnType<typeof addSelectedItemFormSchema>>