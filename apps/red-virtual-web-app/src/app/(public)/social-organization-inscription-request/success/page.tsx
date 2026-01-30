import { getCurrentDateIso } from 'dates'
import { Check } from 'lucide-react'

import { Card, CardContent, H1, P, Button, Muted } from 'ui'

export default function SocialOrganizationInscriptionRequestSuccessPage() {
  const currentDate = getCurrentDateIso()

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 p-4">
      <Card className="w-full max-w-md text-center shadow-lg">
        <CardContent className="p-8">
          <div className="mb-6 flex justify-center">
            <div className="flex size-16 items-center justify-center rounded-full bg-green-100">
              <Check className="size-8 text-green-600" />
            </div>
          </div>

          <H1 className="mb-4 text-2xl font-bold text-gray-900">Solicitud Exitosa</H1>

          <P className="mb-8 text-gray-600">
            Gracias por enviar tu solicitud de inscripción. Tu solicitud está siendo procesada.
          </P>

          <div className="mb-8 space-y-3 text-left">
            <div className="flex items-center justify-between border-b border-gray-100 py-2">
              <Muted>Estado:</Muted>
              <P className="font-medium text-green-600">En proceso</P>
            </div>

            <div className="flex items-center justify-between border-b border-gray-100 py-2">
              <Muted>Fecha de envío:</Muted>
              <P className="font-medium">{currentDate}</P>
            </div>
          </div>

          <Button
            variant="primary"
            className="w-full"
            href="/social-organization-inscription-request"
          >
            Volver al inicio
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
