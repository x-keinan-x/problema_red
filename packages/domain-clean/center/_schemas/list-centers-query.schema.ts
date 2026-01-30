import { z } from 'zod'

import { CenterStatus, Priority, Weekday, Region, Commune } from '../../enums'

export const ListCentersQuerySchema = z
  .object({
    page: z
      .string()
      .optional()
      .default('1')
      .transform((val) => Number(val)),
    pageSize: z
      .string()
      .optional()
      .default('10')
      .transform((val) => Number(val)),
    search: z.string().optional().default(''),
    status: z
      .string()
      .optional()
      .transform((val) => val ? val.split(',').filter(Boolean) as CenterStatus[] : undefined),
    priorities: z
      .string()
      .optional()
      .transform((val) => val ? val.split(',').filter(Boolean) as Priority[] : undefined),
    pickedUpDays: z
      .string()
      .optional()
      .transform((val) => val ? val.split(',').filter(Boolean) as Weekday[] : undefined),
    regions: z
      .string()
      .optional()
      .transform((val) => val ? val.split(',').filter(Boolean) as Region[] : undefined),
    communes: z
      .string()
      .optional()
      .transform((val) => val ? val.split(',').filter(Boolean) as Commune[] : undefined),
    excludeCenterGroupId: z.string().optional(),
  })
  .strict()

export type ListCentersQueryInput = z.infer<typeof ListCentersQuerySchema>
