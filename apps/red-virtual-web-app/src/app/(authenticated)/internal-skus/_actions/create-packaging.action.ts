'use server'

import { PackagingInput } from 'database/schema'
import { createPackagingsUseCase } from 'domain-clean/packaging/use-cases/create.use-case'

export const createPackagingAction = async (data: PackagingInput) => {
  try {
    const result = await createPackagingsUseCase(data)

    if (!result) {
      return {
        success: false,
        message: 'Error al crear el embalaje',
      }
    }

    return {
      success: true,
      message: 'Embalaje creado exitosamente',
    }
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : 'Error al crear el embalaje',
    }
  }
}
