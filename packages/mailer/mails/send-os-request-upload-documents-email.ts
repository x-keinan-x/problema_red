import { sendMailsSafely } from '../utils/send-mails-safely'
import { MailerClient } from './mailer-client'

export const sendOsRequestUploadDocumentsEmail = async ({
  applicantEmail,
  userFullName,
}: {
  applicantEmail: string
  userFullName: string
}) => {
  const mailerClient = new MailerClient()

  const emails = [applicantEmail]

  const emailPromises = emails.map((email) =>
    mailerClient.sendEmail({
      message: {
        to: email,
        templateId: process.env.SENDGRID_TEMPLATE_OS_REQUEST_UPLOAD_DOCUMENTS_ID,
        dynamicTemplateData: {
          userFullName,
        },
      },
    }),
  )

  const results = await sendMailsSafely(emailPromises, 'Send OS Request Upload Documents', emails)

  return results
}
