'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { FormProvider, useForm } from 'react-hook-form'
import { z } from 'zod'

const formSchema = z.object({
  email: z.string().email({
    message: 'Email inválido',
  }),
  password: z.string().min(3, {
    message: 'Contraseña inválida',
  }),
})

export type LoginFormValues = z.infer<typeof formSchema>

export const WithLoginForm = ({ children }: { children: React.ReactNode }) => {
  const form = useForm<LoginFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  })

  return <FormProvider {...form}>{children}</FormProvider>
}
