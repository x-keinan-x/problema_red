import { SubstituteGroup } from 'database/schema'

export const substituteGroupDataMapper = (substituteGroup: SubstituteGroup) => {
  return {
    ...substituteGroup,
  }
}
