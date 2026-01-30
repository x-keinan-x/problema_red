import { deleteUserUseCase } from 'auth/firebase/use-cases/delete-user.use-case'
import { UserRepository } from 'database/repositories'
import { unitOfWork } from 'database/unit-of-work'
import { isAtLeastNDaysAgo } from 'dates'

const DAYS_TO_DELETE = 7

export const deleteManyUsersUseCase = async () => {
  const userRepository = new UserRepository()

  const pendingPasswordUsers = await userRepository.listPendingPasswordUsers()

  const usersToDelete = pendingPasswordUsers.filter(user => {
    return isAtLeastNDaysAgo(new Date(user.createdAt), DAYS_TO_DELETE)
  })

  if (usersToDelete.length === 0) {
    return {
      success: true,
      usersDeleted: 0,
    }
  }

  const firebaseDeleteResults = await Promise.allSettled(
    usersToDelete.map(user => deleteUserUseCase(user.firebaseUID))
  )

  const successfullyDeletedFromFirebase = usersToDelete.filter((_, index) =>
    firebaseDeleteResults[index].status === 'fulfilled'
  )

  if (successfullyDeletedFromFirebase.length === 0) {
    return {
      success: false,
      usersDeleted: 0,
      error: 'Failed to delete users from Firebase',
    }
  }

  const result = await unitOfWork.startTransaction(async (tx) => {
    userRepository.setContext(tx)

    return await userRepository.deleteMany(successfullyDeletedFromFirebase.map(user => user.id))
  })

  return {
    success: result.success,
    usersDeleted: result.usersDeleted,
  }
}
