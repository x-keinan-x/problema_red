'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { FormProvider, useForm } from 'react-hook-form'
import { z } from 'zod'

const changePasswordSchema = z
  .object({
    password: z
      .string()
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
        message: 'Debe contener al menos un símbolo (por ejemplo: ! @ # $ % ^ & *)',
      }),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Las contraseñas no coinciden',
    path: ['confirmPassword'],
  })

export type ChangePasswordFormValues = z.infer<typeof changePasswordSchema>

export const WithChangePasswordForm = ({ children }: { children: React.ReactNode }) => {
  const form = useForm<ChangePasswordFormValues>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: {
      password: '',
      confirmPassword: '',
    },
  })

  return <FormProvider {...form}>{children}</FormProvider>
}
