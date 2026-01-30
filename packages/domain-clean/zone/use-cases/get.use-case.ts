import { ZoneRepository } from 'database/repositories'

export const getZoneUseCase = async (id: string) => {
  const zoneRepository = new ZoneRepository()
  const zone = await zoneRepository.getById(id)

  return zone
}
