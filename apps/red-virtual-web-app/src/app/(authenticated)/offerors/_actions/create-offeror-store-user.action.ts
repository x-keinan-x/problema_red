'use server'

import {
  createOfferorStoreUserUseCase,
  CreateOfferorStoreUserUseCaseParams,
} from 'domain-clean/user-offeror-store/use-cases/create.use-case'
import { revalidatePath } from 'next/cache'
import { getPostgresErrorMessage } from 'utils'

export const createOfferorStoreUserAction = async (data: CreateOfferorStoreUserUseCaseParams) => {
  try {
    const result = await createOfferorStoreUserUseCase(data)

    if (!result) {
      return {
        success: false,
        message: 'Crear Usuario de Local de Oferente: error',
        data: null,
      }
    }

    revalidatePath('/users')

    return {
      success: true,
      message: 'Crear Usuario de Local de Oferente: éxito',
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
