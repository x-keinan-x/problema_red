import { PackagingRepository } from 'database/repositories'
import { PackagingInput } from 'database/schema'

export const createPackagingsUseCase = async (data: PackagingInput) => {
  const packagingRepository = new PackagingRepository()
  const packaging = await packagingRepository.create(data)

  return packaging
}
