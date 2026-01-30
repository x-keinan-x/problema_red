import { ApiClient } from 'api-client'
import { OfferorInteractionLog } from 'domain-clean/offeror-interaction-log/offeror-interaction-log.entity'

const apiClient = new ApiClient()

export const getOfferorInteractionsFetcher = async (offerorId: string): Promise<OfferorInteractionLog[]> => {
  return await apiClient.get<OfferorInteractionLog[]>(`offeror-interactions?offerorId=${offerorId}`)
}
