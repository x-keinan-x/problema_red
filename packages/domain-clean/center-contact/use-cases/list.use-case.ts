import { CenterContactRepository } from 'database'

export const listCenterContactsUseCase = async (params: {
  limit?: number
  offset?: number
  filters?: {
    search?: string
    centerId?: string
    isActive?: boolean
  }
}) => {
  const centerContactRepository = new CenterContactRepository()
  const { limit, offset, filters } = params

  const contacts = await centerContactRepository.list({
    limit,
    offset,
    filters,
  })

  return contacts
}
