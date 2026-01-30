import { NextRequest } from 'next/server'

export const verifyAuthentication = async (request: NextRequest): Promise<boolean> => {
  const sessionCookie = request.cookies.get('session')?.value
  
  if (!sessionCookie) return false

  const response = await fetch(`${process.env.WEB_APP_URL}/api/auth/verify-session-cookie`, {
    method: 'GET',
    headers: { 'Authorization': `Bearer ${sessionCookie}` },
  })
  
  if (response.ok) {
    const data = await response.json()
    
    return data.isLogged
  }

  return false
}
