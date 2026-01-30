import { OfferorCertificateStatus } from 'domain-clean/enums'

export const offerorCertificateStatusTranslation: Record<OfferorCertificateStatus, string> = {
  [OfferorCertificateStatus.PENDING]: 'Pendiente',
  [OfferorCertificateStatus.SENT]: 'Enviado',
}