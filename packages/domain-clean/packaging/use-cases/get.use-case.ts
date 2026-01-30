import { PackagingRepository } from 'database/repositories'

export const getPackagingsUseCase = async (id: string) => {
  const packagingRepository = new PackagingRepository()
  const packaging = await packagingRepository.getById(id)

  return packaging
}
