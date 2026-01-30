import { ZoneRepository } from 'database/repositories'
import { ZoneUpdate } from 'database/schema'

import { Zone } from '../zone.entity'

export const updateZoneUseCase = async (data: ZoneUpdate): Promise<Zone> => {
  const zoneRepository = new ZoneRepository()

  return zoneRepository.update(data)
}
