import { CenterContactRepository } from 'database'
import { CenterContactInput } from 'database/schema'

export type UpdateCenterContactInput = Partial<CenterContactInput> & { id: string }

export const updateCenterContactUseCase = async (params: UpdateCenterContactInput) => {
  const centerContactRepository = new CenterContactRepository()
  const { id, fullName } = params

  if (!id) {
    throw new Error('Contact ID is required')
  }

  if (fullName !== undefined && (!fullName || fullName.trim().length === 0)) {
    throw new Error('Contact full name is required')
  }

  const contact = await centerContactRepository.update(params)

  return contact
}
