import { IncomingSku } from 'domain-clean/incoming-sku/incoming-sku.entity'

export const mapIncomingSkusToColumnData = (incomingSkus: IncomingSku[]) => {
  return incomingSkus.map((incomingSku) => ({
    id: incomingSku.id,
    displayId: incomingSku.displayId,
    offerorId: incomingSku.offeror?.id ?? '',
    offerorName: incomingSku.offeror?.name ?? '-',
    offerorSkuCode: incomingSku.offerorSkuCode ?? 0,
    skuGloss: incomingSku.skuGloss ?? '-',
    skuBrand: incomingSku.skuBrand ?? '-',
  }))
}
