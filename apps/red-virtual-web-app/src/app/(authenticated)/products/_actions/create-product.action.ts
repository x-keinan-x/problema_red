'use server'

import {
  createProductUseCase,
  CreateProductUseCaseParams,
} from 'domain-clean/product/use-cases/create.use-case'
import { revalidatePath } from 'next/cache'
import { getPostgresErrorMessage } from 'utils'

export const createProductAction = async (data: CreateProductUseCaseParams) => {
  try {
    const result = await createProductUseCase(data)

    if (!result) {
      return {
        success: false,
        message: 'Error al crear el producto',
      }
    }

    revalidatePath('/products')

    return {
      success: true,
      message: 'Producto creado exitosamente',
    }
  } catch (error) {
    const handled = getPostgresErrorMessage(error, {
      defaultMessage: 'Ha ocurrido un error al crear el producto',
      uniqueViolationMessage: 'Ya existe un producto con ese código o nombre',
      foreignKeyViolationMessage:
        'No se puede crear el producto porque hay datos relacionados que no existen',
    })

    return {
      success: false,
      message: handled.message,
    }
  }
}
