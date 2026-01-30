import { DistributionChannel } from 'domain-clean/enums'
import { z } from 'zod'

export const editCenterGroupFormSchema = z.object({
  name: z.string().min(1, 'El nombre es requerido'),
  distributionChannel: z.nativeEnum(DistributionChannel, {
    errorMap: () => ({ message: 'El canal es requerido' }),
  }),
  isActive: z.boolean(),
})

export type EditCenterGroupSchema = z.infer<typeof editCenterGroupFormSchema>
