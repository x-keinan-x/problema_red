import { useQuery } from '@tanstack/react-query'
import { ApiClient } from 'api-client'
import { DonationBoxItem } from 'domain-clean/donation-box-item/donation-box-item.entity'

const getDonationBoxItemById = async (id: string) => {
  const apiClient = new ApiClient()
  const data = await apiClient.get<DonationBoxItem>(`donation-box-items/${id}`)

  return data
}

export const useGetDonationBoxItemByIdFetcher = (id?: string) => {
  const query = useQuery({
    queryKey: ['get-donation-box-item-by-id', id],
    queryFn: () => getDonationBoxItemById(id!),
    enabled: !!id,
  })

  return query
}
