'use server'

import { softDeleteComplementaryGroupUseCase } from 'domain-clean/complementary-group/use-cases/soft-delete.use-case'
import { getCurrentUserUseCase } from 'domain-clean/user/use-cases'
import { revalidatePath } from 'next/cache'

export const softDeleteComplementaryGroupAction = async (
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
    
    const result = await softDeleteComplementaryGroupUseCase({ 
      id, 
      deletedBy: user.id, 
      deletedReason 
    })

    if (!result.complementaryGroupDeleted) {
      return {
        success: false,
        message: 'Error al eliminar el grupo complementario',
        data: null
      }
    }

    revalidatePath('/complementary-groups')

    return {
      success: true,
      message: `Grupo complementario eliminado exitosamente. Se eliminaron ${result.relationsDeleted} relaciones con productos.`,
      data: result
    }
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : 'Error inesperado al eliminar el grupo complementario',
      data: null
    }
  }
}
