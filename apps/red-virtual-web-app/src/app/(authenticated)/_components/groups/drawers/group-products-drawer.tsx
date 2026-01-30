'use client'

import { useQueryClient } from '@tanstack/react-query'
import { FoodGroup } from 'domain-clean/enums'
import { Link, X, ChevronUp, ChevronDown } from 'lucide-react'
import { useState } from 'react'

import {
  Drawer,
  DrawerContent,
  Button,
  H1,
  DrawerHeader,
  DrawerClose,
  Card,
  CardHeader,
  CardContent,
  H2,
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
  useAlertContext,
  Separator,
  ConfirmDeleteDialog,
} from 'ui'

import { AvailableProductsTable } from '../available-products.table'

interface GroupProductsDrawerProps {
  title: string
  open?: boolean
  onOpenChange?: (open: boolean) => void
  group?: {
    id: string
    groupNumber: number
    name: string
    type: FoodGroup
  }
  ProductsTable: React.ComponentType<{ groupId?: string; onRemove: (id: string) => void }>
  addProductsToGroupAction: (
    groupId: string,
    productIds: string[],
  ) => Promise<{
    success: boolean
    message: string
  }>
  deleteProductFromGroupAction: (
    groupId: string,
    productId: string,
  ) => Promise<{
    success: boolean
    message: string
  }>
}

export function GroupProductsDrawer({
  title,
  open,
  onOpenChange,
  group,
  ProductsTable,
  addProductsToGroupAction,
  deleteProductFromGroupAction,
}: GroupProductsDrawerProps) {
  const [associatedOpen, setAssociatedOpen] = useState(true)
  const [availableOpen, setAvailableOpen] = useState(true)
  const [selectedToAssociate, setSelectedToAssociate] = useState<string[]>([])
  const [productToDelete, setProductToDelete] = useState<string | null>(null)
  const { showSuccess, showError } = useAlertContext()
  const queryClient = useQueryClient()

  const handleSave = async () => {
    if (!group?.id || selectedToAssociate.length === 0) return
    const result = await addProductsToGroupAction(group.id, selectedToAssociate)
    if (result.success) {
      showSuccess('Productos asociados', result.message)
      setSelectedToAssociate([])

      queryClient.invalidateQueries({ queryKey: ['list-group-products'] })
      queryClient.invalidateQueries({ queryKey: ['list-available-products'] })
    } else {
      showError('Error al asociar', result.message)
    }
  }

  const handleRemove = async (productId: string) => {
    setProductToDelete(productId)
  }

  const confirmRemove = async () => {
    if (!group?.id || !productToDelete) return
    const result = await deleteProductFromGroupAction(group.id, productToDelete)
    if (result.success) {
      showSuccess('Producto removido', result.message)

      queryClient.invalidateQueries({ queryKey: ['list-group-products'] })
      queryClient.invalidateQueries({ queryKey: ['list-available-products'] })
    } else {
      showError('Error', result.message)
    }
    setProductToDelete(null)
  }

  return (
    <Drawer direction="right" open={open} onOpenChange={onOpenChange}>
      <DrawerContent className="h-screen gap-4 overflow-y-auto overflow-x-hidden rounded-l-xl px-5 pb-14 pt-5">
        <DrawerHeader>
          <div className="flex flex-row justify-between">
            <div className="flex flex-row items-center gap-2">
              <Link size={20} className="text-primary" />
              <H1 className="text-lg font-semibold">{title}</H1>
            </div>
            <DrawerClose asChild>
              <Button variant="link">
                <X size={20} />
              </Button>
            </DrawerClose>
          </div>
        </DrawerHeader>
        <div className="space-y-6">
          <Card className="rounded-lg border bg-white">
            <Collapsible open={associatedOpen} onOpenChange={setAssociatedOpen}>
              <CollapsibleTrigger asChild>
                <CardHeader className="cursor-pointer px-1 py-3">
                  <div className="flex items-center justify-between">
                    <H2 className="text-base font-semibold">
                      Lista de productos ya asociados - Grupo: {group?.name}
                    </H2>
                    {associatedOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                  </div>
                </CardHeader>
              </CollapsibleTrigger>
              <CollapsibleContent>
                <CardContent className="pt-0">
                  <Separator className="mb-4" />
                  <ProductsTable groupId={group?.id} onRemove={handleRemove} />
                </CardContent>
              </CollapsibleContent>
            </Collapsible>
          </Card>

          <Card className="rounded-lg border bg-white">
            <Collapsible open={availableOpen} onOpenChange={setAvailableOpen}>
              <CollapsibleTrigger asChild>
                <CardHeader className="cursor-pointer px-1 py-3">
                  <div className="flex items-center justify-between">
                    <H2 className="text-base font-semibold">Asociar productos</H2>
                    {availableOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                  </div>
                </CardHeader>
              </CollapsibleTrigger>
              <CollapsibleContent>
                <CardContent className="pt-0">
                  <AvailableProductsTable
                    {...(group?.type === FoodGroup.SUBSTITUTE
                      ? { substituteGroupId: group.id }
                      : {})}
                    {...(group?.type === FoodGroup.COMPLEMENTARY
                      ? { complementaryGroupId: group.id }
                      : {})}
                    selectedProducts={selectedToAssociate}
                    onSelectionChange={setSelectedToAssociate}
                    onSaveSelected={handleSave}
                  />
                </CardContent>
              </CollapsibleContent>
            </Collapsible>
          </Card>
          <ConfirmDeleteDialog
            onConfirm={confirmRemove}
            open={!!productToDelete}
            onOpenChange={(open) => !open && setProductToDelete(null)}
            title="¿Eliminar producto?"
            description="Esta acción quitará el producto del grupo."
            deletedReasonInput={false}
          />
        </div>
      </DrawerContent>
    </Drawer>
  )
}
