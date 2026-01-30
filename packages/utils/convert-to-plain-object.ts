// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const convertToPlainObject = (entity: any): any => {
  if (entity && typeof entity.toObject === 'function') {
    // If the entity has a `toObject` method, call it
    const plainObject = entity.toObject()

    // Iterate over the properties of the plain object and convert relationships
    for (const key in plainObject) {
      if (Object.prototype.hasOwnProperty.call(plainObject, key)) {
        plainObject[key] = convertToPlainObject(plainObject[key])
      }
    }

    return plainObject
  }

  // If it's an array, convert each element
  if (Array.isArray(entity)) {
    return entity.map((item) => convertToPlainObject(item))
  }

  // If it's not an entity with `toObject`, return the value as is
  return entity
}
