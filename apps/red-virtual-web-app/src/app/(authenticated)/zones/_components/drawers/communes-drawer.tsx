'use client'

import { Commune } from 'domain-clean/enums'
import { MapPin, X } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'

import {
  Drawer,
  DrawerContent,
  Button,
  H1,
  DrawerHeader,
  DrawerClose,
  Card,
  CardContent,
  useAlertContext,
} from 'ui'

import { updateZoneCommunesAction } from '../../_actions/update-zone-communes.action'
import { getRegionsByCommunes } from '../../_utils/get-regions-by-communes'
import ZoneCommuneListTable from '../zone-communes-list.table'

const DEFAULT_PAGE = 1
const DEFAULT_PAGE_SIZE = 10

interface ZoneCommunesDrawerProps {
  title: string
  open?: boolean
  onOpenChange?: (open: boolean) => void
  zoneId?: string
  communesData?: Commune[]
}

export function ZoneCommunesDrawer({
  title,
  open,
  onOpenChange,
  zoneId,
  communesData = [],
}: ZoneCommunesDrawerProps) {
  const [searchTerm, setSearchTerm] = useState('')
  const [currentPage, setCurrentPage] = useState<number>(DEFAULT_PAGE)
  const [pageSize, setPageSize] = useState<number>(DEFAULT_PAGE_SIZE)
  const [activeCommunes, setActiveCommunes] = useState<Commune[]>(communesData)
  const [isLoading, setIsLoading] = useState(false)

  const { showError, showSuccess } = useAlertContext()

  const allCommunes = Object.values(Commune)

  const activeCommunesSet = useMemo(() => new Set(activeCommunes), [activeCommunes])

  const handleSaveChanges = async () => {
    setIsLoading(true)
    try {
      if (!zoneId) throw new Error('Id is required')
      const regions = getRegionsByCommunes(activeCommunes)
      const result = await updateZoneCommunesAction({
        id: zoneId,
        communes: activeCommunes,
        regions,
      })

      if (result.success) {
        showSuccess('Comunas actualizadas correctamente')
        onOpenChange?.(false)
      } else {
        showError('Error', result.message)
      }
    } catch {
      showError('Error', 'Error interno del servidor')
    } finally {
      setIsLoading(false)
    }
  }

  const toggleCommune = (commune: Commune, active: boolean) => {
    setActiveCommunes((prev) => {
      if (active) {
        return prev.includes(commune) ? prev : [...prev, commune]
      }

      return prev.filter((c) => c !== commune)
    })
  }

  useEffect(() => {
    setActiveCommunes(communesData)
  }, [communesData])

  const { data, totalCount } = useMemo(() => {
    const normalizedSearch = searchTerm?.trim().toLowerCase()

    const filtered = normalizedSearch
      ? allCommunes.filter((item) => item.toLowerCase().includes(normalizedSearch))
      : allCommunes

    const start = (currentPage - 1) * pageSize
    const end = start + pageSize

    return {
      data: filtered.slice(start, end).map((item) => ({
        name: item,
        active: activeCommunesSet.has(item),
      })),
      totalCount: filtered.length,
    }
  }, [allCommunes, activeCommunesSet, currentPage, pageSize, searchTerm])

  return (
    <Drawer direction="right" open={open} onOpenChange={onOpenChange}>
      <DrawerContent className="h-screen gap-4 overflow-y-auto overflow-x-hidden rounded-l-xl px-5 pb-14 pt-5">
        <DrawerHeader>
          <div className="flex flex-row justify-between">
            <div className="flex flex-row items-center gap-2">
              <MapPin size={20} />
              <H1 className="text-lg font-semibold">{title}</H1>
            </div>
            <DrawerClose asChild>
              <Button variant="link">
                <X size={20} />
              </Button>
            </DrawerClose>
          </div>
        </DrawerHeader>
        <Card className="gap-5 p-5">
          <CardContent>
            <ZoneCommuneListTable
              data={data ?? []}
              pagination={{
                currentPage,
                pageSize,
                totalCount,
              }}
              setCurrentPage={setCurrentPage}
              setPageSize={setPageSize}
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              onToggleCommune={toggleCommune}
            />
          </CardContent>
        </Card>
        <div className="flex justify-end">
          <Button variant="primary" onClick={handleSaveChanges} loading={isLoading}>
            Guardar cambios
          </Button>
        </div>
      </DrawerContent>
    </Drawer>
  )
}
