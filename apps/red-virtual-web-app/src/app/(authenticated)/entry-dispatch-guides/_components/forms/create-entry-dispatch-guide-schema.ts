import { validateRut } from '@abstract-cl/rut-ts'
import { ContainerMaterial, DistributionChannel } from 'domain-clean/enums'
import { z } from 'zod'

export const createEntryDispatchGuideFormSchema = z.object({
  distributionChannel: z.nativeEnum(DistributionChannel, {
    required_error: 'El canal de distribución es requerido',
  }),
  offerorRut: z
    .string()
    .min(1, { message: 'El rut es requerido' })
    .refine((rut) => validateRut(rut), { message: 'RUT inválido' }),
  guideNumber: z.coerce
    .number({ invalid_type_error: 'Debe ser un número' })
    .min(1, { message: 'La cantidad debe ser mayor que 0' }),
  guideDate: z
    .date({
      required_error: 'La fecha de guía es requerida',
      invalid_type_error: 'Formato de fecha inválido',
    })
    .max(new Date(), {
      message: 'La fecha no puede ser posterior al día de hoy',
    }),
  requiresReissue: z.boolean().default(false).optional(),
  requiresOfferorCertificate: z.boolean().default(false).optional(),
  materials: z
    .array(
      z
        .object({
          containerMaterial: z.nativeEnum(ContainerMaterial).optional(),
          quantity: z.coerce
            .number({ invalid_type_error: 'Debe ser un número' })
            .min(1, { message: 'La cantidad debe ser mayor que 0' })
            .optional(),
        })
        .refine(
          (data) =>
            (data.containerMaterial === undefined && data.quantity === undefined) ||
            (data.containerMaterial !== undefined && data.quantity !== undefined),
          {
            message: 'Debes completar ambos campos o dejarlos vacíos',
            path: ['material'],
          },
        ),
    )
    .optional(),
  offerorStore: z.string().optional(),
  truckArrivalTime: z.string().time({ message: 'Formato de hora inválido' }).optional(),
  truckDepartureTime: z.string().time({ message: 'Formato de hora inválido' }).optional(),
  commentaries: z.string().optional(),
})

export type CreateEntryDispatchGuideSchema = z.infer<typeof createEntryDispatchGuideFormSchema>
