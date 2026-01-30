import { dbClient, buildDonationCorrelative } from 'database'
import { RDTOfferStatus } from 'domain-clean/enums'
import { RDTOffer as RDTOfferEntity } from 'domain-clean/rdt-offer/rdt-offer.entity'

import { RDTOffer as RDTOfferSchema, Center, DonationCorrelative } from '../schema'
import { buildCenter } from './center.repository'

type RDTOfferWithRelationsData = RDTOfferSchema & {
  center?: Center | null
  donationCorrelative?: DonationCorrelative | null
}

export const buildRDTOffer = (data: RDTOfferWithRelationsData): RDTOfferEntity => {
  return new RDTOfferEntity({
    ...data,
    status: data.status as RDTOfferStatus,
    center: data.center ? buildCenter(data.center) : null,
    donationCorrelative: data.donationCorrelative ? buildDonationCorrelative(data.donationCorrelative) : null,
  })
}

export class RDTOfferRepository {
  private _context: typeof dbClient

  constructor() {
    this._context = dbClient
  }

  setContext(context: typeof dbClient) {
    this._context = context
  }
}
