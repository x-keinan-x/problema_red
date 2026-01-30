import { FamilyRepository } from 'database/repositories';

import { Family } from '../family.entity';

export const listFamiliesUseCase = async (params: {
  limit?: number
  offset?: number
  filters?: {
    name?: string
    isFood?: boolean
    isActive?: boolean
  }
}): Promise<Family[]> => {
  const familyRepository = new FamilyRepository()
  
  return familyRepository.list(params)
}
