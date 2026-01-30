import { z } from 'zod'

import { DistributionChannel, FamilyType } from '../../enums'

export const ListWarehouseInventoryItemsQuerySchema = z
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
    withStock: z
      .string()
      .optional()
      .transform((val) =>
        val ? val.split(',').map((v) => v === 'true') : undefined,
      ),
    familyTypes: z
      .string()
      .optional()
      .transform((val) =>
        val ? (val.split(',').filter(Boolean) as FamilyType[]) : undefined,
      ),
    channels: z
      .string()
      .optional()
      .transform((val) =>
        val ? (val.split(',').filter(Boolean) as DistributionChannel[]) : undefined,
      ),
    excludeIds: z
      .string()
      .optional()
      .transform((val) => (val ? val.split(',').filter(Boolean) : undefined)),
  })
  .strict()

export type ListWarehouseInventoryItemsQueryInput = z.infer<
  typeof ListWarehouseInventoryItemsQuerySchema
>
