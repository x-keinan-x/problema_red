'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { FormProvider, useForm } from 'react-hook-form'
import { z } from 'zod'

const resetPasswordSchema = z.object({
  password: z.string()
    .min(8, {
      message: 'La contraseña debe tener al menos 8 caracteres',
    })
    .regex(/[a-z]/, {
      message: 'La contraseña debe contener al menos una letra minúscula',
    })
    .regex(/[A-Z]/, {
      message: 'La contraseña debe contener al menos una letra mayúscula',
    })
    .regex(/[0-9]/, {
      message: 'La contraseña debe contener al menos un número',
    })
    .regex(/[^a-zA-Z0-9]/, {
      message: 'La contraseña debe contener al menos un símbolo',
    }),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Las contraseñas no coinciden',
  path: ['confirmPassword'],
})

export type ResetPasswordFormValues = z.infer<typeof resetPasswordSchema>

export const WithResetPasswordForm = ({ children }: { children: React.ReactNode }) => {
  const form = useForm<ResetPasswordFormValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      password: '',
      confirmPassword: '',
    },
  })

  return <FormProvider {...form}>{children}</FormProvider>
}
