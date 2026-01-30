import { PrePicking } from 'domain-clean/warehouse-location/use-cases/download-pre-picking.use-case'

import { createPdfFileWithData } from './create-pdf-file-with-data'
import { prePickingTemplate } from './templates/pre-picking'

export const createPrePickingPdf = async (params: PrePicking[], withdrawalDate: string): Promise<File> => {
  const filename = `pre-picking-${withdrawalDate}.pdf`

  return createPdfFileWithData(prePickingTemplate, { items: params }, filename)
}
