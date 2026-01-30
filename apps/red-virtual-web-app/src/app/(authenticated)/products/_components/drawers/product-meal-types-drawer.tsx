'use client'

import { MealType } from 'domain-clean/enums'
import { Utensils, X } from 'lucide-react'
import { useRouter } from 'next/navigation'
import React, { useMemo, useState, useTransition } from 'react'
import { capitalizeSentence } from 'string/formatters/capitalize-sentence'
import { MealTypeTranslation } from 'translations'

import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  H1,
  DrawerClose,
  Button,
  useAlertContext,
  Checkbox,
} from 'ui'

import { updateProductFoodCategoryMealLinksAction } from '../../_actions/update-product-food-category-meal-links.action'
import { useGetProductDetailFetcher } from '../../_fetchers/get-product-detail.fetcher'
import { useListFoodCategoriesByMealType } from '../../_fetchers/use-list-food-categories-by-meal-type.fetcher'
import { useListProductFoodCategoryMealLinks } from '../../_fetchers/use-list-product-food-category-meal-links.fetcher'
import { groupCategoriesByMealType } from '../../_utils/group-categories-by-meal-type.util'

interface ProductMealTypesDrawerProps {
  title: string
  open: boolean
  onOpenChange: (open: boolean) => void
  productId: string | null
}

const allMealTypes: MealType[] = Object.values(MealType)

export const ProductMealTypesDrawer = ({
  title,
  open,
  onOpenChange,
  productId,
}: ProductMealTypesDrawerProps) => {
  const router = useRouter()
  const { showSuccess, showError } = useAlertContext()
  const [isPending, startTransition] = useTransition()

  const { data: product, isLoading: isLoadingProduct } = useGetProductDetailFetcher({
    productId: productId || '',
  })
  const { data: catalog, isLoading: isLoadingCatalog } = useListFoodCategoriesByMealType()
  const { data: productLinks, isLoading: isLoadingLinks } = useListProductFoodCategoryMealLinks(
    productId || undefined,
  )

  const categoriesByMealType = useMemo(() => groupCategoriesByMealType(catalog), [catalog])

  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set())

  React.useEffect(() => {
    if (!productLinks) return
    setSelectedIds(new Set(productLinks.map((l) => l.foodCategoryMealTypeTupleId)))
  }, [productLinks])

  const handleSave = async () => {
    if (!productId) return

    startTransition(async () => {
      const result = await updateProductFoodCategoryMealLinksAction({
        productId,
        foodCategoryMealTypeTupleIds: Array.from(selectedIds),
      })

      if (result.success) {
        showSuccess('Asociaciones actualizadas', result.message)
        router.refresh()
        onOpenChange(false)
      } else {
        showError('Error', result.message)
      }
    })
  }

  const renderContent = () => {
    if (isLoadingProduct || isLoadingCatalog || isLoadingLinks) {
      return (
        <div className="flex h-32 items-center justify-center">
          <div className="size-8 animate-spin rounded-full border-b-2 border-gray-900"></div>
        </div>
      )
    }

    if (!product) {
      return <div className="text-center text-gray-500">Producto no encontrado</div>
    }

    if (!catalog || catalog.length === 0) {
      return <div className="text-center text-gray-500">No hay categorías disponibles</div>
    }

    return (
      <div className="space-y-8">
        <div className="rounded-lg border bg-white p-4">
          <h3 className="mb-4 font-medium">Selección Categoría</h3>
          <div className="space-y-6">
            {allMealTypes.map((mt) => (
              <div key={mt} className="space-y-2">
                <div className="mb-2 font-semibold text-foreground md:mb-3 lg:mb-4">
                  {MealTypeTranslation[mt]}
                </div>
                <div className="grid grid-cols-1 gap-y-2 pl-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                  {categoriesByMealType[mt].map((item) => (
                    <label
                      key={item.id}
                      className="flex cursor-pointer items-center gap-2 text-sm hover:opacity-80"
                    >
                      <Checkbox
                        checked={selectedIds.has(item.id)}
                        onCheckedChange={(checked) => {
                          setSelectedIds((prev) => {
                            const next = new Set(prev)
                            if (checked) next.add(item.id)
                            else next.delete(item.id)

                            return next
                          })
                        }}
                        aria-label={`Seleccionar ${item.name}`}
                      />
                      <span className="truncate text-foreground">
                        {capitalizeSentence(item.name)}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="flex justify-end">
          <Button variant="primary" onClick={handleSave} disabled={isPending} loading={isPending}>
            Guardar
          </Button>
        </div>
      </div>
    )
  }

  return (
    <Drawer direction="right" open={open} onOpenChange={onOpenChange}>
      <DrawerContent className="h-screen gap-4 overflow-y-auto overflow-x-hidden rounded-l-xl px-5 pb-14 pt-5">
        <DrawerHeader>
          <div className="flex flex-row justify-between">
            <div className="flex flex-row items-center gap-2">
              <Utensils size={20} />
              <H1 className="text-lg font-semibold">{title}</H1>
            </div>
            <DrawerClose asChild>
              <Button variant="link">
                <X size={20} />
              </Button>
            </DrawerClose>
          </div>
        </DrawerHeader>
        {renderContent()}
      </DrawerContent>
    </Drawer>
  )
}
