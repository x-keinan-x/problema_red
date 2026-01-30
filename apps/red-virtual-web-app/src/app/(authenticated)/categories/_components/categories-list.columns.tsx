import { FoodCategory, MealType } from 'domain-clean/enums'
import { FoodCategoryTranslation, MealTypeTranslation } from 'translations'

import { DataTableColumnDef } from 'ui'

export type CategoriesColumns = {
  id: string
  assignmentOrder: number
  mealType: MealType
  foodCategory: FoodCategory
  displayId: number
}

export const getCategoriesColumns = (): DataTableColumnDef<CategoriesColumns>[] => [
  {
    id: 'assignmentOrder',
    accessorKey: 'assignmentOrder',
    header: 'Orden',
    size: 100,
    cell: ({ getValue }) => <div>{getValue<number>()}</div>,
  },
  {
    id: 'mealType',
    accessorKey: 'mealType',
    header: 'Tipo de Comida',
    size: 100,
    cell: ({ getValue }) => {
      const mealType = getValue<MealType>()

      return <span>{MealTypeTranslation[mealType]}</span>
    },
  },
  {
    id: 'foodCategory',
    accessorKey: 'foodCategory',
    header: 'Categoría',
    size: 100,
    cell: ({ getValue }) => {
      const foodCategory = getValue<FoodCategory>()

      return <span>{FoodCategoryTranslation[foodCategory]}</span>
    },
  },
  {
    id: 'displayId',
    accessorKey: 'displayId',
    header: 'Código',
    size: 100,
    cell: ({ getValue }) => <div>{getValue<number>()}</div>,
  },
]
