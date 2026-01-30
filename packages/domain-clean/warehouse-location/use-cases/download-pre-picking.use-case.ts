import { WarehouseLocationRepository } from 'database'
import { formatDateToDDMMYYYY } from 'dates'
import { getCurrentUserUseCase } from 'domain-clean/user/use-cases/get-current-user.use-case'
import { createPrePickingPdf } from 'pdf-manager'

import { getPrePickingData } from '../utils/get-pre-picking-data'
import { getWarehouseLocationDetailUseCase } from './get-warehouse-location-detail.use-case'

export interface PrePicking {
  locationName: string
  withdrawalDate: string
  userName: string
  skus: {
    sublocationName: string
    productName: string
    skuCode: string
    gloss: string
    quantity: number
    divisible: number
    packagings: number
    dueDate: string
  }[]
}

export const downloadPrePickingUseCase = async (withdrawalDate: string) => {
  const warehouseLocationRepository = new WarehouseLocationRepository()

  const currentUser = await getCurrentUserUseCase()

  const warehouseLocations = await warehouseLocationRepository.list({})

  const prePicking: PrePicking[] = []

  const prePickingData = await Promise.all(
    warehouseLocations.map(async (location) => {
      const warehouseLocation = await getWarehouseLocationDetailUseCase(location.id, withdrawalDate)
      const skusCount = warehouseLocation.reduce((acc, curr) => acc + curr.warehouseInventoryItems.length, 0)
      if (skusCount > 0) {
        return getPrePickingData(location.name, withdrawalDate, currentUser.fullName, warehouseLocation)
      }
      
      return null
    })
  )

  for (const item of prePickingData) {
    if (item) prePicking.push(item)
  }

  const pdfFile = await createPrePickingPdf(prePicking, formatDateToDDMMYYYY(withdrawalDate))

  return pdfFile
}
