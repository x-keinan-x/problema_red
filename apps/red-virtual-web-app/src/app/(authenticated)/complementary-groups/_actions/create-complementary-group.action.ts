'use server'

import { addProductsToComplementaryGroupUseCase } from 'domain-clean/complementary-group/use-cases/add-products-to-group.use-case'
import { createComplementaryGroupUseCase } from 'domain-clean/complementary-group/use-cases/create.use-case'
import { revalidatePath } from 'next/cache'

export const createComplementaryGroupAction = async (data: {
  name: string
  associatedProductIds?: string[]
}) => {
  try {
    const { associatedProductIds = [], ...payload } = data
    const result = await createComplementaryGroupUseCase(payload)

    if (!result) {
      return {
        success: false,
        message: 'Error al crear el grupo sustituto',
      }
    }

    if (associatedProductIds.length > 0) {
      await addProductsToComplementaryGroupUseCase(result.id, associatedProductIds)
    }

    revalidatePath('/complementary-groups')

    return {
      success: true,
      message: 'Grupo complementario creado exitosamente',
    }
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : 'Error al crear el grupo complementario',
    }
  }
}
