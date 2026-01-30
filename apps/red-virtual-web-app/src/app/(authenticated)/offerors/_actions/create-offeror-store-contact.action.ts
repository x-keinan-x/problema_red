'use server'

import {
  createOfferorStoreContactUseCase,
  CreateOfferorStoreContactInput,
} from 'domain-clean/offeror-store-contact/use-cases/create.use-case'
import { revalidatePath } from 'next/cache'
import { getPostgresErrorMessage } from 'utils'

export const createOfferorStoreContactAction = async (data: CreateOfferorStoreContactInput) => {
  try {
    const result = await createOfferorStoreContactUseCase(data)

    if (!result) {
      return {
        success: false,
        message: 'Crear Contacto de Local de Oferente: error',
        data: null,
      }
    }

    revalidatePath('/offerors/contacts')

    return {
      success: true,
      message: 'Crear Contacto de Local de Oferente: éxito',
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
