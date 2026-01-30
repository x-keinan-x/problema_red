import { FamilyRepository } from 'database'

import { FamilyType } from '../../enums/family-type'

export const listNonFoodFamiliesUseCase = async () => {
  const familyRepository = new FamilyRepository()
  const nonFoodFamilies = await familyRepository.list({
    filters: {
      familyType: [FamilyType.NON_FOOD],
    },
  })

  return nonFoodFamilies.map(family => ({
    id: family.id,
    name: family.name,
  }))
}
