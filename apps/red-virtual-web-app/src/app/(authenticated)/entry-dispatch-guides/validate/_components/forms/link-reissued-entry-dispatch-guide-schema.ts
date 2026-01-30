import { z } from 'zod'

export const linkReissuedEntryDispatchGuideSchema = z.object({
  guideDate: z
    .date({
      required_error: 'La fecha de la guía de reemplazo es requerida',
      invalid_type_error: 'Formato de fecha inválido',
    })
    .max(new Date(), {
      message: 'La fecha no puede ser posterior al día de hoy',
    }),
  guideNumber: z.string().min(1, { message: 'El número de guía de reemplazo es requerido' }),
})

export type LinkReissuedEntryDispatchGuideSchema = z.infer<
  typeof linkReissuedEntryDispatchGuideSchema
>
