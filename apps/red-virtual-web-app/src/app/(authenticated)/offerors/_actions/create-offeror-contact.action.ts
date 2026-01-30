'use server'

import {
  createOfferorContactUseCase,
  CreateOfferorContactInput,
} from 'domain-clean/offeror-contact/use-cases/create.use-case'
import { revalidatePath } from 'next/cache'
import { getPostgresErrorMessage } from 'utils'

export const createOfferorContactAction = async (data: CreateOfferorContactInput) => {
  try {
    const result = await createOfferorContactUseCase(data)

    if (!result) {
      return {
        success: false,
        message: 'Crear Contacto: error',
        data: null,
      }
    }

    revalidatePath('/offerors/contacts')

    return {
      success: true,
      message: 'Crear Contacto: éxito',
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
