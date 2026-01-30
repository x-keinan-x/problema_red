import { ProductRepository } from 'database/repositories'

type SoftDeleteProductParams = {
  id: string
  deletedBy: string
  deletedReason?: string | null
}

export const softDeleteProductUseCase = async (params: SoftDeleteProductParams) => {
  const productRepository = new ProductRepository()

  const deleted = await productRepository.softDelete(params.id, {
    deletedBy: params.deletedBy,
    deletedReason: params.deletedReason,
  })

  return deleted
}
