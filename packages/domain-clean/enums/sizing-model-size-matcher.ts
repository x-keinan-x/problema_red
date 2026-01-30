import { ClothingSize } from './size'
import { SizingModel } from './sizing-model'

export const sizingModelClothingSizeMapper: Record<SizingModel, ClothingSize[]> = {
  [SizingModel.AMERICAN]: [
    ClothingSize.XS,
    ClothingSize.S,
    ClothingSize.M,
    ClothingSize.GL,
    ClothingSize.XG,
    ClothingSize.XL,
    ClothingSize.XXG,
    ClothingSize.XXL,
  ],
}
