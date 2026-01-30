import { MailerClient } from './mailer-client'

export const sendResetPasswordEmail = async ({
  userEmail,
  userFullName,
  resetUrl,
}: {
  userEmail: string
  userFullName: string
  resetUrl: string
}) => {
  const mailerClient = new MailerClient()

  const message = {
    to: userEmail,
    templateId: process.env.SENDGRID_TEMPLATE_RESET_PASSWORD_ID,
    dynamicTemplateData: {
      userFullName,
      resetUrl,
    },
  }

  const response = await mailerClient.sendEmail({ message })

  return response[0].statusCode
}
