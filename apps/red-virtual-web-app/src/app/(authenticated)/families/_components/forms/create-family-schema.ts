import { AssignmentModel, Gender } from 'domain-clean/enums'
import { z } from 'zod'

export const createFamilyFormSchema = z
  .object({
    name: z.string().min(1, 'El nombre es requerido'),
    isFood: z.boolean(),
    description: z.string().optional(),
    recoveryRate: z.coerce
      .number({
        invalid_type_error: 'La tasa de recuperación debe ser un número',
      })
      .min(0, 'La tasa de recuperación debe ser mayor o igual a 0'),
    assignmentModel: z.nativeEnum(AssignmentModel).optional(),
    requiresSize: z.boolean().optional(),
    payrollQuestion: z.boolean().optional(),
    minAge: z.coerce
      .number({
        invalid_type_error: 'La edad mínima debe ser un número',
      })
      .int()
      .min(0, 'La edad mínima debe ser mayor o igual a 0')
      .max(120, 'La edad mínima no puede ser mayor a 120')
      .optional(),
    maxAge: z.coerce
      .number({
        invalid_type_error: 'La edad máxima debe ser un número',
      })
      .int()
      .min(0, 'La edad máxima debe ser mayor o igual a 0')
      .max(120, 'La edad máxima no puede ser mayor a 120')
      .optional(),
    gender: z.nativeEnum(Gender).optional(),
  })
  .refine((data) => data.isFood || !!data.assignmentModel, {
    message: 'El modelo de asignación es requerido para familias no alimentarias',
    path: ['assignmentModel'],
  })

  .refine(
    (data) => {
      if (data.isFood && data.assignmentModel) {
        return false
      }

      return true
    },
    {
      message: 'El modelo de asignación no es aplicable para familias alimentarias',
      path: ['assignmentModel'],
    },
  )

  .refine(
    (data) => {
      if (data.assignmentModel === AssignmentModel.PER_BENEFICIARY) {
        return (
          data.requiresSize !== undefined &&
          data.payrollQuestion !== undefined &&
          data.minAge !== undefined &&
          data.maxAge !== undefined &&
          data.gender !== undefined
        )
      }

      return true
    },
    {
      message:
        'Todos los campos de configuración son requeridos cuando el modelo es por beneficiario',
      path: ['assignmentModel'],
    },
  )

  .refine(
    (data) => {
      if (data.minAge !== undefined && data.maxAge !== undefined) {
        return data.minAge <= data.maxAge
      }

      return true
    },
    {
      message: 'La edad mínima debe ser menor o igual a la edad máxima',
      path: ['maxAge'],
    },
  )

export type CreateFamilySchema = z.infer<typeof createFamilyFormSchema>
