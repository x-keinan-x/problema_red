'use client'

import { useQuery } from '@tanstack/react-query'
import { ApiClient } from 'api-client'
import { FamilyWithRelations } from 'domain-clean/family/family.entity'

interface GetFamilyDetailFetcherParams {
  familyId: string | null
}

const getFamilyDetailFetcher = async (familyId: string): Promise<FamilyWithRelations> => {
  const apiClient = new ApiClient()
  const response = await apiClient.get<FamilyWithRelations>(`families/${familyId}`)
  
  return response
}

export const useGetFamilyDetailFetcher = ({ familyId }: GetFamilyDetailFetcherParams) => {
  const query = useQuery({
    queryKey: ['family-detail', familyId],
    queryFn: () => getFamilyDetailFetcher(familyId!),
    enabled: !!familyId,
  })

  return query
}
