'use server'

import {
  updateOfferorContactUseCase,
  UpdateOfferorContactInput,
} from 'domain-clean/offeror-contact/use-cases/update.use-case'
import { revalidatePath } from 'next/cache'
import { getPostgresErrorMessage } from 'utils'

export const updateOfferorContactAction = async (params: UpdateOfferorContactInput) => {
  try {
    const result = await updateOfferorContactUseCase(params)

    if (!result) {
      return {
        success: false,
        message: 'Actualizar Contacto: error',
        data: null,
      }
    }

    revalidatePath('/offerors/contacts')

    return {
      success: true,
      message: 'Actualizar Contacto: éxito',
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
