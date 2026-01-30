import {
  centerTable,
  socialOrganizationTable,
  substituteGroupTable,
  complementaryGroupTable,
  productTable,
  familyTable,
  offerorTable,
  carrierTripTable,
  socialOrganizationRequestTable,
  offerorStoreTable,
  centerInventoryItemTable,
  warehouseInventoryItemTable,
} from 'database/schema'

import { ExportableEntity } from '../../enums/exportable-entity'

export const tablesMapper: Record<
  ExportableEntity,
  typeof socialOrganizationTable
  | typeof centerTable
  | typeof substituteGroupTable
  | typeof complementaryGroupTable
  | typeof productTable
  | typeof familyTable
  | typeof offerorTable
  | typeof carrierTripTable
  | typeof socialOrganizationRequestTable
  | typeof offerorStoreTable
  | typeof centerInventoryItemTable
  | typeof warehouseInventoryItemTable
> = {
  [ExportableEntity.SOCIAL_ORGANIZATIONS]: socialOrganizationTable,
  [ExportableEntity.CENTERS]: centerTable,
  [ExportableEntity.SUBSTITUTE_GROUPS]: substituteGroupTable,
  [ExportableEntity.COMPLEMENTARY_GROUPS]: complementaryGroupTable,
  [ExportableEntity.PRODUCTS]: productTable,
  [ExportableEntity.FAMILIES]: familyTable,
  [ExportableEntity.OFFERORS]: offerorTable,
  [ExportableEntity.CARRIER_TRIPS]: carrierTripTable,
  [ExportableEntity.SOCIAL_ORGANIZATION_REQUESTS]: socialOrganizationRequestTable,
  [ExportableEntity.OFFEROR_STORES]: offerorStoreTable,
  [ExportableEntity.CENTER_INVENTORY]: centerInventoryItemTable,
  [ExportableEntity.WAREHOUSE_INVENTORY]: warehouseInventoryItemTable,
}
