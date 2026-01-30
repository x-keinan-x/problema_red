import { formatDateToDDMMYYYY } from 'dates'
import { OfferorCertificate } from 'domain-clean/offeror-certificate/offeror-certificate.entity'

import { CertificatesColumns } from '../_components/certificates-list.columns'

export const getCertificatesRowData = (
  offerorCertificates: OfferorCertificate[],
): CertificatesColumns[] => {
  return offerorCertificates.map((certificate) => {
    return {
      id: certificate.id,
      certificateNumber: certificate.certificateNumber,
      certificateDate: formatDateToDDMMYYYY(certificate.createdAt),
      offerorName: certificate.offeror?.name ?? '',
      offerorRut: certificate.offeror?.rut ?? '',
      status: certificate.status,
      createdByUserName: certificate.createdByUser?.fullName ?? '',
    }
  })
}
