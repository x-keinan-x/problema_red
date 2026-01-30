'use client'

import { useRouter, useSearchParams } from 'next/navigation'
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
  PasswordInput,
  useAlertContext,
} from 'ui'

import { resetPasswordAction } from '../_actions/reset-password.action'
import { ResetPasswordFormValues } from './reset-password-schema'

export default function ResetPasswordForm() {
  const { showError, showSuccess } = useAlertContext()
  const form = useFormContext<ResetPasswordFormValues>()
  const router = useRouter()
  const searchParams = useSearchParams()
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleResetPassword = async () => {
    setIsSubmitting(true)
    try {
      const { password } = form.getValues()
      const token = searchParams.get('token')

      if (!token) {
        showError('Error', 'Token de restablecimiento no válido')

        return
      }

      const result = await resetPasswordAction({
        token,
        newPassword: password,
      })

      if (result.success) {
        showSuccess('Contraseña actualizada', result.message)
        router.push('/login')
      } else {
        showError('Error', result.message)
      }
    } catch {
      showError('Error', 'Error interno del servidor')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="flex flex-col items-center gap-12 px-36 py-12">
      <H1 className="text-3xl font-semibold">Cambiar Contraseña</H1>
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(handleResetPassword)}
          className="flex w-full max-w-md flex-col gap-6"
          id="reset-password-form"
        >
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Nueva Contraseña</FormLabel>
                <FormControl>
                  <PasswordInput 
                    {...field} 
                    placeholder="Ingresa tu nueva contraseña"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          
          <FormField
            control={form.control}
            name="confirmPassword"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Confirmar Contraseña</FormLabel>
                <FormControl>
                  <PasswordInput 
                    {...field} 
                    placeholder="Confirma tu nueva contraseña"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          
          <div className="mt-8">
            <Button 
              type="submit" 
              variant="primary"
              className="w-full"
              loading={isSubmitting}
            >
              Cambiar
            </Button>
          </div>
        </form>
      </Form>
    </div>
  )
}
