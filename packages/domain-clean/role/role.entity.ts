import { z } from 'zod'

import { Permission } from '../enums'

export const RoleSchema = z.object({
  id: z.number(),
  name: z.string(),
  permissions: z.array(z.nativeEnum(Permission)),
})

export class Role {
  constructor(private readonly _data: z.infer<typeof RoleSchema>) {
    const validatedData = RoleSchema.parse(_data)
    this._data = validatedData
  }

  get id() {
    return this._data.id
  }

  get name() {
    return this._data.name
  }

  get permissions() {
    return this._data.permissions
  }

  toObject() {
    return this._data
  }
}
