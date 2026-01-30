import { QueryClientWrapper } from '@shared-components/query-provider/query-client-wrapper'
import { Metadata } from 'next'
import { Inter } from 'next/font/google'
import React from 'react'

import 'ui/styles/globals.css'
import { AlertProvider } from 'ui'
import { cn } from 'ui/lib/utils'

export const metadata: Metadata = {
  title: 'Red Virtual Web App',
}

const inter = Inter({ subsets: ['latin'] })

const RootLayout = async ({ children }: { children: React.ReactNode }) => {
  return (
    <html lang="es">
      <QueryClientWrapper>
        <body className={cn(`${inter.className} h-screen`)}>
          <link rel="icon" href="/favicon.ico" sizes="any" />
          <AlertProvider>
            {children}
          </AlertProvider>
        </body>
      </QueryClientWrapper>
    </html>
  )
}

export default RootLayout
