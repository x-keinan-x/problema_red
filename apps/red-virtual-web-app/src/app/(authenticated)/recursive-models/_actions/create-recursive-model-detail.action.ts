'use server'

import { RecursiveModelDetailInput } from 'database/schema'
import { createRecursiveModelDetailUseCase } from 'domain-clean/recursive-model-detail/use-cases/create.use-case'
import { getPostgresErrorMessage } from 'utils'

export const createRecursiveModelDetailAction = async (data: RecursiveModelDetailInput) => {
  try {
    const result = await createRecursiveModelDetailUseCase(data)

    if (!result) {
      return {
        success: false,
        message: 'Error al crear el detalle del modelo recursivo',
      }
    }

    return {
      success: true,
      message: 'Detalle del modelo recursivo creado exitosamente',
    }
  } catch (error) {
    const { message } = getPostgresErrorMessage(error, {
      defaultMessage: 'Error al crear el detalle del modelo recursivo',
    })

    return {
      success: false,
      message,
    }
  }
}
