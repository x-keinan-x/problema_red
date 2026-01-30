import { unitOfWork } from 'database'
import {
  InternalSkuDetailRepository,
  InternalSkuRepository,
  SealToInternalSkuRepository,
} from 'database/repositories'
import { InternalSkuDetailInput, InternalSkuUpdate } from 'database/schema'

export const updateInternalSkuUseCase = async (params: {
  internalSkuDetail: Omit<InternalSkuDetailInput, 'internalSkuId'>
  internalSku: InternalSkuUpdate
  seals?: string[]
}) => {
  return await unitOfWork.startTransaction(async (tx) => {
    const { internalSku, internalSkuDetail, seals } = params

    const internalSkuRepository = new InternalSkuRepository()
    const internalSkuDetailRepository = new InternalSkuDetailRepository()
    const sealToInternalSkuRepository = new SealToInternalSkuRepository()

    internalSkuRepository.setContext(tx)
    internalSkuDetailRepository.setContext(tx)
    sealToInternalSkuRepository.setContext(tx)

    const updatedInternalSku = await internalSkuRepository.update(internalSku)
    const updatedInternalSkuDetail = await internalSkuDetailRepository.update({
      ...internalSkuDetail,
      internalSkuId: updatedInternalSku.id,
    })

    if (seals && seals.length > 0) {
      const sealsToInternalSkus = seals.map((sealId) => ({
        sealId,
        internalSkuDetailId: updatedInternalSkuDetail.id,
      }))

      await sealToInternalSkuRepository.updateMany(sealsToInternalSkus)
    }

    return updatedInternalSkuDetail
  })
}
