import { SocialOrganizationRequestRejectionReason, SocialOrganizationRequestStatus } from 'domain-clean/enums'
import { z } from 'zod'

export const socialOrganizationRequestObservationsFormSchema = z.object({
  requestId: z.string().min(1, 'ID de solicitud requerido'),
  status: z.nativeEnum(SocialOrganizationRequestStatus).optional(),
  rejectionReason: z.nativeEnum(SocialOrganizationRequestRejectionReason).optional(),
  observations: z.string().optional(),
})

export type SocialOrganizationRequestObservationsFormValues = z.infer<typeof socialOrganizationRequestObservationsFormSchema>
