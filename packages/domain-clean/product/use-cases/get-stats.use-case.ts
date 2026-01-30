import { ProductRepository } from 'database/repositories'
import { AgeSegment, DistributionChannel, FamilyType, Priority } from 'domain-clean/enums'

import { Product } from '../product.entity'

export type ProductStats = {
  totalProducts: number
  foodProducts: number
  nonFoodProducts: number
  foodPercentage: number
  nonFoodPercentage: number
  recentlyEdited: number
  highPriority: number
}

const calculateStats = (products: Product[]): ProductStats => {
  const totalProducts = products.length

  if (totalProducts === 0) {
    return {
      totalProducts: 0,
      foodProducts: 0,
      nonFoodProducts: 0,
      foodPercentage: 0,
      nonFoodPercentage: 0,
      recentlyEdited: 0,
      highPriority: 0,
    }
  }

  const foodProducts = products.filter(product => product.family?.isFood === true).length
  const nonFoodProducts = totalProducts - foodProducts
  const foodPercentage = Math.round((foodProducts / totalProducts) * 100)
  const nonFoodPercentage = Math.round((nonFoodProducts / totalProducts) * 100)

  const sevenDaysAgo = new Date()
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7)

  const recentlyEdited = products.filter(product => {
    if (!product.updatedAt) return false
    const updatedDate = new Date(product.updatedAt)

    return updatedDate >= sevenDaysAgo
  }).length

  const highPriority = products.filter(product => product.priority === Priority.HIGH).length

  return {
    totalProducts,
    foodProducts,
    nonFoodProducts,
    foodPercentage,
    nonFoodPercentage,
    recentlyEdited,
    highPriority,
  }
}

export const getProductsStatsUseCase = async (params: {
  filters?: {
    name?: string
    familyId?: string | string[]
    priority?: Priority | Priority[]
    channels?: DistributionChannel[]
    familyType?: FamilyType
    isUnit?: boolean
    applyBasket?: boolean
    ageSegments?: AgeSegment[]
    isActive?: boolean
  }
}) => {
  const productRepository = new ProductRepository()

  const products = await productRepository.list({
    ...params,
    includeRelations: {
      family: true,
    },
  })

  return calculateStats(products)
}


