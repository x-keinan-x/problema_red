'use server'

import { updateOfferorStoreUseCase } from 'domain-clean/offeror-store/use-cases/update.use-case'
import { revalidatePath } from 'next/cache'
import { getPostgresErrorMessage } from 'utils'

import { CreateOfferorStoreSchema } from '../_components/forms/create-offeror-store-schema'

export const updateOfferorStoreAction = async (
  data: Omit<
    CreateOfferorStoreSchema,
    | 'updatedAt'
    | 'createdAt'
    | 'deletedAt'
    | 'deletedBy'
    | 'offeror'
    | 'deletedReason'
    | 'indeterminateReason'
    | 'displayId'
    | 'offerorId'
  > & { id: string },
) => {
  try {
    const result = await updateOfferorStoreUseCase(data)

    if (!result) {
      return {
        success: false,
        message: 'Actualizar Local: error',
      }
    }

    revalidatePath('/stores')

    return {
      success: true,
      message: 'Actualizar Local: éxito',
    }
  } catch (error) {
    const { message } = getPostgresErrorMessage(error, {
      defaultMessage: 'Ha ocurrido un error al actualizar el local',
    })

    return {
      success: false,
      message,
    }
  }
}
