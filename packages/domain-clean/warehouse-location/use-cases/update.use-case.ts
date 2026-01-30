import { WarehouseLocationRepository } from 'database'

export interface UpdateWarehouseLocationUseCaseParams {
  id: string
  name: string
  abbreviation: string
  isActive: boolean
}

export const updateWarehouseLocationUseCase = async (
  params: UpdateWarehouseLocationUseCaseParams,
) => {
  const warehouseLocationRepository = new WarehouseLocationRepository()

  const warehouseLocation = await warehouseLocationRepository.update({
    id: params.id,
    name: params.name,
    abbreviation: params.abbreviation,
    isActive: params.isActive,
  })

  return warehouseLocation
}
