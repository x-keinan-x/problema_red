import { ExportableEntity } from '../../enums/exportable-entity'
import { carrierTripColumnsMapper } from './carrier-trip/columns-mapper'
import { centerInventoryItemColumnsMapper } from './center-inventory/columns-mapper'
import { centerColumnsMapper } from './center/columns-mapper'
import { complementaryGroupColumnsMapper } from './complementary-group/columns-mapper'
import { familyColumnsMapper } from './family/columns-mapper'
import { offerorStoreColumnsMapper } from './offeror-store/columns-mapper'
import { offerorColumnsMapper } from './offeror/columns-mapper'
import { productColumnsMapper } from './product/columns-mapper'
import { socialOrganizationRequestColumnsMapper } from './social-organization-request/columns-mapper'
import { socialOrganizationColumnsMapper } from './social-organization/columns-mapper'
import { substituteGroupColumnsMapper } from './substitute-group/columns-mapper'
import { warehouseInventoryItemColumnsMapper } from './warehouse-inventory/columns-mapper'

export const columnsMapper: Record<
  ExportableEntity,
  typeof carrierTripColumnsMapper
  | typeof centerColumnsMapper
  | typeof complementaryGroupColumnsMapper
  | typeof familyColumnsMapper
  | typeof offerorStoreColumnsMapper
  | typeof offerorColumnsMapper
  | typeof productColumnsMapper
  | typeof socialOrganizationRequestColumnsMapper
  | typeof socialOrganizationColumnsMapper
  | typeof substituteGroupColumnsMapper
  | typeof centerInventoryItemColumnsMapper
  | typeof warehouseInventoryItemColumnsMapper
> = {
  [ExportableEntity.SOCIAL_ORGANIZATIONS]: socialOrganizationColumnsMapper,
  [ExportableEntity.CENTERS]: centerColumnsMapper,
  [ExportableEntity.SUBSTITUTE_GROUPS]: substituteGroupColumnsMapper,
  [ExportableEntity.COMPLEMENTARY_GROUPS]: complementaryGroupColumnsMapper,
  [ExportableEntity.PRODUCTS]: productColumnsMapper,
  [ExportableEntity.FAMILIES]: familyColumnsMapper,
  [ExportableEntity.OFFERORS]: offerorColumnsMapper,
  [ExportableEntity.CARRIER_TRIPS]: carrierTripColumnsMapper,
  [ExportableEntity.SOCIAL_ORGANIZATION_REQUESTS]: socialOrganizationRequestColumnsMapper,
  [ExportableEntity.OFFEROR_STORES]: offerorStoreColumnsMapper,
  [ExportableEntity.CENTER_INVENTORY]: centerInventoryItemColumnsMapper,
  [ExportableEntity.WAREHOUSE_INVENTORY]: warehouseInventoryItemColumnsMapper,
}
