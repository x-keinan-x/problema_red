import { ExportableEntity } from '../../enums/exportable-entity'
import { carrierTripDataMapper } from './carrier-trip/data-mapper'
import { centerInventoryDataMapper } from './center-inventory/data-mapper'
import { centerDataMapper } from './center/data-mapper'
import { complementaryGroupDataMapper } from './complementary-group/data-mapper'
import { familyDataMapper } from './family/data-mapper'
import { offerorStoreDataMapper } from './offeror-store/data-mapper'
import { offerorDataMapper } from './offeror/data-mapper'
import { productDataMapper } from './product/data-mapper'
import { socialOrganizationRequestDataMapper } from './social-organization-request/data-mapper'
import { socialOrganizationDataMapper } from './social-organization/data-mapper'
import { substituteGroupDataMapper } from './substitute-group/data-mapper'
import { warehouseInventoryDataMapper } from './warehouse-inventory/data-mapper'

export const dataMapper: Record<
  ExportableEntity,
  typeof carrierTripDataMapper
  | typeof centerDataMapper
  | typeof complementaryGroupDataMapper
  | typeof familyDataMapper
  | typeof offerorStoreDataMapper
  | typeof offerorDataMapper
  | typeof productDataMapper
  | typeof socialOrganizationRequestDataMapper
  | typeof socialOrganizationDataMapper
  | typeof substituteGroupDataMapper
  | typeof centerInventoryDataMapper
  | typeof warehouseInventoryDataMapper
> = {
  [ExportableEntity.SOCIAL_ORGANIZATIONS]: socialOrganizationDataMapper,
  [ExportableEntity.CENTERS]: centerDataMapper,
  [ExportableEntity.SUBSTITUTE_GROUPS]: substituteGroupDataMapper,
  [ExportableEntity.COMPLEMENTARY_GROUPS]: complementaryGroupDataMapper,
  [ExportableEntity.PRODUCTS]: productDataMapper,
  [ExportableEntity.FAMILIES]: familyDataMapper,
  [ExportableEntity.OFFERORS]: offerorDataMapper,
  [ExportableEntity.CARRIER_TRIPS]: carrierTripDataMapper,
  [ExportableEntity.SOCIAL_ORGANIZATION_REQUESTS]: socialOrganizationRequestDataMapper,
  [ExportableEntity.OFFEROR_STORES]: offerorStoreDataMapper,
  [ExportableEntity.CENTER_INVENTORY]: centerInventoryDataMapper,
  [ExportableEntity.WAREHOUSE_INVENTORY]: warehouseInventoryDataMapper,
}
