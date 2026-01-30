import { SealRepository } from 'database/repositories'

export const listSealsUseCase = async (params: {
  filters?: {
    search?: string
    isActive?: boolean
  }
  includeCount?: boolean
}) => {
  const sealRepository = new SealRepository()

  const seals = await sealRepository.list(params)

  return { seals }
}
