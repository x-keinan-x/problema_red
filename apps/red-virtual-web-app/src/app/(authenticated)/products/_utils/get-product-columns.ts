import { Product } from 'domain-clean/product/product.entity'
import { calculateProductCounts } from 'domain-clean/product/utils/product-calculations'

import { ProductColumns } from '../_components/product-list.columns'

export const getProductColumns = (products: Product[]): ProductColumns[] => {
  return products.map((product) => {
    const counts = calculateProductCounts(product)

    return {
      id: product.id,
      name: product.name ?? '-',
      familyName: product.family?.name ?? '-',
      rationsPerThousand: product.rationsPerThousand ?? 0,
      dailyLimit: product.dailyLimit,
      unitOfMeasure: product.unitOfMeasure,
      priority: product.priority,
      mealTypesCount: counts.mealTypesCount,
      skusCount: counts.skusCount,
      recoveryRate: product.recoveryRate ?? product.family?.recoveryRate ?? 0,
      updatedAt: product.updatedAt ?? '',
      updatedBy: product.deletedBy ?? 'Sistema',
    }
  })
}
