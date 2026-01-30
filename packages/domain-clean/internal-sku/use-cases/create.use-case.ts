import { unitOfWork } from 'database'
import {
  InternalSkuRepository,
  InternalSkuDetailRepository,
  SealToInternalSkuRepository,
} from 'database/repositories'
import { InternalSkuDetailInput, InternalSkuInput } from 'database/schema'

export const createInternalSkuUseCase = async (params: {
  internalSkuDetail: Omit<InternalSkuDetailInput, 'internalSkuId'>
  internalSku: InternalSkuInput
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

    const createdInternalSku = await internalSkuRepository.create(internalSku)
    const createdInternalSkuDetail = await internalSkuDetailRepository.create({
      ...internalSkuDetail,
      internalSkuId: createdInternalSku.id,
    })

    if (seals && seals.length > 0) {
      const sealsToInternalSkus = seals.map((sealId) => ({
        sealId,
        internalSkuDetailId: createdInternalSkuDetail.id,
      }))

      await sealToInternalSkuRepository.createMany(sealsToInternalSkus)
    }

    return createdInternalSkuDetail
  })
}
