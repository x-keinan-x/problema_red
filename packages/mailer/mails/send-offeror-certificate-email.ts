import { sendMailsSafely } from '../utils/send-mails-safely'
import { MailerClient } from './mailer-client'

export const sendOfferorCertificateEmail = async ({
  userEmail,
  userFullName,
  certificateFile,
}: {
  userEmail: string
  userFullName: string
  certificateFile: File
}) => {
  const mailerClient = new MailerClient()

  const dynamicTemplateData = {
    userFullName,
  }

  const arrayBuffer = await certificateFile.arrayBuffer()
  const buffer = Buffer.from(arrayBuffer)
  const base64Content = buffer.toString('base64')

  const attachments = [
    {
      content: base64Content,
      filename: certificateFile.name,
      type: 'application/pdf',
      disposition: 'attachment',
    },
  ]

  const emails = [userEmail]

  const emailPromises = emails.map((email) =>
    mailerClient.sendEmail({
      message: {
        to: email,
        templateId: process.env.SENDGRID_TEMPLATE_OFFEROR_CERTIFICATE_ID,
        dynamicTemplateData,
        attachments,
      },
    }),
  )

  const results = await sendMailsSafely(emailPromises, 'Send Offeror Certificate', emails)

  return results
}
