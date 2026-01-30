import Link from 'next/link'

import { H1, P } from 'ui'

const NotFoundPage = () => {
  return (
    <div className="flex size-full flex-col justify-center gap-8 text-center">
      <H1>Lo sentimos, no encontramos lo que estás buscando</H1>
      <P>¡Rayos! Encontraste una página que no existe</P>
      <Link href="/" className="mx-auto rounded-md bg-primary px-4 py-2 text-white">
        Volver al inicio
      </Link>
    </div>
  )
}

export default NotFoundPage
