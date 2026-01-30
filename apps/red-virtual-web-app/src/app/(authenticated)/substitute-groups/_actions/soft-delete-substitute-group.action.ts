'use server'

import { softDeleteSubstituteGroupUseCase } from 'domain-clean/substitute-group/use-cases/soft-delete.use-case'
import { getCurrentUserUseCase } from 'domain-clean/user/use-cases'
import { revalidatePath } from 'next/cache'

export const softDeleteSubstituteGroupAction = async (
  id: string, 
  deletedReason?: string
) => {
  try {
    const user = await getCurrentUserUseCase()
    
    if (!user) {
      return {
        success: false,
        message: 'Usuario no encontrado',
        data: null
      }
    }
    
    const result = await softDeleteSubstituteGroupUseCase({ 
      id, 
      deletedBy: user.id, 
      deletedReason 
    })

    if (!result.substituteGroupDeleted) {
      return {
        success: false,
        message: 'Error al eliminar el grupo sustituto',
        data: null
      }
    }

    revalidatePath('/substitute-groups')

    return {
      success: true,
      message: `Grupo sustituto eliminado exitosamente. Se eliminaron ${result.relationsDeleted} relaciones con productos.`,
      data: result
    }
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : 'Error inesperado al eliminar el grupo sustituto',
      data: null
    }
  }
}
