import { OfferorStore } from 'database/schema'
import { offerorStoreStatusTranslation } from 'translations/enums/offeror-store-status'

export const offerorStoreDataMapper = (offerorStore: OfferorStore) => {
  return {
    ...offerorStore,
    status: offerorStore.status ? offerorStoreStatusTranslation[offerorStore.status] : null,
  }
}
