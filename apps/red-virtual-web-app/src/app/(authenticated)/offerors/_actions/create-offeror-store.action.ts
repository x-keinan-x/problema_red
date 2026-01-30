'use server'

import { createOfferorStoreUseCase } from 'domain-clean/offeror-store/use-cases/create.use-case'
import { revalidatePath } from 'next/cache'
import { getPostgresErrorMessage } from 'utils'

import type { CreateOfferorStoreSchema } from '../_components/forms/create-offeror-store-schema'

export const createOfferorStoreAction = async (data: CreateOfferorStoreSchema) => {
  try {
    const result = await createOfferorStoreUseCase(data)

    if (!result) {
      return {
        success: false,
        message: 'Crear Local: error',
        data: null,
      }
    }

    revalidatePath('/offerors')

    return {
      success: true,
      message: 'Crear Local: éxito',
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
