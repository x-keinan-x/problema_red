'use server'

import { downloadPickingUseCase } from 'domain-clean/center-supply-request/use-cases/download-picking.use-case'
import { revalidatePath } from 'next/cache'

export const downloadPickingAction = async (params: {
  withdrawalDate: string
  requestIds: string[]
  groupsMap: Record<string, string>
}) => {
  try {
    const pdfFiles = await downloadPickingUseCase(
      params.withdrawalDate,
      params.requestIds,
      params.groupsMap
    )

    if (!pdfFiles || pdfFiles.length === 0) {
      return {
        success: false,
        message: 'No se generaron hojas de picking',
      }
    }

    const filesData = await Promise.all(
      pdfFiles.map(async (file) => {
        const arrayBuffer = await file.arrayBuffer()
        const content = Buffer.from(arrayBuffer).toString('base64')

        return {
          content,
          filename: file.name,
          type: file.type,
        }
      })
    )

    revalidatePath('/picking')

    return {
      success: true,
      message: 'PDFs de picking generados exitosamente',
      data: filesData,
    }
  } catch (error) {
    let message = 'Ha ocurrido un error al generar los PDFs de picking'
    if (error instanceof Error) {
      message = error.message
    }

    return {
      success: false,
      message,
    }
  }
}
