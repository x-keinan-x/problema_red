'use server'

import { PackagingUpdate } from 'database/schema'
import { updatePackagingsUseCase } from 'domain-clean/packaging/use-cases/update.use-case'

export const updatePackagingAction = async (data: PackagingUpdate) => {
  try {
    const result = await updatePackagingsUseCase(data)

    if (!result) {
      return {
        success: false,
        message: 'Error al editar el embalaje',
      }
    }

    return {
      success: true,
      message: 'Embalaje editado exitosamente',
    }
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : 'Error al editar el embalaje',
    }
  }
}
