import { WarehouseLocationRepository } from 'database'

export interface CreateWarehouseLocationUseCaseParams {
  name: string
  abbreviation: string
  isActive: boolean
}

export const createWarehouseLocationUseCase = async (
  params: CreateWarehouseLocationUseCaseParams,
) => {
  const warehouseLocationRepository = new WarehouseLocationRepository()

  const warehouseLocation = await warehouseLocationRepository.create({
    name: params.name,
    abbreviation: params.abbreviation,
    isActive: params.isActive,
  })

  return warehouseLocation
}
