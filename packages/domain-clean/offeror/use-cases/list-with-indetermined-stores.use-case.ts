import { OfferorStoreRepository } from 'database/repositories'

import { OfferorStoreStatus } from '../../enums'

export const listWhitIndeterminedStoresUseCase = async () => {
  const offerorStoreRepository = new OfferorStoreRepository()

  const offerorStores = await offerorStoreRepository.list({
    filters: {
      status: [OfferorStoreStatus.INDETERMINATE],
    },
    includeRelations: {
      offeror: true,
    },
  })

  const result = Array.from(
    new Map(
      offerorStores.map((offerorStore) => [
        offerorStore.offeror?.id,
        {
          id: offerorStore.offeror?.id ?? '-',
          value: offerorStore.offeror?.name ?? '-',
        },
      ]),
    ).values(),
  )

  return result
}
