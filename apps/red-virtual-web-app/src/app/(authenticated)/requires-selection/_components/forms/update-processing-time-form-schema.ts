import { buildDateTime } from 'dates'
import { z } from 'zod'

export const updateProcessingTimeFormSchema = z
  .object({
    processStartDate: z.date().optional(),
    processStartTime: z.string().time({ message: 'Formato de hora inválido' }).optional(),
    processFinishDate: z.date().optional(),
    processFinishTime: z.string().time({ message: 'Formato de hora inválido' }).optional(),
  })
  .superRefine((val, ctx) => {
    const { processStartDate, processStartTime, processFinishDate, processFinishTime } = val

    const hasStartDate = !!processStartDate
    const hasStartTime = !!processStartTime
    const hasFinishDate = !!processFinishDate
    const hasFinishTime = !!processFinishTime

    const hasStart = hasStartDate && hasStartTime
    const hasFinish = hasFinishDate && hasFinishTime

    if (hasStartDate && !hasStartTime) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['processStartTime'],
        message: 'Debes ingresar la hora de inicio.',
      })
    }

    if (hasStartTime && !hasStartDate) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['processStartDate'],
        message: 'Debes ingresar la fecha de inicio.',
      })
    }

    if (hasFinishDate && !hasFinishTime) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['processFinishTime'],
        message: 'Debes ingresar la hora de término.',
      })
    }

    if (hasFinishTime && !hasFinishDate) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['processFinishDate'],
        message: 'Debes ingresar la fecha de término.',
      })
    }

    if (!hasStart && (hasFinishDate || hasFinishTime)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['processFinishDate'],
        message: 'No puedes definir fecha/hora de término sin definir fecha/hora de inicio.',
      })
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['processFinishTime'],
        message: 'No puedes definir fecha/hora de término sin definir fecha/hora de inicio.',
      })
    }

    if (hasStart && hasFinish) {
      const startDateTime = buildDateTime(processStartDate!, processStartTime!)
      const finishDateTime = buildDateTime(processFinishDate!, processFinishTime!)

      if (finishDateTime < startDateTime) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['processFinishDate'],
          message: 'La fecha/hora de término no puede ser anterior a la de inicio.',
        })
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['processFinishTime'],
          message: 'La fecha/hora de término no puede ser anterior a la de inicio.',
        })
      }
    }
  })

export type UpdateProcessingTimeFormSchema = z.infer<typeof updateProcessingTimeFormSchema>
