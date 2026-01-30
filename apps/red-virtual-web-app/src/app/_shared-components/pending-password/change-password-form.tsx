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
  PasswordInput,
  useAlertContext,
} from 'ui'

import { changePasswordAction } from './_actions/change-password.action'
import { ChangePasswordFormValues } from './change-password-schema'

interface ChangePasswordFormProps {
  onSuccess?: () => void
}

export default function ChangePasswordForm({ onSuccess }: ChangePasswordFormProps) {
  const { showError, showSuccess } = useAlertContext()
  const form = useFormContext<ChangePasswordFormValues>()
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChangePassword = async () => {
    setIsSubmitting(true)
    try {
      const { password } = form.getValues()

      const result = await changePasswordAction({
        newPassword: password,
      })

      if (result.success) {
        showSuccess('Contraseña actualizada', result.message)
        onSuccess?.()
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
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(handleChangePassword)}
        className="flex w-full flex-col gap-4"
        id="change-password-form"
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
                  onChange={(e) => {
                    field.onChange(e)
                    form.trigger('password')
                  }}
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
                <PasswordInput {...field} placeholder="Confirma tu nueva contraseña" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="mt-4">
          <Button type="submit" variant="primary" className="w-full" loading={isSubmitting}>
            Cambiar Contraseña
          </Button>
        </div>
      </form>
    </Form>
  )
}
