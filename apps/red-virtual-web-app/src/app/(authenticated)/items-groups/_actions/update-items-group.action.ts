'use server'

import {
  updateItemsGroupUseCase,
  UpdateItemsGroupUseCaseParams,
} from 'domain-clean/items-group/use-cases/update.use-case'
import { getPostgresErrorMessage } from 'utils/get-postgres-error-message'

export const updateItemsGroupAction = async (data: UpdateItemsGroupUseCaseParams) => {
  try {
    const result = await updateItemsGroupUseCase(data)

    if (!result) {
      return {
        success: false,
        message: 'Error al editar el grupo de ítems',
      }
    }

    return {
      success: true,
      message: 'Grupo de ítems editado exitosamente',
    }
  } catch (error) {
    const { message } = getPostgresErrorMessage(error, {
      defaultMessage: 'Error al editar el grupo de ítems',
    })

    return {
      success: false,
      message,
    }
  }
}
