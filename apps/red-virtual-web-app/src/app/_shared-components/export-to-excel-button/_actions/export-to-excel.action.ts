'use server'

import { ExportableEntity } from 'domain-clean/enums'
import { exportToExcelUseCase } from 'domain-clean/export-to-excel/use-cases/export-to-excel.use-case'

export interface ExportToExcelActionParams {
  entity: ExportableEntity
  filters?: Record<string, unknown>
}

export const exportToExcelAction = async ({ entity, filters }: ExportToExcelActionParams) => {
  try {
    const result = await exportToExcelUseCase({
      entity,
      filters,
    })

    return {
      success: true,
      message: 'Archivo generado exitosamente',
      data: {
        content: result.content,
        filename: result.filename,
        type: result.type,
      },
    }
  } catch (error) {
    let message = 'Ha ocurrido un error al exportar el archivo'
    if (error instanceof Error && error.message.includes('Failed query')) {
      message = 'Filtros inválidos para exportar'
    }

    return {
      success: false,
      message,
      data: null,
    }
  }
}

