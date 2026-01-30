'use server'

import { RecursiveModelInput } from 'database/schema'
import { createRecursiveModelUseCase } from 'domain-clean/recursive-model/use-case/create.use-case'
import { getPostgresErrorMessage } from 'utils'

export const createRecursiveModelAction = async (data: RecursiveModelInput) => {
  try {
    const result = await createRecursiveModelUseCase(data)

    if (!result) {
      return {
        success: false,
        message: 'Error al crear el ajuste',
      }
    }

    return {
      success: true,
      message: 'Ajuste creado exitosamente',
    }
  } catch (error) {
    const { message } = getPostgresErrorMessage(error, {
      defaultMessage: 'Error al crear el modelo recursivo',
    })

    return {
      success: false,
      message,
    }
  }
}
