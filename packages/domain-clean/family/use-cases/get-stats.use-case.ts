import { FamilyRepository } from 'database/repositories'

import { Family } from '../family.entity'

export type FamilyStats = {
  totalFamilies: number
  foodFamilies: number
  nonFoodFamilies: number
  foodPercentage: number
  nonFoodPercentage: number
}

const calculateStats = (families: Family[]): FamilyStats => {
  const totalFamilies = families.length

  if (totalFamilies === 0) {
    return {
      totalFamilies: 0,
      foodFamilies: 0,
      nonFoodFamilies: 0,
      foodPercentage: 0,
      nonFoodPercentage: 0,
    }
  }

  const foodFamilies = families.filter(family => family.isFood === true).length
  const nonFoodFamilies = totalFamilies - foodFamilies
  const foodPercentage = Math.round((foodFamilies / totalFamilies) * 100)
  const nonFoodPercentage = 100 - foodPercentage

  return {
    totalFamilies,
    foodFamilies,
    nonFoodFamilies,
    foodPercentage,
    nonFoodPercentage,
  }
}

export const getFamiliesStatsUseCase = async () => {
  const familyRepository = new FamilyRepository()

  const families = await familyRepository.list({
    includeRelations: {
      products: false,
    },
  })

  return calculateStats(families)
}
