import { listCenterContactsUseCase } from 'domain-clean/center-contact/use-cases/list.use-case'

export const listCenterContactsFetcher = async (params: {
  limit?: number
  offset?: number
  filters?: {
    search?: string
    centerId?: string
    isActive?: boolean
  }
}) => {
  const contacts = await listCenterContactsUseCase(params)

  return contacts
}
