import { WarehouseSublocationRepository } from 'database'

export interface UpdateWarehouseSublocationUseCaseParams {
  id: string
  name?: string
  abbreviation?: string
  isActive?: boolean
}

export const updateWarehouseSublocationUseCase = async (
  params: UpdateWarehouseSublocationUseCaseParams,
) => {
  const warehouseSublocationRepository = new WarehouseSublocationRepository()

  const warehouseSublocation = await warehouseSublocationRepository.update(params)

  return warehouseSublocation
}
