import { OfferorRepository } from 'database/repositories'

import { CreateOfferorTokenByRutInput } from '../_schemas/create-offeror-token-by-rut'
import { generateOfferorToken } from '../_utils/generate-offeror-token'

export const createTokenBasedOnRutUseCase = async (params: CreateOfferorTokenByRutInput) => {
  const offerorRepository = new OfferorRepository()

  const offeror = await offerorRepository.getByRut({ rut: params.RUTEmpresa })

  if (!offeror) {
    return null
  }

  const token = generateOfferorToken({
    offerorId: offeror.id,
  })

  return {
    token,
    offerorId: offeror.id,
  }
}
