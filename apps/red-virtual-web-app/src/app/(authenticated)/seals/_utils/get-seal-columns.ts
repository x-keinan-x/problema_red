import { SealWithRelationsData } from 'database'

import { SealColumns } from '../_components/seal-list.columns'

export const getSealColumns = (seals: SealWithRelationsData[]): SealColumns[] => {
  return seals.map((seal) => {
    return {
      id: seal.id,
      displayId: seal.displayId,
      gloss: seal.gloss ?? '-',
      sealToInternalSkuCount: seal.sealToInternalSkuCount ?? 0,
    }
  })
}
