import { 
  CenterConsumptionGuideRepository,
  CenterInventoryItemRepository,
  unitOfWork
} from 'database'

export const processConsumptionGuidesUseCase = async () => {
  return await unitOfWork.startTransaction(async (tx) => {
    const consumptionGuideRepository = new CenterConsumptionGuideRepository()
    const centerInventoryItemRepository = new CenterInventoryItemRepository()

    consumptionGuideRepository.setContext(tx)
    centerInventoryItemRepository.setContext(tx)

    const today = new Date()
    const todayDateString = today.toISOString().split('T')[0]

    const todayConsumptionGuides = await consumptionGuideRepository.listByDate({
      date: todayDateString
    })

    const results = {
      processedDate: todayDateString,
      totalGuides: todayConsumptionGuides.length,
      processedGuides: 0,
      updatedInventoryItems: 0,
      errors: [] as Array<{
        guideId: string
        error: string
      }>
    }

    const processGuidePromises = todayConsumptionGuides.map(async (guide) => {
      const matchingInventoryItem = await centerInventoryItemRepository.findByWarehouseInventoryItemIdAndDueDate(
        guide.centerId,
        guide.warehouseInventoryItemId,
        guide.dueDate
      )

      if (matchingInventoryItem) {
        const newStock = Math.max(0, matchingInventoryItem.stock - guide.discount)

        await centerInventoryItemRepository.update({
          id: matchingInventoryItem.id,
          stock: newStock,
        })

        return {
          type: 'success' as const,
          guideId: guide.id,
          inventoryItemId: matchingInventoryItem.id
        }
      } else {
        return {
          type: 'error' as const,
          guideId: guide.id,
          error: 'No se encontró item de inventario con SKU y dueDate coincidentes'
        }
      }
    })

    const processResults = await Promise.all(processGuidePromises)

    processResults.forEach((result) => {
      if (result.type === 'success') {
        results.processedGuides++
        results.updatedInventoryItems++
      } else {
        results.errors.push({
          guideId: result.guideId,
          error: result.error
        })
      }
    })

    return results
  })
}
