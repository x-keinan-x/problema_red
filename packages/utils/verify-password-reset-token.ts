export const verifyPasswordResetToken = async (token: string | null): Promise<boolean> => {
  if (!token) return false

  const response = await fetch(`${process.env.WEB_APP_URL}/api/auth/verify-reset-password-token`, {
    method: 'GET',
    headers: { Authorization: `Bearer ${token}` },
  })

  if (response.ok) {
    const data = await response.json()

    return data.isValid
  }

  return false
}
