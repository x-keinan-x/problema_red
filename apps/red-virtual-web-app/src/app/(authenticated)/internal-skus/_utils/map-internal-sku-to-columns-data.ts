import { InternalSku } from 'domain-clean/internal-sku/internal-sku.entity'

export function mapInternalSkuToColumnsData(internalSkus: InternalSku[]) {
  return internalSkus.map((sku) => ({
    id: sku.id,
    internalSkuDetailId: sku.internalSkuDetail?.id || '',
    code: sku.code || '-',
    productName: sku.product?.name || '-',
    gloss: sku.internalSkuDetail?.gloss || '-',
    certificateGloss: sku.internalSkuDetail?.certificateGloss || '-',
    volumeWeight: String(sku.internalSkuDetail?.volumeWeight ?? '-'),
    isActive: sku.isActive,
    packagingCount: String(2),
    appliesCenterBasket: sku.internalSkuDetail?.appliesCenterBasket ?? false,
    appliesCollation: sku.internalSkuDetail?.appliesCollation ?? false,
  }))
}
