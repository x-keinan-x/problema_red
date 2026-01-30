import type { CreateOfferorCertificateParams } from 'domain-clean/offeror-certificate/use-cases/create.use-case'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

import { createPdfFileWithData } from './create-pdf-file-with-data'
import { offerorCertificateTemplate } from './templates/offeror-certificate'

export const createOfferorCertificatePdf = async (params: CreateOfferorCertificateParams & { certificateNumber: string }): Promise<File> => {
  const currentFilePath = fileURLToPath(import.meta.url)
  const currentDir = dirname(currentFilePath)
  const logoPath = join(currentDir, '..', '..', 'public', 'assets', 'logo-black.png')

  const logoBuffer = readFileSync(logoPath)
  const logoBase64 = logoBuffer.toString('base64')
  const logoDataUrl = `data:image/png;base64,${logoBase64}`

  const filename = `certificado-oferente-${params.certificateNumber}.pdf`

  return createPdfFileWithData(offerorCertificateTemplate, {
    logoUrl: logoDataUrl,
    ...params,
  }, filename)
}
