import { useQuery } from '@tanstack/react-query'
import { ApiClient } from 'api-client'
import { WarehouseLocationDetail } from 'domain-clean/warehouse-location/use-cases/get-warehouse-location-detail.use-case'

const getWarehouseLocationDetailFetcher = async (id: string, withdrawalDate: string) => {
  const apiClient = new ApiClient()
  const searchParams = new URLSearchParams({ withdrawalDate })
  const url = `warehouse-locations/${id}?${searchParams}`
  const data = await apiClient.get<WarehouseLocationDetail>(url)

  return data
}

export const useWarehouseLocationDetailFetcher = (id?: string, withdrawalDate?: string) => {
  const query = useQuery({
    queryKey: ['get-warehouse-location-detail', id, withdrawalDate],
    queryFn: () => getWarehouseLocationDetailFetcher(id!, withdrawalDate!),
    enabled: !!id && !!withdrawalDate,
  })

  return query
}
