'use server'

import { updateSubstituteGroupUseCase } from 'domain-clean/substitute-group/use-cases/update.use-case'
import { revalidatePath } from 'next/cache'

export const updateSubstituteGroupAction = async (data: { id?: string; name: string }) => {
  try {
    if (!data.id) {
      throw new Error('ID is required for update')
    }
    
    const result = await updateSubstituteGroupUseCase({ id: data.id, name: data.name })
    
    if (!result) {
      return {
        success: false,
        message: 'Error al actualizar el grupo sustituto',
      }
    }

    revalidatePath('/substitute-groups')
    
    return {
      success: true,
      message: 'Grupo sustituto actualizado exitosamente',
    }
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : 'Error al actualizar el grupo sustituto',
    }
  }
}
