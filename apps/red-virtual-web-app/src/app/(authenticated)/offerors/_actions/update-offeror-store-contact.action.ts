'use server'

import {
  updateOfferorStoreContactUseCase,
  UpdateOfferorStoreContactInput,
} from 'domain-clean/offeror-store-contact/use-cases/update.use-case'
import { revalidatePath } from 'next/cache'
import { getPostgresErrorMessage } from 'utils'

export const updateOfferorStoreContactAction = async (params: UpdateOfferorStoreContactInput) => {
  try {
    const result = await updateOfferorStoreContactUseCase(params)

    if (!result) {
      return {
        success: false,
        message: 'Actualizar Contacto de tienda: error',
        data: null,
      }
    }

    revalidatePath('/stores')

    return {
      success: true,
      message: 'Actualizar Contacto de tienda: éxito',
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
