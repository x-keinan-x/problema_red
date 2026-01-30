import { z } from 'zod';

export const DescriptionSchema = z.object({
  id: z.string().uuid(),
  label: z.string().min(1),
  createdAt: z.string(),
  updatedAt: z.string().nullable(),
});

export class Description {
  constructor(private readonly _data: z.infer<typeof DescriptionSchema>) {
    const validatedData = DescriptionSchema.parse(_data);
    this._data = validatedData;
  }

  get id() {
    return this._data.id;
  }

  get label() {
    return this._data.label;
  }

  get createdAt() {
    return this._data.createdAt;
  }

  get updatedAt() {
    return this._data.updatedAt;
  }

  toObject() {
    return this._data;
  }
}
