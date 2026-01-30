import { OfferorContactRepository } from 'database/repositories'
import { OfferorContactInput } from 'database/schema'

export type CreateOfferorContactInput = OfferorContactInput

export const createOfferorContactUseCase = async (params: CreateOfferorContactInput) => {
  const offerorContactRepository = new OfferorContactRepository()

  if (!params.offerorId) {
    throw new Error('El ID del oferente es requerido')
  }

  return await offerorContactRepository.create(params)
}
