import { useQuery } from '@tanstack/react-query'
import { ApiClient } from 'api-client'
import { DonationBoxItem } from 'domain-clean/donation-box-item/donation-box-item.entity'

const getDonationBoxItemsListFetcher = async (donationBoxId: string) => {
  const searchParams = new URLSearchParams({ id: donationBoxId })
  const apiClient = new ApiClient()
  const data = await apiClient.get<DonationBoxItem[]>(`donation-box-items/list?${searchParams}`)

  return data
}

export const useGetDonationBoxItemsListFetcher = (donationBoxId?: string) => {
  const query = useQuery({
    queryKey: ['get-donation-box-items-list', donationBoxId],
    queryFn: () => getDonationBoxItemsListFetcher(donationBoxId!),
    enabled: !!donationBoxId,
  })

  return query
}
