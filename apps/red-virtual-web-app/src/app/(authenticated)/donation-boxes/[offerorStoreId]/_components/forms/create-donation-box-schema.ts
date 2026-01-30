import { z } from 'zod'

export const donationBoxFormSchema = z.object({
  pickupSchedule: z.string().optional(),
  pickupNotes: z.string().optional(),
  ownCorrelative: z.boolean().optional(),
})

export type DonationBoxFormSchema = z.infer<typeof donationBoxFormSchema>
