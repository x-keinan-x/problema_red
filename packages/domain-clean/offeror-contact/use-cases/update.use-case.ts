import { OfferorContactRepository } from 'database/repositories'
import { OfferorContactInput } from 'database/schema'

export type UpdateOfferorContactInput = Partial<OfferorContactInput> & {
  id: string
}

export const updateOfferorContactUseCase = async (params: UpdateOfferorContactInput) => {
  const offerorContactRepository = new OfferorContactRepository()

  const contact = await offerorContactRepository.update(params)

  return contact
}
