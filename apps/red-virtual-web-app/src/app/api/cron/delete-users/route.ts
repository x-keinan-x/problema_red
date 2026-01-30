import { deleteManyUsersUseCase } from 'domain-clean/user/use-cases/delete-many.use-case'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const auth = request.headers.get('authorization')
    if (auth !== `Bearer ${process.env.CRON_SECRET}`) {
      return new Response('Unauthorized', { status: 401 })
    }
    const results = await deleteManyUsersUseCase()

    return NextResponse.json({
      success: true,
      results
    })

  } catch  {
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    )
  }
}
