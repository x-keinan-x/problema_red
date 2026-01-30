import {
  AssignmentModel,
  DistributionChannel,
  EntryDispatchGuideStatus,
  FamilyType,
  Gender,
  ItemsGroupStatus,
  OfferorStatus,
  OfferorType,
  PackagingUnitMeasure,
} from 'domain-clean/enums'

export const mapDistributionChannel = (type: string): DistributionChannel => {
  switch (type) {
    case '0':
      return DistributionChannel.SAN_BERNARDO_WAREHOUSE
    case '1':
      return DistributionChannel.RDT
    case '2':
      return DistributionChannel.EMERGENCY
    case '3':
      return DistributionChannel.SOCIAL_PANTRY
    default:
      return DistributionChannel.SAN_BERNARDO_WAREHOUSE
  }
}

export const mapEntryDispatchGuideStatus = (type: string): EntryDispatchGuideStatus => {
  switch (type) {
    case '0':
      return EntryDispatchGuideStatus.NULL
    case '1':
      return EntryDispatchGuideStatus.IN_DRAFT
    case '2':
      return EntryDispatchGuideStatus.PENDING_VALIDATION
    case '3':
      return EntryDispatchGuideStatus.REJECTED
    case '4':
      return EntryDispatchGuideStatus.APPROVED_AND_CLOSED
    default:
      return EntryDispatchGuideStatus.IN_DRAFT
  }
}

export const mapAssignmentModel = (type: string): AssignmentModel => {
  switch (type) {
    case '1':
      return AssignmentModel.PER_CENTER
    case '2':
      return AssignmentModel.PER_BENEFICIARY
    default:
      return AssignmentModel.PER_CENTER
  }
}

export const mapFamilyType = (type: string): FamilyType => {
  switch (type) {
    case '1':
      return FamilyType.FOOD
    case '2':
      return FamilyType.NON_FOOD
    default:
      return FamilyType.FOOD
  }
}

export const mapGender = (type: string): Gender => {
  switch (type) {
    case '1':
      return Gender.MALE
    case '2':
      return Gender.FEMALE
    case '3':
      return Gender.BOTH
    default:
      return Gender.BOTH
  }
}

export const mapItemsGroupStatus = (type: string): ItemsGroupStatus => {
  switch (type) {
    case '1':
      return ItemsGroupStatus.CREATED
    case '2':
      return ItemsGroupStatus.PRE_ASSIGNED
    case '3':
      return ItemsGroupStatus.ASSIGNED
    case '4':
      return ItemsGroupStatus.DELIVERED
    case '5':
      return ItemsGroupStatus.CANCELED
    default:
      return ItemsGroupStatus.CREATED
  }
}

export const mapOfferorType = (type: string): OfferorType => {
  switch (type) {
    case '1':
      return OfferorType.COMPANY
    case '2':
      return OfferorType.DONOR
    default:
      return OfferorType.COMPANY
  }
}

export const mapOfferorStatus = (status: string): OfferorStatus => {
  switch (status) {
    case '1':
      return OfferorStatus.ACTIVE
    case '2':
      return OfferorStatus.INACTIVE
    case '3':
      return OfferorStatus.PENDING_APPROVAL
    default:
      return OfferorStatus.ACTIVE
  }
}

export const mapUnitOfMeasure = (type: string): PackagingUnitMeasure => {
  switch (type) {
    case '1':
      return PackagingUnitMeasure.UNIT
    case '2':
      return PackagingUnitMeasure.BOX
    case '3':
      return PackagingUnitMeasure.PACK
    case '4':
      return PackagingUnitMeasure.KILOS
    case '5':
      return PackagingUnitMeasure.BAG
    case '6':
      return PackagingUnitMeasure.NET
    case '7':
      return PackagingUnitMeasure.BIN
    case '8':
      return PackagingUnitMeasure.TRAY
    default:
      return PackagingUnitMeasure.UNIT
  }
}
