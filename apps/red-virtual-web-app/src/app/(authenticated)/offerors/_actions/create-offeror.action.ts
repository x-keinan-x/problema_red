'use server'

import {
  OfferorType,
  OfferorStatus,
  DistributionChannel,
  Commune,
  Region,
} from 'domain-clean/enums'
import { createOfferorUseCase } from 'domain-clean/offeror/use-cases/create.use-case'
import { revalidatePath } from 'next/cache'
import { getPostgresErrorMessage } from 'utils'

export interface CreateOfferorInput {
  rut: string | null
  name?: string | null
  legalName: string
  type: OfferorType
  status: OfferorStatus
  distributionChannels: DistributionChannel[]
  addressStreet: string | null
  addressNumber: string | null
  addressNotes?: string | null
  commune?: Commune | null
  region?: Region | null
  legalRepresentativeName: string | null
  legalRepresentativeRut: string | null
  legalRepresentativePhone?: string | null
  legalRepresentativeEmail?: string | null
  coordLat?: string | null
  coordLng?: string | null
}

export const createOfferorAction = async (data: CreateOfferorInput) => {
  try {
    const result = await createOfferorUseCase(data)

    if (!result) {
      return {
        success: false,
        message: 'Crear Oferente: error',
        data: null,
      }
    }

    revalidatePath('/offerors')

    return {
      success: true,
      message: 'Crear Oferente: éxito',
    }
  } catch (error) {
    const { message } = getPostgresErrorMessage(error)

    return {
      success: false,
      message,
      data: null,
    }
  }
}
