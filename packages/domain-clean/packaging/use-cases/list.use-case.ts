import { PackagingRepository } from 'database/repositories'

export const listPackagingsUseCase = async (params: {
  filters?: { gloss?: string; isActive?: boolean; internalSkuDetailId?: string }
}) => {
  const packagingRepository = new PackagingRepository()
  const packaging = await packagingRepository.list(params)

  return packaging
}
