import { CenterContactRepository } from 'database'
import { CenterContactInput } from 'database/schema'

export type CreateCenterContactInput = CenterContactInput

export const createCenterContactUseCase = async (params: CreateCenterContactInput) => {
  const centerContactRepository = new CenterContactRepository()
  const { fullName, centerId } = params

  if (!centerId) {
    throw new Error('Center ID is required')
  }

  if (!fullName || fullName.trim().length === 0) {
    throw new Error('Contact full name is required')
  }

  const contact = await centerContactRepository.create(params)

  return contact
}
