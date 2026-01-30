import { FamilyRepository } from 'database';
import { FamilyUpdate } from 'database/schema';

import { Family } from '../family.entity';

export const updateFamilyUseCase = async (params: FamilyUpdate): Promise<Family> => {
  const familyRepository = new FamilyRepository()
  
  return familyRepository.update(params)
}
