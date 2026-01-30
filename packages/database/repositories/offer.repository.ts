import { dbClient, buildUser, buildOfferItem } from 'database'
import { OfferStatus, OfferType } from 'domain-clean/enums'
import { Offer as OfferEntity } from 'domain-clean/offer/offer.entity'
import { eq } from 'drizzle-orm'

import { offerTable, Offer, OfferInput, OfferUpdate, OfferItem } from '../schema'
import { User } from '../schema/user'

type OfferWithRelations = Offer & {
  user?: User
  offerItems?: OfferItem[]
}

export const buildOffer = (data: OfferWithRelations): OfferEntity => {
  return new OfferEntity({
    ...data,
    status: data.status as OfferStatus,
    type: data.type as OfferType,
    user: data.user ? buildUser(data.user) : null,
    offerItems: data.offerItems ? data.offerItems.map(buildOfferItem) : null,
  })
}

export class OfferRepository {
  private _context: typeof dbClient

  constructor() {
    this._context = dbClient
  }

  setContext(context: typeof dbClient) {
    this._context = context
  }

  async create(data: OfferInput): Promise<OfferEntity> {
    const [offer] = await this._context
      .insert(offerTable)
      .values(data)
      .returning()

    if (!offer) {
      throw new Error('Error creating offer')
    }

    return buildOffer(offer)
  }

  async update(data: OfferUpdate): Promise<OfferEntity> {
    const { id, ...updateData } = data

    const [offer] = await this._context
      .update(offerTable)
      .set(updateData)
      .where(eq(offerTable.id, id))
      .returning()

    if (!offer) {
      throw new Error('Error updating offer')
    }

    return buildOffer(offer)
  }
}
