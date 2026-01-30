import { sendMailsSafely } from '../utils/send-mails-safely'
import { MailerClient } from './mailer-client'

export const sendOsRequestCreatedEmail = async ({
  applicantEmail,
  legalRepresentativeEmail,
  socialOrganizationLegalName,
  socialOrganizationRut,
  applicantFullName,
  legalRepresentativeFullName,
}: {
  applicantEmail: string
  legalRepresentativeEmail: string
  socialOrganizationLegalName: string
  socialOrganizationRut: string
  applicantFullName: string
  legalRepresentativeFullName: string
}) => {
  const mailerClient = new MailerClient()

  const emailsData = [
    {
      email: applicantEmail,
      userFullName: applicantFullName,
    },
    {
      email: legalRepresentativeEmail,
      userFullName: legalRepresentativeFullName,
    },
  ]

  const emailPromises = emailsData.map(({ email, userFullName }) =>
    mailerClient.sendEmail({
      message: {
        to: email,
        templateId: process.env.SENDGRID_TEMPLATE_OS_REQUEST_CREATED_ID,
        dynamicTemplateData: {
          socialOrganizationLegalName,
          socialOrganizationRut,
          userFullName,
        },
      },
    }),
  )

  const emails = emailsData.map(({ email }) => email)

  const results = await sendMailsSafely(emailPromises, 'Send OS Request Created', emails)

  return results
}
