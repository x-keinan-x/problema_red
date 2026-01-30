'use server'

import { approveEntryDispatchGuideUseCase } from 'domain-clean/entry-dispatch-guide/use-cases/approve.use-case'

export const approveEntryDispatchGuideAction = async (id: string) => {
  try {
    const result = await approveEntryDispatchGuideUseCase(id)

    if (!result) {
      return {
        success: false,
        message: 'Error al editar la guía de despacho',
      }
    }

    return {
      success: true,
      message: 'Guía de despacho editada exitosamente',
    }
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : 'Error al editar la guía de despacho',
    }
  }
}
