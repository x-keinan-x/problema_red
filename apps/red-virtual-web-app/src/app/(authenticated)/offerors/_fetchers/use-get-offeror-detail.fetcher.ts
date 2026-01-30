import { useQuery } from '@tanstack/react-query'
import { ApiClient } from 'api-client'
import {
  Commune,
  DistributionChannel,
  OfferorStatus,
  OfferorType,
  Region,
} from 'domain-clean/enums'

export interface GetOfferorDetailResponse {
  id: string
  legalName: string | null
  name: string
  rut: string | null
  type: OfferorType
  status: OfferorStatus
  distributionChannels: DistributionChannel[]
  addressStreet: string | null
  addressNumber: string | null
  addressNotes: string | null
  commune: Commune | null
  region: Region | null
  legalRepresentativeName: string | null
  legalRepresentativeRut: string | null
  legalRepresentativePhone: string | null
  legalRepresentativeEmail: string | null
  coordLat: string | null
  coordLng: string | null
  createdAt: string
  updatedAt: string | null
}

const getOfferorDetailFetcher = async (id: string) => {
  const apiClient = new ApiClient()
  const data = await apiClient.get<GetOfferorDetailResponse>(`offerors/${id}`)

  return data
}

export const useOfferorDetailFetcher = (id?: string) => {
  const query = useQuery({
    queryKey: ['get-offeror-detail', id],
    queryFn: () => getOfferorDetailFetcher(id!),
    enabled: !!id,
  })

  return query
}
