'use client'

import { useQueryClient } from '@tanstack/react-query'
import { MessageSquare, Loader2, X } from 'lucide-react'
import React, { useEffect, useState, useCallback } from 'react'

import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerClose,
  Button,
  H1,
  H2,
  Card,
  CardContent,
} from 'ui'

import { createInteractionAction } from '../../_actions/create-interaction.action'
import { getOfferorInteractionsFetcher } from '../../_fetchers/get-offeror-interactions.fetcher'
import {
  mapOfferorInteractionsToDisplayData,
  InteractionDisplayData,
} from '../../_utils/map-offeror-interactions-to-display-data'
import { ControlledSearchFilter } from '../../../_components/filters/controlled/controlled-search-filter'
import { CreateInteractionFormData } from '../forms/create-interaction-schema'
import { ExpandableInteractionForm } from '../forms/expandable-interaction-form'

interface OfferorInteractionsDrawerProps {
  title: string
  open: boolean
  onOpenChange: (open: boolean) => void
  offerorId: string
  offerorName?: string
}

export const OfferorInteractionsDrawer: React.FC<OfferorInteractionsDrawerProps> = ({
  title,
  open,
  onOpenChange,
  offerorId,
  offerorName,
}) => {
  const [interactions, setInteractions] = useState<InteractionDisplayData[]>([])
  const [loading, setLoading] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const queryClient = useQueryClient()

  const fetchInteractions = useCallback(async () => {
    setLoading(true)
    try {
      const interactionsData = await getOfferorInteractionsFetcher(offerorId)
      const mappedInteractions = mapOfferorInteractionsToDisplayData(interactionsData)
      setInteractions(mappedInteractions)
    } catch {
      setInteractions([])
    } finally {
      setLoading(false)
    }
  }, [offerorId])

  useEffect(() => {
    if (open && offerorId) {
      fetchInteractions()
    }
  }, [open, offerorId, fetchInteractions])

  const filteredInteractions = interactions.filter(
    (item) =>
      item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.registeredBy.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const handleFormSubmit = async (data: CreateInteractionFormData) => {
    try {
      await createInteractionAction(offerorId, data)
      // Invalidar queries para actualizar automáticamente
      queryClient.invalidateQueries({ queryKey: ['get-offeror-interactions', offerorId] })
      fetchInteractions() // Refresh the list
      onOpenChange(false)
    } catch {
      // Error handling is done in the ExpandableInteractionForm
    }
  }

  return (
    <Drawer direction="right" open={open} onOpenChange={onOpenChange}>
      <DrawerContent className="gap-4 rounded-l-xl px-5 pb-14 pt-5">
        <DrawerHeader>
          <div className="flex flex-row justify-between">
            <div className="flex flex-row items-center gap-2">
              <MessageSquare size={20} />
              <H1 className="text-lg font-semibold">{title}</H1>
            </div>
            <DrawerClose asChild>
              <Button variant="link">
                <X size={20} />
              </Button>
            </DrawerClose>
          </div>
          <H2 className="text-sm text-muted-foreground">
            Interacciones de comunicación - Oferente: {offerorName || 'Cargando...'}
          </H2>
        </DrawerHeader>

        <div className="flex h-full flex-col gap-3 overflow-hidden">
          {/* Barra de búsqueda */}
          <div className="shrink-0">
            <ControlledSearchFilter
              placeholder="Buscar interacciones..."
              searchState={searchTerm}
              setSearchState={setSearchTerm}
            />
          </div>

          {/* Formulario expandible */}
          <div className="shrink-0">
            <ExpandableInteractionForm onSubmit={handleFormSubmit} loading={loading} />
          </div>

          {/* Lista de interacciones */}
          <Card className="flex-1 overflow-hidden">
            <CardContent className="h-full p-0">
              {loading ? (
                <div className="flex h-full items-center justify-center">
                  <Loader2 className="size-6 animate-spin text-muted-foreground" />
                </div>
              ) : filteredInteractions.length === 0 ? (
                <div className="flex h-full items-center justify-center text-muted-foreground">
                  {searchTerm ? 'No se encontraron resultados' : 'No hay interacciones registradas'}
                </div>
              ) : (
                <div className="h-full overflow-y-auto">
                  <div className="divide-y">
                    {filteredInteractions.map((interaction) => (
                      <div key={interaction.id} className="flex items-start gap-4 p-4">
                        <div className="flex min-w-0 flex-1 flex-col gap-1">
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-medium text-foreground">
                              {interaction.type}
                            </span>
                            <span className="text-sm text-muted-foreground">
                              {interaction.date}
                            </span>
                          </div>
                          <span className="text-sm text-muted-foreground">
                            {interaction.description}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            Registrado por: {interaction.registeredBy}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </DrawerContent>
    </Drawer>
  )
}
