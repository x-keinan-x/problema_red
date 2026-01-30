import { ComplementaryGroup } from 'database/schema'

export const complementaryGroupDataMapper = (complementaryGroup: ComplementaryGroup) => {
  return {
    ...complementaryGroup,
  }
}
