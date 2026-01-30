'use client'

import { OfferorStoreStatus } from 'domain-clean/enums'
import { Home, X } from 'lucide-react'
import React, { Fragment, useState } from 'react'
import { ControlledDropDownFilter } from 'src/app/(authenticated)/_components/filters/controlled/controlled-dropdown-filter'
import { ControlledLocationFilters } from 'src/app/(authenticated)/_components/filters/controlled/controlled-location-filters'
import ControlledPagination from 'src/app/(authenticated)/_components/filters/controlled/controlled-pagination'
import { ControlledSearchFilter } from 'src/app/(authenticated)/_components/filters/controlled/controlled-search-filter'
import { communeTranslation, offerorStoreStatusTranslation, regionTranslation } from 'translations'

import {
  Drawer,
  DrawerContent,
  Button,
  H1,
  DrawerHeader,
  DrawerClose,
  Card,
  CardContent,
  H2,
  Separator,
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
  H3,
  KeyValuePair,
  AccordionDataTable,
  useAlertContext,
  ConfirmInactivateDialog,
} from 'ui'

import { inactivateOfferorStoreAction } from '../../_actions/inactivate-offeror-store.action'
import { useOfferorStoresListFetcher } from '../../_fetchers/use-get-offeror-stores-list.fetcher'
import { CreateOfferorStoreForm } from '../forms/create-offeror-store-form'
import { getOfferorStoresColumns, OfferorStoreColumns } from '../offeror-store-list.columns'
import { OfferorStoreDataDrawer } from './offeror-store-data-drawer'

interface StoresOfferorDrawerProps {
  title: string
  open?: boolean
  onOpenChange?: (open: boolean) => void
  offerorId: string
  offerorData?: KeyValuePair[]
}

export function StoresOfferorDrawer({
  title,
  open,
  onOpenChange,
  offerorId,
  offerorData,
}: StoresOfferorDrawerProps) {
  const [page, setPage] = useState<number>(1)
  const [searchFilter, setSearchFilter] = useState<string>('')
  const [statusFilter, setStatusFilter] = useState<string>('')
  const [regionFilter, setRegionFilter] = useState<string>('')
  const [communeFilter, setCommuneFilter] = useState<string>('')
  const [offerorStoreToDelete, setOfferorStoreToDelete] = useState<OfferorStoreColumns | null>(null)
  const [isDataDrawerOpen, setIsDataDrawerOpen] = useState<boolean>(false)
  const [activeTab, setActiveTab] = useState<'information' | 'contacts' | 'users'>('information')
  const [offerorStoreId, setOfferorStoreId] = useState<string>('')
  const { showSuccess, showError } = useAlertContext()

  const {
    data: offerorStoresList,
    isLoading,
    refetch: refetchOfferorStoresList,
  } = useOfferorStoresListFetcher({
    search: searchFilter,
    status: statusFilter,
    commune: communeFilter,
    region: regionFilter,
    page,
    offerorId,
  })

  React.useEffect(() => {
    setPage(1)
  }, [searchFilter, statusFilter, communeFilter, regionFilter])

  const statusOptions = Object.values(OfferorStoreStatus).map((status) => ({
    id: status,
    value: offerorStoreStatusTranslation[status],
  }))

  function showContactsOfferorStoreDrawer(id: string) {
    setOfferorStoreId(id)
    setActiveTab('contacts')
    setIsDataDrawerOpen(true)
  }

  function showUsersOfferorStoreDrawer(id: string) {
    setOfferorStoreId(id)
    setActiveTab('users')
    setIsDataDrawerOpen(true)
  }

  function showEditOfferorStoreDrawer(id: string) {
    setOfferorStoreId(id)
    setActiveTab('information')
    setIsDataDrawerOpen(true)
  }

  function handleDeleteOfferorStore(offerorStoreId: string) {
    const offerorStore = offerorStoresList?.offerorStores.find(
      (store) => store.id === offerorStoreId,
    )
    if (!offerorStore) return
    setOfferorStoreToDelete(offerorStore)
  }

  async function confirmDelete(deletedReason?: string) {
    if (!offerorStoreToDelete) return

    const result = await inactivateOfferorStoreAction(offerorStoreToDelete.id, deletedReason)

    if (result.success) {
      setOfferorStoreToDelete(null)
      showSuccess('Local de Oferente inactivado', result.message)
      refetchOfferorStoresList()
    } else {
      showError('Error al eliminar local de oferente', result.message)
    }
  }

  return (
    <Drawer direction="right" open={open} onOpenChange={onOpenChange}>
      <DrawerContent className="h-screen gap-4 overflow-y-auto overflow-x-hidden rounded-l-xl px-5 pb-14 pt-5">
        <DrawerHeader>
          <div className="flex flex-row justify-between">
            <div className="flex flex-row items-center gap-2">
              <Home size={20} />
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
            <Accordion type="single" collapsible className="w-full" defaultValue="item-1">
              <AccordionItem value={'item-1'}>
                <AccordionTrigger className="p-0">
                  <H2 className="text-base font-semibold">Información</H2>
                </AccordionTrigger>
                <AccordionContent className="mt-5 flex flex-col gap-4 text-balance">
                  {offerorData?.map((item, i) => (
                    <Fragment key={i}>
                      <Separator />
                      <div className="flex flex-row">
                        <span className="w-1/4">
                          <H3 className="font-semibold text-secondary-foreground">{item.label}</H3>
                        </span>
                        <H3 className="font-normal">{item.value}</H3>
                      </div>
                    </Fragment>
                  ))}
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </CardContent>
        </Card>
        <Card className="gap-5 p-5">
          <CardContent>
            <div className="flex flex-col gap-5">
              <div className="flex flex-col gap-5">
                <H2 className="text-base font-semibold">Listado de locales del oferente</H2>
              </div>
              <div className="flex flex-row flex-wrap gap-2">
                <ControlledSearchFilter
                  searchState={searchFilter}
                  setSearchState={setSearchFilter}
                  className="w-[300px]"
                />
                <ControlledDropDownFilter
                  title="Estado"
                  dropDownValues={statusOptions}
                  setFilterState={setStatusFilter}
                />
                <ControlledLocationFilters
                  regionState={regionFilter}
                  setRegionState={setRegionFilter}
                  setCommuneState={setCommuneFilter}
                />
              </div>
              <AccordionDataTable<OfferorStoreColumns, unknown>
                columns={getOfferorStoresColumns(
                  showContactsOfferorStoreDrawer,
                  showUsersOfferorStoreDrawer,
                  showEditOfferorStoreDrawer,
                  handleDeleteOfferorStore,
                )}
                data={
                  offerorStoresList?.offerorStores.map((store) => ({
                    id: store.id,
                    offerorId,
                    internalCode: store.internalCode ?? '-',
                    name: store.name,
                    commune: store.commune ? communeTranslation[store.commune] : '-',
                    region: store.region ? regionTranslation[store.region] : '-',
                    status: store.status,
                    addressStreet: store.addressStreet ?? null,
                    addressNumber: store.addressNumber ?? null,
                  })) ?? []
                }
                getAccordionData={(store) => [
                  { label: 'ID', value: '-' },
                  { label: 'Nombre', value: store.name ?? '-' },
                  { label: 'Cantidad', value: '-' },
                  { label: 'Cantidad Embalaje', value: '-' },
                  { label: 'Código Local', value: store.internalCode ?? '-' },
                  { label: 'Calle', value: store.addressStreet ?? '-' },
                  { label: 'Número', value: store.addressNumber ?? '-' },
                  { label: 'Comuna', value: store.commune ?? '-' },
                  { label: 'Región', value: '-' },
                  { label: 'Estado', value: offerorStoreStatusTranslation[store.status] ?? '-' },
                ]}
                page={offerorStoresList?.pagination.currentPage ?? 1}
                pageSize={5}
                total={offerorStoresList?.pagination.totalCount ?? 0}
                loading={isLoading}
                baseRedirectUrl="/offerors"
                hiddenColumns={[]}
                hidePagination
              />
              {offerorStoresList?.pagination && (
                <ControlledPagination
                  {...offerorStoresList.pagination}
                  pageSize={5}
                  setPage={setPage}
                />
              )}
            </div>
          </CardContent>
        </Card>
        <Card className="gap-5 p-5">
          <CardContent>
            <div className="flex flex-col gap-5">
              <div className="flex flex-col gap-5">
                <H2 className="text-base font-semibold">Crear Local</H2>
              </div>
              <CreateOfferorStoreForm offerorId={offerorId} />
            </div>
          </CardContent>
        </Card>
      </DrawerContent>
      <OfferorStoreDataDrawer
        open={isDataDrawerOpen}
        activeTab={activeTab}
        onOpenChange={setIsDataDrawerOpen}
        onTabChange={setActiveTab}
        offerorStoreId={offerorStoreId}
      />
      <ConfirmInactivateDialog
        open={!!offerorStoreToDelete}
        onOpenChange={() => setOfferorStoreToDelete(null)}
        itemName={offerorStoreToDelete?.name}
        onConfirm={confirmDelete}
        inactivatedReasonPlaceholder="Ej: Oferente ya no activo, error en datos..."
      />
    </Drawer>
  )
}
