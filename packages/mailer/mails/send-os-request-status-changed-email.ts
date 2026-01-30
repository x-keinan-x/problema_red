import { sendMailsSafely } from '../utils/send-mails-safely'
import { MailerClient } from './mailer-client'

export const sendOsRequestStatusChangedEmail = async ({
  applicantEmail,
  userFullName,
  rejectionReason,
  observations,
  socialOrganizationRequestStatus,
}: {
  applicantEmail: string
  userFullName: string
  rejectionReason?: string | null
  observations?: string | null
  socialOrganizationRequestStatus: string
}) => {
  const mailerClient = new MailerClient()

  const dynamicTemplateData = {
    userFullName,
    rejectionReason,
    observations,
    socialOrganizationRequestStatus,
  }

  const emails = [applicantEmail]

  const emailPromises = emails.map((email) =>
    mailerClient.sendEmail({
      message: {
        to: email,
        templateId: process.env.SENDGRID_TEMPLATE_OS_REQUEST_STATUS_CHANGED_ID,
        dynamicTemplateData,
      },
    }),
  )

  const results = await sendMailsSafely(emailPromises, 'Send OS Request Status Changed', emails)

  return results
}
