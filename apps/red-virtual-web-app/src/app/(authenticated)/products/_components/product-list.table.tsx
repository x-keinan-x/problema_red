'use client'

import { ExportToExcelButton } from '@shared-components/export-to-excel-button'
import { ExportableEntity, FamilyType } from 'domain-clean/enums'
import { Plus } from 'lucide-react'
import { useRouter } from 'next/navigation'
import React, { FC, useState } from 'react'
import {
  distributionChannelTranslation,
  priorityTranslation,
  ageSegmentTranslation,
} from 'translations'

import {
  Button,
  DataTable,
  mapColumns,
  SubHeader,
  useFilters,
  ConfirmDeleteDialog,
  useAlertContext,
} from 'ui'
import CustomPagination from 'ui/components/data-table/custom-pagination'

import { softDeleteProductAction } from '../_actions/soft-delete-product.action'
import { useGetProductDetailFetcher } from '../_fetchers/get-product-detail.fetcher'
import { ColumnFilter } from '../../_components/filters/column-filter'
import { DropDownFilter } from '../../_components/filters/dropdown-filter'
import { SearchBar } from '../../_components/filters/search-filter'
import { useGetComplementaryGroupsListFetcher } from '../../_fetchers/use-get-complementary-groups-list.fetcher'
import { useGetDescriptionsListFetcher } from '../../_fetchers/use-get-descriptions-list.fetcher'
import { useGetSubstituteGroupsListFetcher } from '../../_fetchers/use-get-substitute-groups-list.fetcher'
import { CreateProductDrawer } from './drawers/create-product-drawer'
import { EditProductDrawer } from './drawers/edit-product-drawer'
import { ProductHistoryDrawer } from './drawers/product-history-drawer'
import { ProductInfoDrawer } from './drawers/product-info-drawer'
import { ProductMealTypesDrawer } from './drawers/product-meal-types-drawer'
import { getProductColumns, ProductColumns } from './product-list.columns'

interface ProductListTableProps {
  data: ProductColumns[]
  families: { id: string; name: string; isFood: boolean }[]
  pagination: {
    currentPage: number
    totalCount: number
    pageSize: number
  }
}

const ProductListTable: FC<ProductListTableProps> = ({ data, pagination, families }) => {
  const [isCreateDrawerOpen, setIsCreateDrawerOpen] = React.useState<boolean>(false)
  const [productToEdit, setProductToEdit] = useState<string | null>(null)
  const [productToInfo, setProductToInfo] = useState<string | null>(null)
  const [productToMealTypes, setProductToMealTypes] = useState<string | null>(null)
  const [productToHistory, setProductToHistory] = useState<string | null>(null)
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [productToDelete, setProductToDelete] = useState<ProductColumns | null>(null)
  const { showSuccess, showError } = useAlertContext()
  const router = useRouter()

  const { data: productDetail } = useGetProductDetailFetcher({
    productId: productToEdit,
  })
  const { data: descriptions } = useGetDescriptionsListFetcher()
  const descriptionOptions = descriptions?.map((d) => ({ id: d.id, name: d.label })) || []
  const { data: complementaryGroups } = useGetComplementaryGroupsListFetcher()
  const complementaryGroupOptions =
    complementaryGroups?.map((g) => ({ id: g.id, name: g.name })) || []
  const { data: substituteGroups } = useGetSubstituteGroupsListFetcher()
  const substituteGroupOptions = substituteGroups?.map((g) => ({ id: g.id, name: g.name })) || []

  function showCreateProductDrawer() {
    setIsCreateDrawerOpen(true)
  }

  function showEditProductDrawer(productId: string) {
    setProductToEdit(productId)
  }

  function showMealTypesDrawer(productId: string) {
    setProductToMealTypes(productId)
  }

  function showInfoDrawer(productId: string) {
    setProductToInfo(productId)
  }

  function showHistoryDrawer(productId: string) {
    setProductToHistory(productId)
  }

  function handleDeleteProduct(productId: string) {
    const product = data.find((p) => p.id === productId)
    if (product) {
      setProductToDelete(product)
      setDeleteDialogOpen(true)
    }
  }

  async function confirmDelete(deletedReason?: string) {
    if (!productToDelete) return

    const result = await softDeleteProductAction(productToDelete.id, deletedReason)

    if (result.success) {
      showSuccess(
        'Producto eliminado',
        `El producto "${productToDelete.name}" ha sido eliminado exitosamente`,
      )
      setDeleteDialogOpen(false)
      setProductToDelete(null)
      router.refresh()
    } else {
      showError('Error al eliminar producto', result.message)
    }
  }

  const { getFilter } = useFilters()
  const mappedColumns = mapColumns(
    getProductColumns(
      showEditProductDrawer,
      showMealTypesDrawer,
      showInfoDrawer,
      showHistoryDrawer,
      handleDeleteProduct,
    ),
  )

  const cols = getFilter('hiddenCols')
  const hiddenCols = cols ? cols.split(',').map((c) => c.trim()) : []

  // Prepare filter data
  const distributionChannels = Object.entries(distributionChannelTranslation).map(
    ([id, value]) => ({
      id,
      value: value as string,
    }),
  )

  const priorities = Object.entries(priorityTranslation).map(([id, value]) => ({
    id,
    value: value as string,
  }))

  // Prepare families filter data from plain objects
  const familiesFilterData = families.map((family) => ({ id: family.id, value: family.name }))

  const familyTypeOptions = [
    { id: FamilyType.FOOD, value: 'Alimentos' },
    { id: FamilyType.NON_FOOD, value: 'No Alimentos' },
  ]

  // Boolean filter options
  const isUnitOptions = [
    { id: 'true', value: 'Sí' },
    { id: 'false', value: 'No' },
  ]

  const applyBasketOptions = [
    { id: 'true', value: 'Sí' },
    { id: 'false', value: 'No' },
  ]

  // Include deleted products filter
  // const includeDeletedOptions = [
  //   { id: 'false', value: 'Solo activos' },
  //   { id: 'true', value: 'Incluir eliminados' },
  // ]

  // Age segments filter data
  const ageSegmentsOptions = Object.entries(ageSegmentTranslation).map(([id, value]) => ({
    id,
    value: value as string,
  }))

  return (
    <div className="flex flex-col gap-4">
      <div>
        <div className="flex items-center justify-between py-6 pl-6">
          <SubHeader title="Listado de Productos" />
          <div className="flex gap-2">
            <ExportToExcelButton entity={ExportableEntity.PRODUCTS} />
            <Button variant="primary" icon={<Plus />} onClick={showCreateProductDrawer}>
              Agregar
            </Button>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex flex-wrap gap-2">
          <SearchBar className="w-[240px]" />
          <DropDownFilter
            title="Canal"
            dropDownValues={distributionChannels}
            filterName="distributionChannels"
          />
          <DropDownFilter title="Prioridad" dropDownValues={priorities} filterName="priorities" />
          <DropDownFilter
            title="Familia"
            dropDownValues={familiesFilterData}
            filterName="families"
            searchBar
          />
          <DropDownFilter
            title="Tipo Familia"
            dropDownValues={familyTypeOptions}
            filterName="familyType"
          />
          <DropDownFilter title="Es Unidad" dropDownValues={isUnitOptions} filterName="isUnit" />
          <DropDownFilter
            title="Canasta"
            dropDownValues={applyBasketOptions}
            filterName="applyBasket"
          />
          <DropDownFilter
            title="Edades"
            dropDownValues={ageSegmentsOptions}
            filterName="ageSegments"
          />
          {/* <DropDownFilter
            title="Estado"
            dropDownValues={includeDeletedOptions}
            filterName="includeDeleted"
          /> */}
        </div>
        <div className="flex justify-end lg:justify-start">
          <ColumnFilter columns={mappedColumns} />
        </div>
      </div>
      <div className="overflow-x-auto">
        <DataTable<ProductColumns, unknown>
          columns={getProductColumns(
            showEditProductDrawer,
            showMealTypesDrawer,
            showInfoDrawer,
            showHistoryDrawer,
            handleDeleteProduct,
          )}
          data={data}
          page={pagination.currentPage}
          pageSize={pagination.pageSize}
          total={pagination.totalCount}
          loading={false}
          hiddenColumns={hiddenCols}
          hidePagination
        />
      </div>
      <CustomPagination {...pagination} />

      <CreateProductDrawer
        title="Agregar Producto"
        open={isCreateDrawerOpen}
        onOpenChange={setIsCreateDrawerOpen}
        families={families}
        descriptionOptions={descriptionOptions}
        complementaryGroupOptions={complementaryGroupOptions}
        substituteGroupOptions={substituteGroupOptions}
      />

      {/* Edit Product Drawer */}
      {productDetail && (
        <EditProductDrawer
          title="Editar Producto"
          open={!!productToEdit}
          onOpenChange={(open) => {
            if (!open) setProductToEdit(null)
          }}
          families={families}
          descriptionOptions={descriptionOptions}
          complementaryGroupOptions={complementaryGroupOptions}
          substituteGroupOptions={substituteGroupOptions}
          product={productDetail}
        />
      )}

      {/* Product Info Drawer */}
      <ProductInfoDrawer
        title="Información Producto"
        open={!!productToInfo}
        onOpenChange={(open) => {
          if (!open) {
            setProductToInfo(null)
          }
        }}
        productId={productToInfo}
      />

      {/* Product Meal Types Drawer */}
      <ProductMealTypesDrawer
        title="Selección Categoría"
        open={!!productToMealTypes}
        onOpenChange={(open) => {
          if (!open) setProductToMealTypes(null)
        }}
        productId={productToMealTypes}
      />

      <ProductHistoryDrawer
        title="Histórico"
        open={!!productToHistory}
        onOpenChange={(open) => {
          if (!open) setProductToHistory(null)
        }}
        productId={productToHistory!}
        productName={data.find((p) => p.id === productToHistory)?.name}
      />

      {/* Delete confirmation dialog */}
      <ConfirmDeleteDialog
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        itemName={productToDelete?.name}
        onConfirm={confirmDelete}
        deletedReasonPlaceholder="Ej: Producto descontinuado, error en datos..."
      />
    </div>
  )
}

export default ProductListTable
