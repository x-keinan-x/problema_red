import { verifyResetPasswordTokenUseCase } from 'auth'
import { NextResponse } from 'next/server'

export const runtime = 'nodejs'

export async function GET(request: Request) {
  const token = request.headers.get('Authorization')?.split(' ')[1] || ''

  if (!token) {
    return NextResponse.json({ isValid: false }, { status: 401 })
  }

  const decodedClaims = await verifyResetPasswordTokenUseCase(token)

  if (!decodedClaims) {
    return NextResponse.json({ isValid: false }, { status: 401 })
  }

  return NextResponse.json({ isValid: true }, { status: 200 })
}
