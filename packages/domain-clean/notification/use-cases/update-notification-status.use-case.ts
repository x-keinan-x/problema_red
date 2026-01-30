import { NotificationRepository, unitOfWork } from 'database'

import { NotificationStatus } from '../../enums'

export const updateNotificationsStatusUseCase = async (
  userId: string,
  currentStatus: NotificationStatus,
  newStatus: NotificationStatus,
) => {
  return await unitOfWork.startTransaction(async (tx) => {
    const notificationRepository = new NotificationRepository()
    notificationRepository.setContext(tx)

    await notificationRepository.updateManyStatus(userId, currentStatus, newStatus)
  })
}
