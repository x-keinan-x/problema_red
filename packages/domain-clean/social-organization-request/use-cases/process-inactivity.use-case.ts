import { SocialOrganizationRequestRepository, SocialOrganizationRequestHistoryRepository } from 'database/repositories'
import { unitOfWork } from 'database/unit-of-work'
import { SocialOrganizationRequestStatus, HistoryAction } from 'domain-clean/enums'
import { sendOsRequestStatusChangedEmail, sendOsRequestUploadDocumentsEmail } from 'mailer'

const MILLISECONDS_PER_DAY = 1000 * 60 * 60 * 24
const DEFAULT_INACTIVITY_DAYS = 30

export const processSocialOrganizationRequestInactivityUseCase = async () => {
  const socialOrganizationRequestRepository = new SocialOrganizationRequestRepository()
  const socialOrganizationRequestHistoryRepository = new SocialOrganizationRequestHistoryRepository()

  const currentDate = new Date()
  const requests = await socialOrganizationRequestRepository.list({
    filters: {
      status: [
        SocialOrganizationRequestStatus.SENT,
        SocialOrganizationRequestStatus.PRE_APPROVED,
        SocialOrganizationRequestStatus.DOCUMENTATION,
      ]
    }
  })

  const results = {
    reminderEmailsSent: 0,
    inactiveRequests: 0,
    errors: [] as string[]
  }

  for (const request of requests) {
    try {
      const lastActivityDate = new Date(request.lastActivity)
      const daysSinceLastActivity = Math.floor((currentDate.getTime() - lastActivityDate.getTime()) / MILLISECONDS_PER_DAY)
      const inactivityDays = request.inactivityDays || DEFAULT_INACTIVITY_DAYS

      if (daysSinceLastActivity >= inactivityDays * 2) {
        await unitOfWork.startTransaction(async (tx) => {
          socialOrganizationRequestRepository.setContext(tx)
          socialOrganizationRequestHistoryRepository.setContext(tx)

          await socialOrganizationRequestRepository.update(request.id, {
            status: SocialOrganizationRequestStatus.INACTIVE
          })

          await socialOrganizationRequestHistoryRepository.create({
            socialOrganizationRequestId: request.id,
            fieldChanged: 'status',
            previousValue: request.status,
            newValue: SocialOrganizationRequestStatus.INACTIVE,
            action: HistoryAction.STATUS_CHANGE,
            createdBy: null,
            note: `Solicitud marcada como inactiva por ${daysSinceLastActivity} días sin actividad`
          })

          await socialOrganizationRequestRepository.update(request.id, {
            lastActivity: new Date().toISOString()
          })
        })

        await sendOsRequestStatusChangedEmail({
          applicantEmail: request.applicantEmail,
          userFullName: request.applicantFullName,
          socialOrganizationRequestStatus: SocialOrganizationRequestStatus.INACTIVE,
        })

        results.inactiveRequests++
      } else if (daysSinceLastActivity >= inactivityDays) {
        await sendOsRequestUploadDocumentsEmail({
          applicantEmail: request.applicantEmail,
          userFullName: request.applicantFullName,
        })

        results.reminderEmailsSent++
      }
    } catch (error) {
      results.errors.push(`Error procesando solicitud ${request.id}: ${error instanceof Error ? error.message : 'Error desconocido'}`)
    }
  }

  return results
}
