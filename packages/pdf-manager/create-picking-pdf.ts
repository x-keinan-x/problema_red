import { PickingData } from 'domain-clean/center-supply-request/use-cases/download-picking.use-case'

import { createPdfFileWithData } from './create-pdf-file-with-data'
import { pickingTemplate } from './templates/picking'

export const createPickingPdf = async (picking: PickingData, filenameSuffix: string): Promise<File> => {
  const filename = `picking-${filenameSuffix}.pdf`

  return createPdfFileWithData(pickingTemplate, { items: [picking] }, filename)
}
