import { WarehouseSublocationRepository } from 'database'

export interface CreateWarehouseSublocationUseCaseParams {
  name: string
  abbreviation: string
  isActive: boolean
  warehouseLocationId?: string
}

export const createWarehouseSublocationUseCase = async (
  params: CreateWarehouseSublocationUseCaseParams,
) => {
  if (!params.warehouseLocationId) {
    throw new Error('Warehouse location ID is required')
  }

  const warehouseSublocationRepository = new WarehouseSublocationRepository()

  const warehouseSublocation = await warehouseSublocationRepository.create({
    name: params.name,
    abbreviation: params.abbreviation,
    isActive: params.isActive,
    warehouseLocationId: params.warehouseLocationId,
  })

  return warehouseSublocation
}
