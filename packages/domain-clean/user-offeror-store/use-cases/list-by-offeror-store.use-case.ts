import { UserOfferorStoreRepository } from 'database/repositories'

export const listUsersByOfferorStoreUseCase = async (params: { offerorStoreId: string }) => {
  const userOfferorStoreRepository = new UserOfferorStoreRepository()
  const { offerorStoreId } = params
  const users = await userOfferorStoreRepository.listByOfferorStoreId(offerorStoreId)

  return users
}
