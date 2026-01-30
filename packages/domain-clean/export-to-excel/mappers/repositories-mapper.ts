import {
  CenterRepository,
  SocialOrganizationRepository,
  SubstituteGroupRepository,
  ComplementaryGroupRepository,
  ProductRepository,
  FamilyRepository,
  OfferorRepository,
  CarrierTripRepository,
  SocialOrganizationRequestRepository,
  OfferorStoreRepository,
  CenterInventoryItemRepository,
  WarehouseInventoryItemRepository,
} from 'database/repositories'

import { ExportableEntity } from '../../enums/exportable-entity'

export const repositoriesMapper: Record<
  ExportableEntity,
  SocialOrganizationRepository
  | CenterRepository
  | SubstituteGroupRepository
  | ComplementaryGroupRepository
  | ProductRepository
  | FamilyRepository
  | OfferorRepository
  | CarrierTripRepository
  | SocialOrganizationRequestRepository
  | OfferorStoreRepository
  | CenterInventoryItemRepository
  | WarehouseInventoryItemRepository
> = {
  [ExportableEntity.SOCIAL_ORGANIZATIONS]: new SocialOrganizationRepository(),
  [ExportableEntity.CENTERS]: new CenterRepository(),
  [ExportableEntity.SUBSTITUTE_GROUPS]: new SubstituteGroupRepository(),
  [ExportableEntity.COMPLEMENTARY_GROUPS]: new ComplementaryGroupRepository(),
  [ExportableEntity.PRODUCTS]: new ProductRepository(),
  [ExportableEntity.FAMILIES]: new FamilyRepository(),
  [ExportableEntity.OFFERORS]: new OfferorRepository(),
  [ExportableEntity.CARRIER_TRIPS]: new CarrierTripRepository(),
  [ExportableEntity.SOCIAL_ORGANIZATION_REQUESTS]: new SocialOrganizationRequestRepository(),
  [ExportableEntity.OFFEROR_STORES]: new OfferorStoreRepository(),
  [ExportableEntity.CENTER_INVENTORY]: new CenterInventoryItemRepository(),
  [ExportableEntity.WAREHOUSE_INVENTORY]: new WarehouseInventoryItemRepository(),
}
