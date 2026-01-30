'use server'

import { updateComplementaryGroupUseCase } from 'domain-clean/complementary-group/use-cases/update.use-case'
import { revalidatePath } from 'next/cache'

export const updateComplementaryGroupAction = async (data: { id?: string; name: string }) => {
  try {
    if (!data.id) {
      throw new Error('ID is required for update')
    }

    const result = await updateComplementaryGroupUseCase({ id: data.id, name: data.name })

    if (!result) {
      return {
        success: false,
        message: 'Error al actualizar el grupo complementario',
      }
    }

    revalidatePath('/complementary-groups')

    return {
      success: true,
      message: 'Grupo complementario actualizado exitosamente',
    }
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error ? error.message : 'Error al actualizar el grupo complementario',
    }
  }
}
