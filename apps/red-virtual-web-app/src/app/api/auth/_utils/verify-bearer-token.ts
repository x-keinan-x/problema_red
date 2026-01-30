import jwt, { JwtPayload } from 'jsonwebtoken'

export class UnauthorizedError extends Error {
  constructor(message = 'Unauthorized') {
    super(message)
    this.name = 'UnauthorizedError'
  }
}

export const verifyBearerToken = <T extends JwtPayload = JwtPayload>(req: Request): T => {
  const authHeader = req.headers.get('authorization')

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    throw new UnauthorizedError()
  }

  const token = authHeader.slice(7).trim()
  if (!token) {
    throw new UnauthorizedError()
  }

  const secret = process.env.JWT_SECRET
  if (!secret) {
    throw new Error('JWT_SECRET is not defined')
  }

  try {
    const payload = jwt.verify(token, secret) as T

    return payload
  } catch {
    throw new UnauthorizedError()
  }
}
