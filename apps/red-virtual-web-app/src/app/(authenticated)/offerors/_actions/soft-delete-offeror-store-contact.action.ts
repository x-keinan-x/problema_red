'use server'

import { softDeleteOfferorStoreContactUseCase } from 'domain-clean/offeror-store-contact/use-cases/soft-delete.use-case'
import { getCurrentUserUseCase } from 'domain-clean/user/use-cases'
import { revalidatePath } from 'next/cache'
import { getPostgresErrorMessage } from 'utils'

/**
 * Sets deleted_at in an offeror store contact
 * @param id offeror store contact id
 * @param deletedReason reason for deletion
 * @returns
 */
export const softDeleteOfferorStoreContactAction = async (id: string, deletedReason?: string) => {
  const user = await getCurrentUserUseCase()

  if (!user) {
    return {
      success: false,
      message: 'Usuario no encontrado',
      data: null,
    }
  }

  try {
    const result = await softDeleteOfferorStoreContactUseCase({
      id,
      deletedBy: user.id,
      deletedReason,
    })

    if (!result) {
      return {
        success: false,
        message: 'Eliminar Contacto de Local de Oferente: error',
        data: null,
      }
    }

    revalidatePath('/offerors')

    return {
      success: true,
      message: 'Eliminar Contacto de Local de Oferente: éxito',
    }
  } catch (error) {
    const { message } = getPostgresErrorMessage(error)

    return {
      success: false,
      message,
      data: null,
    }
  }
}
