export const verifyResetPasswordTokenUseCase = async (resetPasswordToken: string | undefined) => {
  if (!resetPasswordToken) return false

  try {
    const resp = await fetch(
      `${process.env.FIREBASE_RESET_PASSWORD_API_URL}?key=${process.env.FIREBASE_API_KEY}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ oobCode: resetPasswordToken }),
      }
    )

    const data = await resp.json()

    if (!resp.ok || data.error) {
      return false
    }

    return { valid: true, email: data.email }
  } catch {
    return false
  }
}
