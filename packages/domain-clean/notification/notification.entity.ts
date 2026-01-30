import { z } from 'zod'

import { NotificationStatus } from '../enums'

export const NotificationSchema = z.object({
  id: z.string().uuid(),
  userId: z.string().uuid(),
  title: z.string(),
  content: z.string(),
  status: z.nativeEnum(NotificationStatus),
  createdAt: z.string(),
})

export class Notification {
  constructor(private readonly _data: z.infer<typeof NotificationSchema>) {
    const validatedData = NotificationSchema.parse(_data)
    this._data = validatedData
  }

  get id() {
    return this._data.id
  }

  get userId() {
    return this._data.userId
  }

  get title() {
    return this._data.title
  }

  get content() {
    return this._data.content
  }

  get status() {
    return this._data.status
  }

  get createdAt() {
    return this._data.createdAt
  }

  toObject() {
    return this._data
  }
}
