'use server'

import { downloadPrePickingUseCase } from 'domain-clean/warehouse-location/use-cases/download-pre-picking.use-case'
import { getPostgresErrorMessage } from 'utils'

export const downloadPrePickingAction = async (withdrawalDate: string) => {
  try {
    const file = await downloadPrePickingUseCase(withdrawalDate)

    if (!file) {
      return {
        success: false,
        message: 'Error al generar el pre picking',
      }
    }

    const arrayBuffer = await file.arrayBuffer()
    const content = Buffer.from(arrayBuffer).toString('base64')

    return {
      success: true,
      message: 'Pre picking generado exitosamente',
      data: {
        content,
        filename: file.name,
        type: file.type,
      },
    }
  } catch (error) {
    const { message } = getPostgresErrorMessage(error, {
      defaultMessage: 'Ha ocurrido un error al generar el pre picking',
    })

    return {
      success: false,
      message,
    }
  }
}
