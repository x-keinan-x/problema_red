import { ZoneRepository } from 'database/repositories'
import { ZoneInput } from 'database/schema'

import { Zone } from '../zone.entity'

export const createZoneUseCase = async (data: ZoneInput): Promise<Zone> => {
  const zoneRepository = new ZoneRepository()

  return zoneRepository.create(data)
}
