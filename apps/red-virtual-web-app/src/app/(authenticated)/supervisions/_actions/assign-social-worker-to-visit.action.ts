'use server'

import { assignSocialWorkerToVisitUseCase } from 'domain-clean/supervision/use-cases/assign-social-worker-to-visit.use-case'
import { revalidatePath } from 'next/cache'
import { getPostgresErrorMessage } from 'utils'

export const assignSocialWorkerToVisitAction = async (data: {
  supervisionVisitId: string
  assignedUserId: string
  scheduledAt?: string
}) => {
  try {
    const result = await assignSocialWorkerToVisitUseCase(data)

    if (!result) {
      return {
        success: false,
        message: 'Asociar Trabajadora social: error',
      }
    }

    revalidatePath('/supervisions')

    return {
      success: true,
      message: 'Asociar Trabajadora social: éxito',
    }
  } catch (error) {
    const { message } = getPostgresErrorMessage(error, {
      defaultMessage: 'Error al Asociar Trabajadora social',
    })

    return {
      success: false,
      message,
    }
  }
}
