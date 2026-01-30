import { CenterSupplyRequestStatus, CenterSupplyRequestType, DistributionChannel } from 'domain-clean/enums'

import { dbClient } from '../db-client'
import { centerSupplyRequestTable } from '../schema/center-supply-request'
import { rdtOfferTable } from '../schema/rdt-offer'
import { userTable } from '../schema/user'

const seedCenterSupplyRequests = async () => {
  const centersWithRDTOffers = await dbClient
    .selectDistinct({
      centerId: rdtOfferTable.centerId,
    })
    .from(rdtOfferTable)

  const users = await dbClient
    .select({
      id: userTable.id,
    })
    .from(userTable)
    .limit(1)

  if (centersWithRDTOffers.length === 0 || users.length === 0) {
    return
  }

  const requestedBy = users[0].id

  const types = [CenterSupplyRequestType.FOOD, CenterSupplyRequestType.NON_FOOD]
  const statuses = [
    CenterSupplyRequestStatus.PENDING,
    CenterSupplyRequestStatus.ACCEPTED,
    CenterSupplyRequestStatus.REJECTED,
  ]

  const centerSupplyRequestsData = []
  for (let i = 0; i < 10; i++) {
    const centerIndex = i % centersWithRDTOffers.length
    const centerId = centersWithRDTOffers[centerIndex].centerId
    const withdrawalDate = new Date(Date.now() + i * 24 * 60 * 60 * 1000)
    const hours = 8 + (i % 12)
    const minutes = i % 4 === 0 ? 0 : 15 * (i % 4)
    const withdrawalTime = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`

    centerSupplyRequestsData.push({
      centerId,
      requestedBy,
      type: types[i % types.length],
      channel: DistributionChannel.SAN_BERNARDO_WAREHOUSE,
      daysCovered: 5 + i * 2,
      withdrawalDate: withdrawalDate.toISOString(),
      withdrawalTime,
      status: statuses[i % statuses.length],
    })
  }

  await dbClient.insert(centerSupplyRequestTable).values(centerSupplyRequestsData)
}

const seed = async () => {
  await seedCenterSupplyRequests()
}

export default seed
