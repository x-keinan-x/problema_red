import { PackagingRepository } from 'database/repositories'
import { PackagingUpdate } from 'database/schema'

export const updatePackagingsUseCase = async (data: PackagingUpdate) => {
  const packagingRepository = new PackagingRepository()
  const packaging = await packagingRepository.update(data)

  return packaging
}
