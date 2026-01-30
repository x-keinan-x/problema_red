'use client'

import { useRouter } from 'next/navigation'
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
  PasswordInput,
  useAlertContext,
} from 'ui'

import { loginAction } from '../../_actions/login.action'
import { LoginFormValues } from './schema'

interface LogInFormProps {
  onForgotPassword: () => void
}

export default function LogInForm({ onForgotPassword }: LogInFormProps) {
  const router = useRouter()
  const { showError } = useAlertContext()
  const form = useFormContext<LoginFormValues>()
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleLogin = async () => {
    setIsSubmitting(true)
    try {
      const result = await loginAction({
        email: form.getValues('email'),
        password: form.getValues('password'),
      })

      if (result.success) {
        router.push('/')
      } else {
        showError('Error de login', result.message)
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="flex flex-col items-center gap-12 px-36 py-12">
      <H1 className="text-3xl font-semibold">Bienvenido</H1>
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(handleLogin)}
          className="flex w-full flex-col gap-6"
          id="profile-form"
        >
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Contraseña</FormLabel>
                <FormControl>
                  <PasswordInput {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button className="w-full" type="submit" variant="primary" loading={isSubmitting}>
            Ingresar
          </Button>
          <button
            type="button"
            onClick={onForgotPassword}
            className="w-full cursor-pointer border-none bg-transparent p-0 text-sm text-blue-600 hover:text-blue-800 hover:underline"
          >
            ¿Olvidaste tu contraseña?
          </button>
        </form>
      </Form>
    </div>
  )
}
