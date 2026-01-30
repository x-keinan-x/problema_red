'use server'

import { inactivateOfferorUseCase } from 'domain-clean/offeror/use-cases/inactivate.use-case'
import { getPostgresErrorMessage } from 'utils'

/**
 * Marks an offeror and all its associated offeror-stores as Inactive
 * Marks all its users and contacts as inactive as well
 * @param id offeror id
 * @param inactivatedReason reason for inactivation
 * @returns
 */
export const inactivateOfferorAction = async (id: string, inactivatedReason?: string) => {
  try {
    const result = await inactivateOfferorUseCase({
      id,
      inactivatedReason,
    })

    if (!result) {
      return {
        success: false,
        message: 'Inactivar Oferente: error',
        data: null,
      }
    }

    return {
      success: true,
      message: 'Inactivar Oferente: éxito',
      data: result,
    }
  } catch (error) {
    const { message } = getPostgresErrorMessage(error, {
      defaultMessage: 'Error inesperado al inactivar Oferente',
    })

    return {
      success: false,
      message,
      data: null,
    }
  }
}
