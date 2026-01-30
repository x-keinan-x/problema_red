import { unitOfWork } from 'database'
import {
  InternalSkuRepository,
  NotificationRepository,
  UserRepository,
} from 'database/repositories'

import { NotificationStatus } from '../../enums'
import { updateTRNotificationRoles } from '../../role/role-mapping'

export type editInternalSkuTRInput = {
  id: string
  recoveryRate?: number
  recoveryRateDeletedReason?: string
  skuGloss?: string
}

export const updateInternalSkuTRUseCase = async (params: editInternalSkuTRInput) => {
  return await unitOfWork.startTransaction(async (tx) => {
    const internalSkuRepository = new InternalSkuRepository()
    const notificationsRepository = new NotificationRepository()
    const userRepository = new UserRepository()

    internalSkuRepository.setContext(tx)
    notificationsRepository.setContext(tx)
    userRepository.setContext(tx)

    const title = 'Actualización en la tasa de recuperación'
    const content = `Se actualizó la tasa de recuperación del SKU: ${params.skuGloss} a $${params.recoveryRate}`
    const roleIds = updateTRNotificationRoles.map((r) => r.id)
    const users = await userRepository.listByRoles(roleIds)

    await Promise.all(
      users.map((user) =>
        notificationsRepository.create({
          userId: user.id,
          title,
          content,
          status: NotificationStatus.SENT,
        }),
      ),
    )

    const internalSku = await internalSkuRepository.update(params)

    return internalSku
  })
}
