/* eslint-disable turbo/no-undeclared-env-vars */
import sgMail, { MailDataRequired } from '@sendgrid/mail'

export class MailerClient {
  private contactEmail
  private mailerApiKey

  constructor() {
    this.contactEmail = process.env.SENDGRID_CONTACT_EMAIL || ''
    this.mailerApiKey = process.env.SENDGRID_API_KEY || ''
  }

  async sendEmail({
    sender,
    message,
  }: {
    sender?: string
    message: Omit<MailDataRequired, 'from'>
  }) {
    sgMail.setApiKey(this.mailerApiKey)

    const from = { email: sender || this.contactEmail }

    const messageWithSender = {
      ...message,
      from,
    } as MailDataRequired
    try {
      const response = await sgMail.send(messageWithSender)

      return response
    } catch (error) {
      if (error instanceof Error && error.message === 'Unauthorized') {
        throw new Error('Error con API Key de SendGrid')
      }
      throw new Error('No se pudo enviar el correo electrónico')
    }
  }
}
