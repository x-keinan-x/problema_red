'use client'

import { FoodGroup } from 'domain-clean/enums'
import { GroupProductsDrawer } from 'src/app/(authenticated)/_components/groups/drawers/group-products-drawer'

import { addProductsToGroupAction } from '../../_actions/add-products-to-group.action'
import { deleteProductFromGroupAction } from '../../_actions/delete-product-from-group.action'
import { ComplementaryGroupProductsTable } from '../complementary-group-products.table'

interface ComplementaryGroupProductsDrawerProps {
  title: string
  open?: boolean
  onOpenChange?: (open: boolean) => void
  group?: {
    id: string
    groupNumber: number
    name: string
  }
}

export function ComplementaryGroupProductsDrawer({
  title,
  open,
  onOpenChange,
  group,
}: ComplementaryGroupProductsDrawerProps) {
  return (
    <GroupProductsDrawer
      title={title}
      open={open}
      onOpenChange={onOpenChange}
      group={group ? { ...group, type: FoodGroup.COMPLEMENTARY } : undefined}
      ProductsTable={ComplementaryGroupProductsTable}
      addProductsToGroupAction={addProductsToGroupAction}
      deleteProductFromGroupAction={deleteProductFromGroupAction}
    />
  )
}
