import {
  FamilyRepository,
  ProductRepository,
  InternalSkuRepository,
  ProductDescriptionRepository,
  FoodCategoryMealTypeTupleToProductsRepository,
  OfferorSkuRepository,
  InternalSkuDetailRepository,
  unitOfWork,
} from 'database'

type SoftDeleteFamilyParams = {
  id: string
  deletedBy: string
  deletedReason?: string | null
}

type SoftDeleteFamilyResult = {
  familyDeleted: boolean
  productsDeleted: number
  internalSkusDeleted: number
  productDescriptionsDeleted: number
  foodCategoryMealTypeTupleToProductsDeleted: number
  offerorSkusDeleted: number
  internalSkuDetailsDeleted: number
}

export const softDeleteFamilyUseCase = async (
  params: SoftDeleteFamilyParams,
): Promise<SoftDeleteFamilyResult> => {
  const familyRepository = new FamilyRepository()
  const productRepository = new ProductRepository()
  const internalSkuRepository = new InternalSkuRepository()
  const internalSkuDetailRepository = new InternalSkuDetailRepository()
  const productDescriptionRepository = new ProductDescriptionRepository()
  const foodCategoryMealTypeTupleToProductsRepository =
    new FoodCategoryMealTypeTupleToProductsRepository()
  const offerorSkuRepository = new OfferorSkuRepository()

  const family = await familyRepository.getById(params.id)

  if (!family) {
    throw new Error(`Family with id ${params.id} not found`)
  }

  if (family.deletedAt) {
    throw new Error(`Family ${params.id} is already deleted`)
  }

  const summary: SoftDeleteFamilyResult = {
    familyDeleted: false,
    productsDeleted: 0,
    internalSkusDeleted: 0,
    productDescriptionsDeleted: 0,
    foodCategoryMealTypeTupleToProductsDeleted: 0,
    offerorSkusDeleted: 0,
    internalSkuDetailsDeleted: 0,
  }

  await unitOfWork.startTransaction(async (tx) => {
    familyRepository.setContext(tx)
    productRepository.setContext(tx)
    internalSkuRepository.setContext(tx)
    productDescriptionRepository.setContext(tx)
    foodCategoryMealTypeTupleToProductsRepository.setContext(tx)
    offerorSkuRepository.setContext(tx)
    internalSkuDetailRepository.setContext(tx)

    const deleteData = {
      deletedBy: params.deletedBy,
      deletedReason: params.deletedReason ?? null,
    }

    const productIds = await productRepository.getIdsByFamilyId(params.id)

    if (productIds.length > 0) {
      const internalSkuIds = await internalSkuRepository.getIdsByProductIds(productIds)

      if (internalSkuIds.length > 0) {
        const offerorSkuIds = await offerorSkuRepository.getIdsByInternalSkuIds(internalSkuIds)

        const internalSkuDetailIds =
          await internalSkuDetailRepository.getIdsByInternalSkuIds(offerorSkuIds)

        const deletedInternalSkuDetails = await internalSkuDetailRepository.softDeleteMany(
          internalSkuDetailIds,
          {
            ...deleteData,
            deletedReason: `Cascade delete from family ${params.id}: ${params.deletedReason || 'Family deleted'}`,
          },
        )
        summary.internalSkuDetailsDeleted = deletedInternalSkuDetails
        if (
          internalSkuDetailIds.length > 0 &&
          deletedInternalSkuDetails !== internalSkuDetailIds.length
        ) {
          throw new Error('Inconsistent deletion: not all offeror SKU details were soft-deleted')
        }

        if (offerorSkuIds.length > 0) {
          const deletedOfferorSkus = await offerorSkuRepository.softDeleteMany(offerorSkuIds, {
            ...deleteData,
            deletedReason: `Cascade delete from family ${params.id}: ${params.deletedReason || 'Family deleted'}`,
          })
          summary.offerorSkusDeleted = deletedOfferorSkus
          if (offerorSkuIds.length > 0 && deletedOfferorSkus !== offerorSkuIds.length) {
            throw new Error('Inconsistent deletion: not all offeror SKUs were soft-deleted')
          }
        }

        const deletedInternalSkus = await internalSkuRepository.softDeleteMany(internalSkuIds, {
          ...deleteData,
          deletedReason: `Cascade delete from family ${params.id}: ${params.deletedReason || 'Family deleted'}`,
        })
        summary.internalSkusDeleted = deletedInternalSkus
        if (internalSkuIds.length > 0 && deletedInternalSkus !== internalSkuIds.length) {
          throw new Error('Inconsistent deletion: not all internal SKUs were soft-deleted')
        }
      }

      const productDescriptionIds =
        await productDescriptionRepository.getIdsByProductIds(productIds)
      const deletedProductDescriptions = await productDescriptionRepository.softDeleteMany(
        productDescriptionIds,
        {
          ...deleteData,
          deletedReason: `Cascade delete from family ${params.id}: ${params.deletedReason || 'Family deleted'}`,
        },
      )
      summary.productDescriptionsDeleted = deletedProductDescriptions
      if (
        productDescriptionIds.length > 0 &&
        deletedProductDescriptions !== productDescriptionIds.length
      ) {
        throw new Error('Inconsistent deletion: not all product descriptions were soft-deleted')
      }

      const foodCategoryMealTypeToProductIds =
        await foodCategoryMealTypeTupleToProductsRepository.getIdsByProductIds(productIds)
      const deletedFoodCategoryMealTypeTupleToProducts =
        await foodCategoryMealTypeTupleToProductsRepository.softDeleteMany(
          foodCategoryMealTypeToProductIds,
          {
            ...deleteData,
            deletedReason: `Cascade delete from family ${params.id}: ${params.deletedReason || 'Family deleted'}`,
          },
        )
      summary.foodCategoryMealTypeTupleToProductsDeleted =
        deletedFoodCategoryMealTypeTupleToProducts
      if (
        foodCategoryMealTypeToProductIds.length > 0 &&
        deletedFoodCategoryMealTypeTupleToProducts !== foodCategoryMealTypeToProductIds.length
      ) {
        throw new Error('Inconsistent deletion: not all category-mealType links were soft-deleted')
      }

      const deletedProducts = await productRepository.softDeleteMany(productIds, {
        ...deleteData,
        deletedReason: `Cascade delete from family ${params.id}: ${params.deletedReason || 'Family deleted'}`,
      })
      summary.productsDeleted = deletedProducts
      if (productIds.length > 0 && deletedProducts !== productIds.length) {
        throw new Error('Inconsistent deletion: not all products were soft-deleted')
      }
    }

    const familyDeleted = await familyRepository.softDelete(params.id, deleteData)
    summary.familyDeleted = familyDeleted
  })

  return summary
}
