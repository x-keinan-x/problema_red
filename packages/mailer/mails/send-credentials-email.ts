import { MailerClient } from './mailer-client'

export const sendCredentialsEmail = async ({
  userEmail,
  userFullName,
  password,
}: {
  userEmail: string
  userFullName: string
  password: string
}) => {
  const mailerClient = new MailerClient()

  const message = {
    to: userEmail,
    templateId: process.env.SENDGRID_TEMPLATE_CREDENTIALS_ID,
    dynamicTemplateData: {
      userEmail,
      userFullName,
      password,
    },
  }

  const response = await mailerClient.sendEmail({ message })

  return response
}
