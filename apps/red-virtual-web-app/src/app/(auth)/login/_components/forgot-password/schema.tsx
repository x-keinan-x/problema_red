'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { FormProvider, useForm } from 'react-hook-form'
import { z } from 'zod'

const forgotPasswordSchema = z.object({
  email: z.string().email({
    message: 'Email inválido',
  }),
})

export type ForgotPasswordFormValues = z.infer<typeof forgotPasswordSchema>

export const WithForgotPasswordForm = ({ children }: { children: React.ReactNode }) => {
  const form = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: '',
    },
  })

  return <FormProvider {...form}>{children}</FormProvider>
}
