import {
  DonationCorrelativeStatus,
  DonationCorrelativeType,
  RDTOfferStatus,
} from 'domain-clean/enums'
import { eq } from 'drizzle-orm'

import { dbClient } from '../db-client'
import { internalSkuTable } from '../schema'
import { centerTable } from '../schema/center'
import { donationBoxTable } from '../schema/donation-box'
import { donationBoxItemTable } from '../schema/donation-box-item'
import { donationCorrelativeTable } from '../schema/donation-correlative'
import { offerorStoreTable } from '../schema/offeror-store'
import { rdtOfferTable } from '../schema/rdt-offer'
import { socialOrganizationTable } from '../schema/social-organization'
import { userTable } from '../schema/user'

const seedRDTBoxes = async () => {
  const offerorStores = await dbClient
    .select({
      id: offerorStoreTable.id,
    })
    .from(offerorStoreTable)
    .limit(5)

  const firstSocialOrganization = await dbClient
    .select({
      id: socialOrganizationTable.id,
    })
    .from(socialOrganizationTable)
    .limit(1)

  if (firstSocialOrganization.length === 0) {
    return
  }

  const centers = await dbClient
    .select({
      id: centerTable.id,
    })
    .from(centerTable)
    .where(eq(centerTable.socialOrganizationId, firstSocialOrganization[0].id))
    .limit(5)

  const internalSkus = await dbClient
    .select({
      id: internalSkuTable.id,
    })
    .from(internalSkuTable)
    .limit(20)

  const users = await dbClient
    .select({
      id: userTable.id,
    })
    .from(userTable)
    .limit(1)

  if (offerorStores.length === 0 || centers.length === 0 || internalSkus.length < 20) {
    return
  }

  const donationCorrelativesData = []
  const types = [
    DonationCorrelativeType.FOOD,
    DonationCorrelativeType.NON_FOOD,
    DonationCorrelativeType.MIX,
  ]
  for (let i = 0; i < 5; i++) {
    donationCorrelativesData.push({
      offerorStoreId: offerorStores[i].id,
      status: DonationCorrelativeStatus.PUBLISHED,
      type: types[i % types.length],
      retrievalDate: new Date(Date.now() + i * 24 * 60 * 60 * 1000).toISOString(),
      retrievalTime: `${8 + i}:00`,
    })
  }

  const donationCorrelatives = await dbClient
    .insert(donationCorrelativeTable)
    .values(donationCorrelativesData)
    .returning()

  const donationBoxesData = []
  for (let i = 0; i < 5; i++) {
    const correlative = donationCorrelatives[i]
    for (let j = 0; j < 2; j++) {
      donationBoxesData.push({
        donationCorrelativeId: correlative.id,
        internalBoxNumber: i + 1,
      })
    }
  }

  const donationBoxes = await dbClient
    .insert(donationBoxTable)
    .values(donationBoxesData)
    .returning()

  const donationBoxItemsData = []
  let skuIndex = 0
  for (const donationBox of donationBoxes) {
    for (let i = 0; i < 2; i++) {
      donationBoxItemsData.push({
        donationBoxId: donationBox.id,
        internalSkuId: internalSkus[skuIndex % internalSkus.length].id,
        quantity: 10 + i * 5,
        expirationDate: new Date(Date.now() + (30 + i * 10) * 24 * 60 * 60 * 1000).toISOString(),
        hasPendingSKUIntegration: false,
        unitPrice: 100,
        offerorSkuCode: '1',
      })
      skuIndex++
    }
  }

  await dbClient.insert(donationBoxItemTable).values(donationBoxItemsData)

  const rdtOffersData = []
  for (let i = 0; i < 5; i++) {
    rdtOffersData.push({
      centerId: centers[i].id,
      donationCorrelativeId: donationCorrelatives[i].id,
      status: RDTOfferStatus.PENDING,
      acceptedBy: users[0]?.id ?? null,
    })
  }

  await dbClient.insert(rdtOfferTable).values(rdtOffersData)
}

const seed = async () => {
  await seedRDTBoxes()
}

export default seed
