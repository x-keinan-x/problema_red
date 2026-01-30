import { verifySessionCookieUseCase } from 'auth'
import { NextResponse } from 'next/server'

export const runtime = 'nodejs'

export async function GET(request: Request) {
  const sessionCookie = request.headers.get('Authorization')?.split(' ')[1] || ''

  if (!sessionCookie) {
    return NextResponse.json({ isLogged: false }, { status: 401 })
  }

  const decodedClaims = await verifySessionCookieUseCase(sessionCookie)

  if (!decodedClaims) {
    return NextResponse.json({ isLogged: false }, { status: 401 })
  }

  return NextResponse.json({ isLogged: true }, { status: 200 })
}
