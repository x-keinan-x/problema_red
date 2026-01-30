import { UserOfferorRepository } from 'database/repositories'

export const listUsersByOfferorUseCase = async (params: { offerorId: string }) => {
  const userOfferorRepository = new UserOfferorRepository()
  const { offerorId } = params
  const users = await userOfferorRepository.listByOfferorId(offerorId)

  return users
}
