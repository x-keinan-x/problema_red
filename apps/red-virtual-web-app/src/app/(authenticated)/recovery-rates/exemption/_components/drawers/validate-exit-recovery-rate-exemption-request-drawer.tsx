'use client'

import { RecoveryRateExemptionRequestStatus } from 'domain-clean/enums'
import { Loader2, X } from 'lucide-react'
import { useTransition } from 'react'

import {
  Drawer,
  DrawerContent,
  Button,
  H1,
  DrawerHeader,
  DrawerClose,
  Card,
  CardHeader,
  CardContent,
  H2,
  H3,
  P,
  Separator,
  useAlertContext,
} from 'ui'

import { validateExitRecoveryRateExemptionRequestAction } from '../../_actions/validate-exit-recovery-rate-exemption-request.action'
import { useGetExitRecoveryRateExemptionRequestFetcher } from '../../_fetchers/use-get-exit-recovery-rate-exemption-request.fetcher'
import { exitRecoveryRateExemptionRequestDataToRowInformation } from '../../_utils/exit-recovery-rate-exemption-request-data-to-row-information'
import { transformExitRecoveryRateExemptionDataToTable } from '../../_utils/transform-exit-recovery-rate-exemption-data-to-table'
import { ExitDispatchGuideItemsTable } from '../exit-dispatch-guide-items.table'

interface ValidateExitRecoveryRateExemptionRequestDrawerProps {
  open?: boolean
  onOpenChange?: (open: boolean) => void
  id: string
}

export function ValidateExitRecoveryRateExemptionRequestDrawer({
  open,
  onOpenChange,
  id,
}: ValidateExitRecoveryRateExemptionRequestDrawerProps) {
  const { data, isLoading } = useGetExitRecoveryRateExemptionRequestFetcher(id)
  const [isPending, startTransition] = useTransition()
  const { showError, showSuccess } = useAlertContext()

  const dataToTable = transformExitRecoveryRateExemptionDataToTable(data)
  const rowInformation = exitRecoveryRateExemptionRequestDataToRowInformation(data)

  const handleValidate = (status: RecoveryRateExemptionRequestStatus) => {
    startTransition(async () => {
      const result = await validateExitRecoveryRateExemptionRequestAction(id, status)

      if (result.success) {
        showSuccess('Solicitud validada', result.message)
        onOpenChange?.(false)
      } else {
        showError('Error al validar', result.message)
      }
    })
  }

  return (
    <Drawer direction="right" open={open} onOpenChange={onOpenChange}>
      <DrawerContent className="h-screen gap-4 overflow-y-auto overflow-x-hidden rounded-l-xl px-5 pb-14 pt-5">
        <DrawerHeader>
          <div className="flex flex-row justify-between">
            <div className="flex flex-row items-center gap-2">
              <H1 className="text-lg font-semibold">Validar Solicitud de Excepción de Tasa de Recuperación</H1>
            </div>
            <DrawerClose asChild>
              <Button variant="link">
                <X size={20} />
              </Button>
            </DrawerClose>
          </div>
        </DrawerHeader>

        {isLoading ? (
          <div className="flex justify-center py-10">
            <Loader2 className="size-6 animate-spin text-muted-foreground" />
          </div>
        ) : (
          <div className="space-y-6">
            <Card className="rounded-lg border bg-white">
              <CardHeader className="p-0">
                <H2 className="text-base font-medium">Información de la Solicitud</H2>
              </CardHeader>
              <CardContent>
                {rowInformation.map((rowInfo, index) => (
                  <div key={index}>
                    {index > 0 && <Separator className="mb-0 w-full" orientation="horizontal" />}
                    <div className="flex flex-row items-center gap-3 py-4">
                      <span className="w-1/5">
                        <H3 className="font-medium text-muted-foreground">{rowInfo.label}</H3>
                      </span>
                      <P className="text-sm">{rowInfo.value}</P>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="rounded-lg border bg-white">
              <CardHeader className="p-0">
                <H2 className="text-base font-semibold">Items de la Guía de Despacho</H2>
              </CardHeader>
              <CardContent>
                <ExitDispatchGuideItemsTable items={dataToTable?.exitDispatchGuideItems ?? []} />
              </CardContent>
            </Card>

            {data?.exitRecoveryRateExemptionRequest?.status === RecoveryRateExemptionRequestStatus.PENDING && (
              <div className="flex justify-end gap-3 py-4">
                <Button
                  variant="secondary"
                  onClick={() => handleValidate(RecoveryRateExemptionRequestStatus.REJECTED)}
                  disabled={isPending}
                >
                  Rechazar
                </Button>
                <Button
                  variant="primary"
                  onClick={() => handleValidate(RecoveryRateExemptionRequestStatus.APPROVED)}
                  disabled={isPending}
                >
                  Aceptar
                </Button>
              </div>
            )}
          </div>
        )}
      </DrawerContent>
    </Drawer>
  )
}
