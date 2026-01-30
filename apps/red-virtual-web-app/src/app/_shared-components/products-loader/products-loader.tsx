'use client'

import { useState } from 'react'
import {
  useListProductsFetcher,
  ListProductsResponse,
} from 'src/app/(authenticated)/products/_fetchers/use-list-products.fetcher'

import { Button } from 'ui'

export const ProductsLoader = () => {
  const [buttonPressed, setButtonPressed] = useState(false)

  const { data: products, isLoading, error } = useListProductsFetcher({ buttonPressed })

  const handleGetProducts = async () => {
    setButtonPressed(true)
  }

  return (
    <div className="space-y-4">
      <Button
        onClick={handleGetProducts}
        loading={isLoading}
        variant="secondary"
        className="w-full"
      >
        Cargar Productos
      </Button>

      {error && (
        <div className="rounded-md border border-destructive/20 bg-destructive/10 p-3">
          <p className="text-sm font-medium text-destructive">Error de productos:</p>
          <p className="text-sm text-destructive">{error.message}</p>
        </div>
      )}

      {products && products.length > 0 && (
        <div className="rounded-md border bg-card p-4">
          <h3 className="mb-3 text-sm font-medium text-card-foreground">
            Productos disponibles ({products.length})
          </h3>
          <div className="h-64 space-y-2 overflow-y-auto pr-2">
            {products.map((product: ListProductsResponse) => (
              <div
                key={product.id}
                className="rounded bg-muted p-3 text-left text-sm text-muted-foreground transition-colors hover:bg-muted/80"
              >
                <div className="font-medium text-foreground">{product.name}</div>
                <div className="text-xs opacity-70">ID: {product.id}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
