import { Family } from 'domain-clean/family/family.entity'
import { listFamiliesUseCase } from 'domain-clean/family/use-cases/list.use-case'

export const listActiveFamiliesFetcher = async (): Promise<Family[]> => {
  try {
    const families = await listFamiliesUseCase({
      filters: {
        isActive: true,
      },
    })
    
    return families.sort((a, b) => a.name.localeCompare(b.name))
  } catch {
    return []
  }
}
