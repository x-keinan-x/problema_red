'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useQueryClient } from '@tanstack/react-query'
import { SocialOrganizationRequestRejectionReason, SocialOrganizationRequestStatus } from 'domain-clean/enums'
import { useForm } from 'react-hook-form'
import { socialOrganizationRequestRejectionReasonTranslation, socialOrganizationRequestStatusTranslation } from 'translations/enums'

import { 
  Button, 
  Card, 
  H2, 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue, 
  Textarea, 
  useAlertContext,
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from 'ui'

import { updateSocialOrganizationRequestStatusAction } from '../../_actions/update-social-organization-request-status.action'
import { 
  socialOrganizationRequestObservationsFormSchema,
  SocialOrganizationRequestObservationsFormValues
} from './social-organization-request-observations-schema'

interface SocialOrganizationRequestsObservationsProps {
  requestId: string
  currentStatus?: SocialOrganizationRequestStatus
  defaultRejectionReason?: SocialOrganizationRequestRejectionReason | null
  defaultObservations?: string | null
  onSuccess?: () => void
}

export function SocialOrganizationRequestsObservations({
  requestId,
  currentStatus,
  defaultRejectionReason,
  defaultObservations,
  onSuccess,
}: SocialOrganizationRequestsObservationsProps) {
  const { showError, showSuccess } = useAlertContext()
  const queryClient = useQueryClient()
  
  const form = useForm({
    resolver: zodResolver(socialOrganizationRequestObservationsFormSchema),
    defaultValues: {
      requestId,
      status: currentStatus || undefined,
      rejectionReason: defaultRejectionReason || undefined,
      observations: defaultObservations || undefined,
    },
  })

  const isLoading = form.formState.isSubmitting

  const handleSave = async (data: SocialOrganizationRequestObservationsFormValues) => {
    const result = await updateSocialOrganizationRequestStatusAction({
      requestId,
      status: data.status,
      rejectionReason: data.status === SocialOrganizationRequestStatus.REJECTED ? data.rejectionReason : null,
      observations: data.observations ?? '',
    })

    if (result.success) {
      showSuccess('Solicitud guardada', result.message)
      queryClient.invalidateQueries({ 
        queryKey: ['get-social-organization-request-detail', requestId] 
      })
      onSuccess?.()
    } else {
      showError('Error al guardar solicitud', result.message)
    }
  }

  return (
    <Form {...form}>
      <div className="flex h-screen flex-col gap-8">
        <div className="flex flex-col gap-3">
          <Card className="p-5">
            <H2 className="text-base font-semibold">Observaciones</H2>
            <div className="space-y-4">
              <FormField
                control={form.control}
                name="status"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Estado de la Solicitud</FormLabel>
                    <FormControl>
                      <Select value={field.value} onValueChange={field.onChange}>
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Seleccione el estado de la solicitud" />
                        </SelectTrigger>
                        <SelectContent>
                          {Object.entries(socialOrganizationRequestStatusTranslation).map(([key, value]) => (
                            <SelectItem key={key} value={key}>
                              {String(value)}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              {form.watch('status') === SocialOrganizationRequestStatus.REJECTED && (
                <FormField
                  control={form.control}
                  name="rejectionReason"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Motivo de Rechazo</FormLabel>
                      <FormControl>
                        <Select value={field.value} onValueChange={field.onChange}>
                          <SelectTrigger className="w-full">
                            <SelectValue placeholder="Seleccione el motivo del rechazo" />
                          </SelectTrigger>
                          <SelectContent>
                            {Object.entries(socialOrganizationRequestRejectionReasonTranslation).map(([key, value]) => (
                              <SelectItem key={key} value={key}>
                                {String(value)}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              )}
              <FormField
                control={form.control}
                name="observations"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Observaciones</FormLabel>
                    <FormControl>
                      <Textarea 
                        className="h-32"
                        placeholder="Ingrese sus observaciones aquí..."
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </Card>
        </div>

        <div className="sticky bottom-0 bg-white">
          <div className="flex justify-end gap-3">
            <Button 
              variant="primary"
              onClick={form.handleSubmit(handleSave)}
              disabled={isLoading}
              loading={isLoading}
            >
              Guardar Cambios
            </Button>
          </div>
        </div>
      </div>
    </Form>
  )
}
