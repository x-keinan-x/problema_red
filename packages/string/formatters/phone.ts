export const validateChileanPhone = (phone: string): boolean => {
  if (!phone || phone.trim() === '') return true

  const phoneRegex = /^(\+?56)?[2-9]\d{8}$/

  return phoneRegex.test(phone.replace(/\s/g, ''))
}
