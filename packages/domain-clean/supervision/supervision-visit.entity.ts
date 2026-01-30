import { z } from 'zod'

import { Center } from '../center/center.entity'
import { User } from '../user/user.entity'
import { SupervisionVisitFile } from './supervision-visit-file.entity'
import { SupervisionVisitLog } from './supervision-visit-log.entity'

export const SupervisionVisitSchema = z.object({
  id: z.string().uuid(),
  centerId: z.string().uuid(),
  supervisionPlanningId: z.string().uuid(),
  assignedUserId: z.string().uuid().nullable(),
  scheduledAt: z.string().nullable(),
  conductedAt: z.string().nullable(),
  findings: z.string().nullable(),
  priorityChangeRequested: z.boolean(),
  followUpRequired: z.boolean(),
  center: z.lazy((): z.ZodType<Center> => z.instanceof(Center)).optional(),
  assignedUser: z
    .lazy((): z.ZodType<User> => z.instanceof(User))
    .optional()
    .nullable(),
  files: z
    .lazy((): z.ZodType<SupervisionVisitFile[]> => z.array(z.instanceof(SupervisionVisitFile)))
    .optional()
    .nullable(),
  logs: z
    .lazy((): z.ZodType<SupervisionVisitLog[]> => z.array(z.instanceof(SupervisionVisitLog)))
    .optional()
    .nullable(),
  createdAt: z.string(),
  updatedAt: z.string().nullable().optional(),
})

export class SupervisionVisit {
  constructor(private readonly _data: z.infer<typeof SupervisionVisitSchema>) {
    const validatedData = SupervisionVisitSchema.parse(_data)
    this._data = validatedData
  }

  get id() {
    return this._data.id
  }

  get centerId() {
    return this._data.centerId
  }

  get supervisionPlanningId() {
    return this._data.supervisionPlanningId
  }

  get assignedUserId() {
    return this._data.assignedUserId
  }

  get scheduledAt() {
    return this._data.scheduledAt
  }

  get conductedAt() {
    return this._data.conductedAt
  }

  get findings() {
    return this._data.findings
  }

  get priorityChangeRequested() {
    return this._data.priorityChangeRequested
  }

  get followUpRequired() {
    return this._data.followUpRequired
  }

  get center() {
    return this._data.center
  }

  get assignedUser() {
    return this._data.assignedUser
  }

  get files() {
    return this._data.files
  }

  get logs() {
    return this._data.logs
  }

  get createdAt() {
    return this._data.createdAt
  }

  get updatedAt() {
    return this._data.updatedAt
  }

  toObject() {
    return this._data
  }
}
