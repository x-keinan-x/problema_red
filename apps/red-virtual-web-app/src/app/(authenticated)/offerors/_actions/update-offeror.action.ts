'use server'

import {
  OfferorStatus,
  OfferorType,
  DistributionChannel,
  Region,
  Commune,
} from 'domain-clean/enums'
import { updateOfferorUseCase } from 'domain-clean/offeror/use-cases/update.use-case'
import { getCurrentUserUseCase } from 'domain-clean/user/use-cases'
import { revalidatePath } from 'next/cache'
import { getPostgresErrorMessage } from 'utils'

export interface UpdateOfferorInput {
  id: string
  rut?: string | null
  name?: string | null
  legalName?: string
  type?: OfferorType
  status?: OfferorStatus
  distributionChannels?: DistributionChannel[]
  addressStreet?: string | null
  addressNumber?: string | null
  addressNotes?: string | null
  commune?: Commune | null
  region?: Region | null
  legalRepresentativeName?: string | null
  legalRepresentativeRut?: string | null
  legalRepresentativePhone?: string | null
  legalRepresentativeEmail?: string | null
  coordLat?: string | null
  coordLng?: string | null
}

export const updateOfferorAction = async (data: UpdateOfferorInput) => {
  try {
    const user = await getCurrentUserUseCase()

    if (!user) {
      throw new Error('User not found')
    }

    const result = await updateOfferorUseCase({
      ...data,
      updatedBy: user.id,
    })

    if (!result) {
      return {
        success: false,
        message: 'Actualizar Oferente: error',
      }
    }

    revalidatePath('/offerors')

    return {
      success: true,
      message: 'Actualizar Oferente: éxito',
    }
  } catch (error) {
    const { message } = getPostgresErrorMessage(error, {
      defaultMessage: 'Ha ocurrido un error al actualizar el oferente',
    })

    return {
      success: false,
      message,
    }
  }
}
