import { useQuery } from '@tanstack/react-query'
import { ApiClient } from 'api-client'
import { DonationBoxWithRelations } from 'domain-clean/donation-box/donation-box.entity'

const getDonationBoxById = async (id: string) => {
  const apiClient = new ApiClient()
  const data = await apiClient.get<DonationBoxWithRelations>(`donation-boxes/${id}`)

  return data
}

export const useGetDonationBoxByIdFetcher = (id?: string) => {
  const query = useQuery({
    queryKey: ['get-donation-box-by-id', id],
    queryFn: () => getDonationBoxById(id!),
    enabled: !!id,
  })

  return query
}