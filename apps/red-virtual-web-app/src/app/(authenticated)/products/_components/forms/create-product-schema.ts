import {
  AgeSegment,
  DistributionChannel,
  FamilyType,
  Priority,
  SizingModel,
  UnitOfMeasure,
} from 'domain-clean/enums'
import { z } from 'zod'

const descriptionOption = z.object({
  id: z.string(),
  name: z.string(),
})

const complementaryGroupOption = z.object({
  id: z.string(),
  name: z.string(),
})

const substituteGroupOption = z.object({
  id: z.string(),
  name: z.string(),
})

export const createProductFormSchema = z
  .object({
    name: z.string().min(1, { message: 'El nombre es requerido' }),
    familyType: z.nativeEnum(FamilyType, { required_error: 'El tipo de familia es requerido' }),
    familyId: z.string().min(1, { message: 'La familia es requerida' }),
    priority: z.nativeEnum(Priority, {
      required_error: 'La prioridad es requerida',
    }),
    channels: z
      .array(z.nativeEnum(DistributionChannel))
      .min(1, { message: 'Al menos un canal es requerido' }),
    dailyLimit: z.coerce
      .number({
        invalid_type_error: 'El límite diario debe ser un número',
      })
      .int()
      .optional(),
    applyBasket: z.boolean(),
    ageSegments: z.array(z.nativeEnum(AgeSegment)),
    rationsPerThousand: z.coerce
      .number({
        invalid_type_error: 'Las porciones por mil deben ser un número',
      })
      .int()
      .min(1, { message: 'Las porciones por mil deben ser mayor o igual a 1' })
      .optional(),
    recoveryRate: z.coerce
      .number({
        invalid_type_error: 'La tasa de recuperación debe ser un número',
      })
      .min(0, { message: 'La tasa de recuperación debe ser mayor o igual a 0' })
      .nullable()
      .optional(),
    requiresSize: z.boolean(),
    isUnit: z.boolean(),
    unitOfMeasure: z.nativeEnum(UnitOfMeasure),
    isShared: z.boolean(),
    consumptionAmount: z.coerce
      .number({
        invalid_type_error: 'La cantidad de consumo debe ser un número',
      })
      .int()
      .min(1, { message: 'La cantidad de consumo debe ser mayor o igual a 1' })
      .optional(),
    daysInterval: z.coerce
      .number({
        invalid_type_error: 'El intervalo de días debe ser un número',
      })
      .int()
      .min(1, { message: 'El intervalo de días debe ser mayor o igual a 1' })
      .optional(),
    beneficiariesCount: z.coerce
      .number({
        invalid_type_error: 'El número de beneficiarios debe ser un número',
      })
      .int()
      .min(1, { message: 'El número de beneficiarios debe ser mayor o igual a 1' })
      .optional(),
    sizingModel: z.nativeEnum(SizingModel).optional(),
    descriptions: z.array(descriptionOption).optional(),
    complementaryGroups: z.array(complementaryGroupOption).optional(),
    substituteGroups: z.array(substituteGroupOption).optional(),
  })
  .refine(
    (data) => {
      if (data.familyType === FamilyType.FOOD) {
        return Array.isArray(data.ageSegments) && data.ageSegments.length > 0
      }

      return true
    },
    {
      message: 'Al menos un segmento de edad es requerido para productos alimentarios',
      path: ['ageSegments'],
    },
  )

  .refine(
    (data) => {
      // Si no es unidad, las porciones por mil son requeridas y deben ser >= 1
      if (
        !data.isUnit &&
        (data.rationsPerThousand === undefined ||
          data.rationsPerThousand === null ||
          data.rationsPerThousand < 1)
      ) {
        return false
      }

      return true
    },
    {
      message: 'Porciones por mil requeridas (mínimo 1)',
      path: ['rationsPerThousand'],
    },
  )
  .refine(
    (data) => {
      // Para No Alimentos, isUnit e isShared son mutuamente excluyentes
      if (data.familyType === FamilyType.NON_FOOD && data.isUnit && data.isShared) {
        return false
      }

      return true
    },
    {
      message: 'No se puede seleccionar "Es unidad" y "Compartido" al mismo tiempo',
      path: ['isUnit'],
    },
  )
  .refine(
    (data) => {
      // Para No Alimentos, los campos de consumo son requeridos si no es compartido
      if (data.familyType === FamilyType.NON_FOOD && !data.isShared) {
        return (
          data.consumptionAmount !== undefined &&
          data.daysInterval !== undefined &&
          data.beneficiariesCount !== undefined
        )
      }

      return true
    },
    {
      message: 'Los campos de consumo son requeridos para productos no alimentarios',
      path: ['consumptionAmount'],
    },
  )

export type CreateProductSchema = z.infer<typeof createProductFormSchema>

export type DescriptionOption = z.infer<typeof descriptionOption>

export type ComplementaryGroupOption = z.infer<typeof complementaryGroupOption>

export type SubstituteGroupOption = z.infer<typeof substituteGroupOption>
