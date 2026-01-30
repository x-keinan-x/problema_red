import { z } from 'zod'

export const BeneficiarySchema = z.object({
  id: z.string().uuid(),
  centerConfigurationId: z.string().uuid(),
  men: z.number().min(0),
  women: z.number().min(0),
  total: z.number().min(0),
  pets: z.number().min(0),
  dogs: z.number().min(0),
  cats: z.number().min(0),
  others: z.number().min(0),
  age0to2: z.number().min(0),
  age3to5: z.number().min(0),
  age6to13: z.number().min(0),
  age14to17: z.number().min(0),
  age18to29: z.number().min(0),
  age30to59: z.number().min(0),
  age60Plus: z.number().min(0),
  createdAt: z.string(),
  updatedAt: z.string(),
})

export class Beneficiary {
  constructor(private readonly _data: z.infer<typeof BeneficiarySchema>) {
    const validatedData = BeneficiarySchema.parse(_data)
    this._data = validatedData
  }

  get id() {
    return this._data.id
  }

  get centerConfigurationId() {
    return this._data.centerConfigurationId
  }

  get men() {
    return this._data.men
  }

  get women() {
    return this._data.women
  }

  get total() {
    return this._data.total
  }

  get pets() {
    return this._data.pets
  }

  get dogs() {
    return this._data.dogs
  }

  get cats() {
    return this._data.cats
  }

  get others() {
    return this._data.others
  }

  get age0to2() {
    return this._data.age0to2
  }

  get age3to5() {
    return this._data.age3to5
  }

  get age6to13() {
    return this._data.age6to13
  }

  get age14to17() {
    return this._data.age14to17
  }

  get age18to29() {
    return this._data.age18to29
  }

  get age30to59() {
    return this._data.age30to59
  }

  get age60Plus() {
    return this._data.age60Plus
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
