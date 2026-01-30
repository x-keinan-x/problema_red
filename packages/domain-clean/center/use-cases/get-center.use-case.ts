import { CenterRepository } from 'database'

export const getCenterUseCase = async (id: string) => {
  const centerRepository = new CenterRepository()
  const center = await centerRepository.getById(id)

  return center
}
