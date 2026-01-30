import { UserRepository } from 'database/repositories'

interface ListUsersUseCaseParams {
  page: number
  pageSize: number
  filters?: {
    search?: string
  }
}

export const listUsersUseCase = async (params: ListUsersUseCaseParams) => {
  const userRepository = new UserRepository()

  const { data: users, total } = await userRepository.listPaginated(params)

  return { users, total }
}
