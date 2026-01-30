'use server'

import { ItemsGroupStatus } from 'domain-clean/enums'
import { createItemsGroupUseCase, CreateItemsGroupUseCaseParams } from 'domain-clean/items-group/use-cases/create.use-case'

export const createItemsGroupAction = async (data: CreateItemsGroupUseCaseParams) => {
  try {
    const payload = {
      ...data,
      status: ItemsGroupStatus.CREATED,
    }

    const result = await createItemsGroupUseCase(payload)

    if (!result) {
      return {
        success: false,
        message: 'Error al crear el grupo de ítems',
      }
    }

    return {
      success: true,
      message: 'Grupo de ítems creado exitosamente',
    }
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : 'Error al crear el grupo de ítems',
    }
  }
}
