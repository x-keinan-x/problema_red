import { Offeror } from 'database/schema'
import { communeTranslation } from 'translations/enums/commune'
import { distributionChannelTranslation } from 'translations/enums/distribution-channel'
import { offerorStatusTranslation } from 'translations/enums/offeror-status'
import { offerorTypeTranslation } from 'translations/enums/offeror-type'
import { regionTranslation } from 'translations/enums/region'

export const offerorDataMapper = (offeror: Offeror) => {
  return {
    ...offeror,
    type: offeror.type ? offerorTypeTranslation[offeror.type] : null,
    status: offeror.status ? offerorStatusTranslation[offeror.status] : null,
    distributionChannels: offeror.distributionChannels?.map(channel => 
      distributionChannelTranslation[channel]
    ).join(', ') || null,
    commune: offeror.commune ? communeTranslation[offeror.commune] : null,
    region: offeror.region ? regionTranslation[offeror.region] : null,
  }
}
