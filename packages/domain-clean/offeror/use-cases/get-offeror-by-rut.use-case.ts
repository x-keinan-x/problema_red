import { OfferorRepository } from 'database/repositories'

export const getOfferorByRutUseCase = async (params: {
  rut: string
  includeRelations?: {
    stores?: boolean
    history?: boolean
  }
}) => {
  const offerorRepository = new OfferorRepository()
  const offeror = await offerorRepository.getByRut(params)

  return offeror
}
