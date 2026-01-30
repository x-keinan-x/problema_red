import { validateRut } from '@abstract-cl/rut-ts'

/** Normaliza cualquier entrada de RUT: recorta, elimina puntos/espacios, convierte el DV a mayúsculas y mantiene el guion opcional */
const normalizeInput = (rut: string) => rut.trim().replace(/[.\s]/g, '').toUpperCase()

/** Elimina todos los caracteres no numéricos; se usa para calcular el DV en números crudos */
const digitsOnly = (s: string) => s.replace(/\D/g, '')

/** Formatea cuerpo+dv (sin puntos) en CUERPO-DV */
const formatWithHyphen = (cleanNoHyphen: string) => {
  const body = cleanNoHyphen.slice(0, -1)
  const dv = cleanNoHyphen.slice(-1)

  return `${body}-${dv}`
}

/** Devuelve la cadena canónica sin puntos ni guion (CUERPO+DV), DV en mayúsculas */
const stripDotsAndHyphen = (rut: string) => normalizeInput(rut).replace(/-/g, '')

/**
 * Devuelve el RUT en formato canónico con guion (CUERPO-DV), sin puntos.
 *
 * Ejemplo: "12.345.678-k" => "12345678-K"
 */
export const onlyHyphenRut = (rut: string) => {
  const raw = normalizeInput(rut)
  if (!validateRut(raw)) return null

  const noSep = raw.replace(/-/g, '')

  return formatWithHyphen(noSep)
}

/**
 * Devuelve el RUT solo como números+DV, sin puntos ni guion.
 *
 * Ejemplo: "12.345.678-k" => "12345678K"
 */
export const onlyNumbersRut = (rut: string) => {
  const raw = stripDotsAndHyphen(rut)
  if (!validateRut(raw)) return null

  return raw
}

/**
 * Devuelve solo la parte numérica del RUT (sin el dígito verificador).
 *
 * Ejemplo: "12.345.678-k" => "12345678"
 */
export const onlyNumbersWithoutVerifierRut = (rut: string) => {
  const raw = stripDotsAndHyphen(rut)
  if (!validateRut(raw)) return null

  return raw.slice(0, -1)
}

/**
 * Calcula el dígito verificador para un RUT numérico y devuelve el RUT completo con guion.
 *
 * Ejemplo: "12345678" => "12345678-K"
 */
export const addVerifyingDigit = (rut: string) => {
  const cleanRut = digitsOnly(rut)
  if (!cleanRut) return null

  let sum = 0
  let multiplier = 2

  for (let i = cleanRut.length - 1; i >= 0; i--) {
    sum += parseInt(cleanRut.charAt(i), 10) * multiplier
    multiplier = multiplier === 7 ? 2 : multiplier + 1
  }

  const remainder = 11 - (sum % 11)

  let dv: string
  if (remainder === 11) dv = '0'
  else if (remainder === 10) dv = 'K'
  else dv = String(remainder)

  return `${cleanRut}-${dv}`
}

/**
 * Da formato a un RUT que podría estar incompleto (permite mostrarlo progresivamente mientras el usuario escribe).
 */
export const formatIncompleteRut = (value: string): string => {
  const cleanValue = value.replace(/[^0-9kK]/g, '')

  if (cleanValue.length === 0) return ''

  if (cleanValue.length === 1) return cleanValue

  const rut = cleanValue.slice(0, -1)
  const dv = cleanValue.slice(-1)

  let formattedRut = ''
  for (let i = rut.length - 1, j = 0; i >= 0; i--, j++) {
    if (j > 0 && j % 3 === 0) {
      formattedRut = '.' + formattedRut
    }
    formattedRut = rut[i] + formattedRut
  }

  return formattedRut + '-' + dv
}
