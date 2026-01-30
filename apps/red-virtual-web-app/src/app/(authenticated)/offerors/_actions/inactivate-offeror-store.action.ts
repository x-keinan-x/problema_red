'use server'

import { inactivateOfferorStoreUseCase } from 'domain-clean/offeror-store/use-cases/inactivate.use-case'
import { getPostgresErrorMessage } from 'utils'

/**
 * Marks an offeror store as Inactive
 * Marks all its users and contacts as inactive as well
 * @param id offeror store id
 * @param inactivatedReason reason for inactivation
 * @returns
 */
export const inactivateOfferorStoreAction = async (id: string, inactivatedReason?: string) => {
  try {
    const result = await inactivateOfferorStoreUseCase({
      id,
      inactivatedReason,
    })

    if (!result) {
      return {
        success: false,
        message: 'Inactivar Local de Oferente: error',
        data: null,
      }
    }

    return {
      success: true,
      message: 'Inactivar Local de Oferente: éxito',
      data: result,
    }
  } catch (error) {
    const { message } = getPostgresErrorMessage(error, {
      defaultMessage: 'Error inesperado al inactivar Local de Oferente',
    })

    return {
      success: false,
      message,
      data: null,
    }
  }
}
