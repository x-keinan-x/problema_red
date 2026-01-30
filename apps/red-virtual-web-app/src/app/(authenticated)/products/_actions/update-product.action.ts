'use server'

import { ProductUpdate } from 'database/schema'
import { updateProductUseCase } from 'domain-clean/product/use-cases/update.use-case'
import { getCurrentUserUseCase } from 'domain-clean/user/use-cases'
import { revalidatePath } from 'next/cache'

export const updateProductAction = async (data: ProductUpdate) => {
  try {
    const user = await getCurrentUserUseCase()

    if (!user) {
      return {
        success: false,
        message: 'Usuario no encontrado',
      }
    }

    const result = await updateProductUseCase({
      ...data,
      updatedBy: user.id,
    })

    if (!result) {
      return {
        success: false,
        message: 'Error al actualizar el producto',
      }
    }

    revalidatePath('/products')

    return {
      success: true,
      message: 'Producto actualizado exitosamente',
    }
  } catch (error) {
    let message = 'Ha ocurrido un error al actualizar el producto'
    if (error instanceof Error) {
      message = error.message
    }

    return {
      success: false,
      message,
    }
  }
}
