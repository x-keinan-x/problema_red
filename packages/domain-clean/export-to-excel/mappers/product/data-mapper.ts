import { Product } from 'database/schema'
import { ageSegmentTranslation } from 'translations/enums/age-segment'
import { distributionChannelTranslation } from 'translations/enums/distribution-channel'
import { priorityTranslation } from 'translations/enums/priority'
import { sizingModelTranslation } from 'translations/enums/sizing-model'
import { unitOfMeasureTranslation } from 'translations/enums/unit-of-measure'

export const productDataMapper = (product: Product) => {
  return {
    ...product,
    unitOfMeasure: product.unitOfMeasure ? unitOfMeasureTranslation[product.unitOfMeasure] : null,
    priority: product.priority ? priorityTranslation[product.priority] : null,
    channels:
      product.channels?.map((channel) => distributionChannelTranslation[channel]).join(', ') ||
      null,
    ageSegments:
      product.ageSegments?.map((segment) => ageSegmentTranslation[segment]).join(', ') || null,
    sizingModel: product.sizingModel ? sizingModelTranslation[product.sizingModel] : null,
    applyBasket: product.applyBasket ? 'Sí' : 'No',
    appliesSnack: product.appliesSnack ? 'Sí' : 'No',
    requiresSize: product.requiresSize ? 'Sí' : 'No',
    isUnit: product.isUnit ? 'Sí' : 'No',
    isShared: product.isShared ? 'Sí' : 'No',
    isActive: product.isActive ? 'Sí' : 'No',
  }
}
