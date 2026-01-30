'use server'

import { softDeleteOfferorUseCase } from 'domain-clean/offeror/use-cases/soft-delete.use-case'
import { getCurrentUserUseCase } from 'domain-clean/user/use-cases'
import { revalidatePath } from 'next/cache'
import { getPostgresErrorMessage } from 'utils'

/**
 * Sets deleted_at in an offeror and all its associated offeror-stores
 * Sets deleted_at in all its users and contacts as well
 * @param id offeror id
 * @param deletedReason reason for deletion
 * @returns
 */
export const softDeleteOfferorAction = async (id: string, deletedReason?: string) => {
  const user = await getCurrentUserUseCase()

  if (!user) {
    return {
      success: false,
      message: 'Usuario no encontrado',
      data: null,
    }
  }

  try {
    const result = await softDeleteOfferorUseCase({ id, deletedBy: user.id, deletedReason })

    if (!result) {
      return {
        success: false,
        message: 'Eliminar Oferente: error',
        data: null,
      }
    }

    revalidatePath('/offerors')

    return {
      success: true,
      message: 'Eliminar Oferente: éxito',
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
