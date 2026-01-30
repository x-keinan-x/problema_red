'use client'

import { FoodGroup } from 'domain-clean/enums'
import { GroupProductsDrawer } from 'src/app/(authenticated)/_components/groups/drawers/group-products-drawer'

import { addProductsToGroupAction } from '../../_actions/add-products-to-group.action'
import { deleteProductFromGroupAction } from '../../_actions/delete-product-from-group.action'
import { SubstituteGroupProductsTable } from '../substitute-group-products.table'

interface SubstituteGroupProductsDrawerProps {
  title: string
  open?: boolean
  onOpenChange?: (open: boolean) => void
  group?: {
    id: string
    groupNumber: number
    name: string
  }
}

export function SubstituteGroupProductsDrawer({
  title,
  open,
  onOpenChange,
  group,
}: SubstituteGroupProductsDrawerProps) {
  return (
    <GroupProductsDrawer
      title={title}
      open={open}
      onOpenChange={onOpenChange}
      group={group ? { ...group, type: FoodGroup.SUBSTITUTE } : undefined}
      ProductsTable={SubstituteGroupProductsTable}
      addProductsToGroupAction={addProductsToGroupAction}
      deleteProductFromGroupAction={deleteProductFromGroupAction}
    />
  )
}
