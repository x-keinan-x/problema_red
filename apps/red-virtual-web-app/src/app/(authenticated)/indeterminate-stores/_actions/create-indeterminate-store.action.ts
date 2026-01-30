'use server'

import { Commune, Region, OfferorStoreStatus } from 'domain-clean/enums'
import { updateIndeterminedOfferorStoreUseCase } from 'domain-clean/offeror-store/use-cases/update-indetermined.use-case'
import { revalidatePath } from 'next/cache'

import { getErrorMessage } from '../../offerors/_utils/format-error-message'

export interface UpdateOfferorStoreInput {
  id: string
  name: string
  offerorId: string
  addressStreet: string | null
  addressNumber: string | null
  addressNotes?: string | null
  commune?: Commune | null
  region?: Region | null
  internalCode: number
  status: OfferorStoreStatus
  retirementSchedule?: string | null
  retirementNotes?: string | null
  coordLat?: string | null
  coordLng?: string | null
}

export const createIndeterminateStoreAction = async (data: UpdateOfferorStoreInput) => {
  try {
    const result = await updateIndeterminedOfferorStoreUseCase(data)

    if (!result) {
      return {
        success: false,
        message: 'Error al crear el local',
      }
    }

    revalidatePath('/offerors')

    return {
      success: true,
      message: 'Local creado exitosamente',
    }
  } catch (error: unknown) {
    // TODO: Cambiar aca esta función a un util general o algo similar
    const message = getErrorMessage(error)

    return {
      success: false,
      message,
    }
  }
}
