import { OfferorRepository } from 'database/repositories'

export const getOfferorUseCase = async (id: string) => {
  const offerorRepository = new OfferorRepository()
  const offeror = await offerorRepository.getById(id)

  return offeror
}
