'use server'

import { addProductsToSubstituteGroupUseCase } from 'domain-clean/substitute-group/use-cases/add-products-to-group.use-case'
import { createSubstituteGroupUseCase } from 'domain-clean/substitute-group/use-cases/create.use-case'
import { revalidatePath } from 'next/cache'

export const createSubstituteGroupAction = async (data: { name: string; associatedProductIds?: string[] }) => {
  try {
    const { associatedProductIds = [], ...payload } = data
    const result = await createSubstituteGroupUseCase(payload)
    
    if (!result) {
      return {
        success: false,
        message: 'Error al crear el grupo sustituto',
      }
    }

    if (associatedProductIds.length > 0) {
      await addProductsToSubstituteGroupUseCase(result.id, associatedProductIds)
    }

    revalidatePath('/substitute-groups')
    
    return {
      success: true,
      message: 'Grupo sustituto creado exitosamente',
    }
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : 'Error al crear el grupo sustituto',
    }
  }
}
