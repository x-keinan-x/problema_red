import { InternalSku } from 'domain-clean/internal-sku/internal-sku.entity.js'

import { CreateInternalSkuSchema } from '../_components/forms/create-internal-sku-schema.js'

export const mapInternalSkuToForm = (sku: InternalSku): Partial<CreateInternalSkuSchema> => {
  return {
    productId: sku.productId ?? '',
    code: sku.code ?? '',

    gloss: sku.internalSkuDetail?.gloss ?? '',
    certificateGloss: sku.internalSkuDetail?.certificateGloss ?? '',
    volumeWeight: sku.internalSkuDetail?.volumeWeight ?? 0,
    measurementUnit: sku.internalSkuDetail?.measurementUnit,

    retirementNormDays: sku.internalSkuDetail?.retirementNormDays ?? null,

    appliesCenterBasket: sku.internalSkuDetail?.appliesCenterBasket ?? false,
    appliesNoBasket: sku.internalSkuDetail?.appliesNoBasket ?? false,
    appliesCollation: sku.internalSkuDetail?.appliesCollation ?? false,

    inventoryLocation: sku.internalSkuDetail?.inventoryLocation ?? undefined,
    inventorySubLocation: sku.internalSkuDetail?.inventorySubLocation ?? undefined,

    // TODO
    seals: undefined,
  }
}
