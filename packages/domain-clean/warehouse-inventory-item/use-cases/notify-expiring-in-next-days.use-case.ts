import {
  NotificationRepository,
  unitOfWork,
  UserRepository,
  WarehouseInventoryItemRepository,
} from 'database'
import { formatDateToDDMMYYYY } from 'dates'
import { getNextNDaysRange } from 'dates/utils/get-next-n-days-range'
import { chunkArray } from 'utils'

import { NotificationStatus } from '../../enums'
import { warehouseItemExpiringInNDaysNotificationRoles } from '../../role/role-mapping'

const AMOUNT_OF_DAYS = 3
const NOTIFICATION_BATCH_SIZE = 500

export const notifyWarehouseInventoryItemsExpiringInNextDaysUseCase = async () => {
  return await unitOfWork.startTransaction(async (tx) => {
    const warehouseInventoryItemRepository = new WarehouseInventoryItemRepository()
    const notificationsRepository = new NotificationRepository()
    const userRepository = new UserRepository()

    warehouseInventoryItemRepository.setContext(tx)
    notificationsRepository.setContext(tx)
    userRepository.setContext(tx)

    const { from, until } = getNextNDaysRange(AMOUNT_OF_DAYS)

    const notificationsToCreate: {
      userId: string
      title: string
      content: string
      status: NotificationStatus
    }[] = []

    const warehouseInventoryItems = await warehouseInventoryItemRepository.findByDueDateRange({
      from,
      until,
      includeRelations: {
        SKU: true,
        entryDispatchGuideItem: true,
      },
    })

    if (warehouseInventoryItems.length === 0) {
      return {
        success: true,
        message: `No hay productos por vencer en los próximos ${AMOUNT_OF_DAYS} días`,
      }
    }

    const roleIds = warehouseItemExpiringInNDaysNotificationRoles.map((r) => r.id)
    const users = await userRepository.listByRoles(roleIds)

    for (const item of warehouseInventoryItems) {
      const guideNumber =
        item.entryDispatchGuideItem?.entryDispatchGuide?.guideNumber ?? 'desconocido'

      const skuCode = item.SKU?.code ?? 'SKU desconocido'
      const skuGloss = item.SKU?.internalSkuDetail?.gloss ?? 'glosa desconocida'
      const dueDate = item.dueDate?.split('T')[0] ?? 'sin fecha'

      const title = 'Producto próximo a vencer'
      const content = `El producto ${skuGloss} con código ${skuCode} (guía ${guideNumber}) vence el ${formatDateToDDMMYYYY(dueDate)}.`

      for (const user of users) {
        notificationsToCreate.push({
          userId: user.id,
          title,
          content,
          status: NotificationStatus.SENT,
        })
      }
    }

    const notificationChunks = chunkArray(notificationsToCreate, NOTIFICATION_BATCH_SIZE)

    for (const chunk of notificationChunks) {
      await notificationsRepository.createMany(chunk)
    }

    return {
      success: true,
      message: 'Notificaciones creadas con éxito',
    }
  })
}
