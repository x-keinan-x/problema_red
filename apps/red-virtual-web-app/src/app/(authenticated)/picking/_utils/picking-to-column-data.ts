import { CenterSupplyRequest } from 'domain-clean/center-supply-request/center-supply-request.entity'

import { PickingColumns } from '../_components/picking-list.columns'

export function pickingToColumnData(
  centerSupplyRequests: CenterSupplyRequest[],
  centerGroupsMap: Map<string, string>
): PickingColumns[] {
  return centerSupplyRequests.map((centerSupplyRequest) => {
    const centerGroups = centerSupplyRequest.center?.centerToCenterGroups ?? []
    const latestGroup = centerGroups.sort(
      (a, b) =>
        new Date(b.updatedAt ?? b.createdAt).getTime() - new Date(a.updatedAt ?? a.createdAt).getTime(),
    )[0]

    const centerGroupId = latestGroup?.centerGroupId
    const centerGroupName = centerGroupId ? centerGroupsMap.get(centerGroupId) : undefined

    return {
      id: centerSupplyRequest.id,
      withdrawalTime: centerSupplyRequest.withdrawalTime ?? '-',
      socialOrganizationId: centerSupplyRequest.center?.socialOrganization?.displayId.toString() ?? '-',
      socialOrganizationName: centerSupplyRequest.center?.socialOrganization?.name ?? '-',
      centerId: centerSupplyRequest.center?.displayId.toString() ?? '-',
      centerName: centerSupplyRequest.center?.name ?? '-',
      centerUuid: centerSupplyRequest.center?.id ?? '',
      centerGroupId,
      centerGroupName,
      requestNumber: centerSupplyRequest.displayId.toString() ?? '-',
      itemsCount: centerSupplyRequest.centerOffer?.offer?.itemsCount ?? 0,
      type: centerSupplyRequest.type ?? '-',
    }
  })
}
