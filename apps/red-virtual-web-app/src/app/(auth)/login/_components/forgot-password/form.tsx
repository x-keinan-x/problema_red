'use client'

import { useState } from 'react'
import { useFormContext } from 'react-hook-form'

import {
  Button,
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  H1,
  Input,
  useAlertContext,
} from 'ui'

import { forgotPasswordAction } from '../../_actions/forgot-password.action'
import { verifyEmailAction } from '../../_actions/verify-email.action'
import { ForgotPasswordFormValues } from './schema'

interface ForgotPasswordFormProps {
  onBackToLogin: () => void
}

export default function ForgotPasswordForm({ onBackToLogin }: ForgotPasswordFormProps) {
  const { showError, showSuccess } = useAlertContext()
  const form = useFormContext<ForgotPasswordFormValues>()
  const [isLoading, setIsLoading] = useState(false)

  const handleForgotPassword = async () => {
    setIsLoading(true)
    try {
      const { email } = form.getValues()

      const verificationResult = await verifyEmailAction(email)

      if (!verificationResult.success) {
        // If email does not exist, we still show success message to avoid user enumeration
        showSuccess(
          'Email enviado',
          'Se ha enviado un email con las instrucciones para recuperar tu contraseña',
        )

        return
      }

      const result = await forgotPasswordAction(email)

      if (result.success) {
        showSuccess('Email enviado', result.message)
      } else {
        showError('Error', result.message)
      }
    } catch {
      showError('Error', 'Error interno del servidor')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex flex-col items-center gap-12 px-36 py-12">
      <H1 className="text-3xl font-semibold">Recuperar Contraseña</H1>

      <div className="max-w-xl text-center text-gray-600">
        <p>
          Ingrese su email y presione enviar, se le enviará un link, en el cual deberá crear una
          nueva contraseña.
        </p>
      </div>

      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(handleForgotPassword)}
          className="flex w-full max-w-md flex-col gap-6"
          id="forgot-password-form"
        >
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input {...field} placeholder="ejemplo@email.com" type="email" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="mt-8 flex w-full flex-row gap-4">
            <div className="flex-1">
              <Button type="button" variant="outline" onClick={onBackToLogin} className="w-full">
                Volver
              </Button>
            </div>
            <div className="flex-1">
              <Button type="submit" variant="primary" className="w-full" loading={isLoading}>
                Enviar
              </Button>
            </div>
          </div>
        </form>
      </Form>
    </div>
  )
}
