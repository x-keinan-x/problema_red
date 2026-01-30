import { ZoneRepository } from 'database/repositories'

import { Commune, Region } from '../../enums'
import { Zone } from '../zone.entity'

export const updateZoneCommunesUseCase = async (data: {
  id: string
  communes: Commune[]
  regions: Region[]
}): Promise<Zone> => {
  const zoneRepository = new ZoneRepository()

  return zoneRepository.update(data)
}
