import { dbClient } from 'database'
import { CenterOffer as CenterOfferEntity } from 'domain-clean/center-offer/center-offer.entity'
import { DistributionChannel } from 'domain-clean/enums'
import { eq } from 'drizzle-orm'

import { centerOfferTable, CenterOffer, CenterOfferInput } from '../schema'
import { CenterSupplyRequest } from '../schema/center-supply-request'
import { Offer } from '../schema/offer'
import { buildCenterSupplyRequest } from './center-supply-request.repository'
import { buildOffer } from './offer.repository'

type CenterOfferWithRelations = CenterOffer & {
  centerSupplyRequest?: CenterSupplyRequest
  offer?: Offer
}

export const buildCenterOffer = (data: CenterOfferWithRelations): CenterOfferEntity => {
  return new CenterOfferEntity({
    ...data,
    channel: data.channel as DistributionChannel,
    centerSupplyRequest: data.centerSupplyRequest ? buildCenterSupplyRequest(data.centerSupplyRequest) : null,
    offer: data.offer ? buildOffer(data.offer) : null,
  })
}

export class CenterOfferRepository {
  private _context: typeof dbClient

  constructor() {
    this._context = dbClient
  }

  setContext(context: typeof dbClient) {
    this._context = context
  }

  async create(data: CenterOfferInput): Promise<CenterOfferEntity> {
    const [centerOffer] = await this._context
      .insert(centerOfferTable)
      .values(data)
      .returning()

    if (!centerOffer) {
      throw new Error('Error creating center offer')
    }

    return buildCenterOffer(centerOffer)
  }

  async findBySupplyRequestId(id: string): Promise<CenterOfferEntity | null> {
    const centerOffer = await this._context.query.centerOfferTable.findFirst({
      where: eq(centerOfferTable.centerSupplyRequestId, id),
      with: {
        offer: {
          with: {
            offerItems: {
              with: {
                warehouseInventoryItem: {
                  with: {
                    SKU: {
                      with: {
                        internalSkuDetail: true,
                      },
                    },
                  },
                },
              },
            },
          },
        }
      },
    })

    return centerOffer ? buildCenterOffer(centerOffer) : null
  }
}
