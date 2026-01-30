'use server'

import {
  createOfferorUserUseCase,
  CreateOfferorUserUseCaseParams,
} from 'domain-clean/user-offeror/use-cases/create.use-case'
import { revalidatePath } from 'next/cache'
import { getPostgresErrorMessage } from 'utils'

export const createOfferorUserAction = async (data: CreateOfferorUserUseCaseParams) => {
  try {
    const result = await createOfferorUserUseCase(data)

    if (!result) {
      return {
        success: false,
        message: 'Crear Usuario de Oferente: error',
        data: null,
      }
    }

    revalidatePath('/users')

    return {
      success: true,
      message: 'Crear Usuario de Oferente: éxito',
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
