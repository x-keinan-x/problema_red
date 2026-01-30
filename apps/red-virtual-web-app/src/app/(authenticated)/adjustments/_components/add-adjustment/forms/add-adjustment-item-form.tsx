'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { AdjustmentType } from 'domain-clean/enums'
import { useRouter } from 'next/navigation'
import { SubmitHandler, useForm } from 'react-hook-form'
import { useGetInventoryAdjustmentReasonsFetcher } from 'src/app/(authenticated)/adjustments/_fetchers/use-list-inventory-adjustment-reasons'

import {
  Card,
  CardContent,
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
  Button,
  Textarea,
  NumericInput,
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from 'ui'

import {
  addAdjustmentItemFormSchema,
  AddAdjustmentItemFormSchema,
} from './add-adjustment-item-form-schema'

interface AddAdjustmentItemFormProps {
  onChange?: (open: boolean) => void
  handleSetPreValidationRows?: (adjustmentInfo: AddAdjustmentItemFormSchema) => void
  isNegativeAdjustment?: boolean
}

export function AddAdjustmentItemForm({
  onChange,
  handleSetPreValidationRows,
  isNegativeAdjustment = true,
}: AddAdjustmentItemFormProps) {
  const router = useRouter()

  const { data: inventoryAdjustmentReasons } = useGetInventoryAdjustmentReasonsFetcher(
    isNegativeAdjustment ? AdjustmentType.NEGATIVE : AdjustmentType.POSITIVE,
  )

  const handleOnChange = () => {
    onChange?.(false)
  }

  const onSubmit: SubmitHandler<AddAdjustmentItemFormSchema> = async (data) => {
    handleSetPreValidationRows?.(data)
    router.refresh()
    handleOnChange()
  }

  const form = useForm<AddAdjustmentItemFormSchema>({
    resolver: zodResolver(addAdjustmentItemFormSchema),
  })

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <Card className="gap-5 p-5">
          <CardContent>
            <div className="flex flex-col gap-5">
              <div className="flex flex-col gap-5">
                <div className="grid grid-cols-2 gap-5">
                  <FormField
                    control={form.control}
                    name="quantity"
                    render={({ field }) => (
                      <FormItem className="space-y-1">
                        <FormLabel>Cantidad</FormLabel>
                        <FormControl>
                          <NumericInput
                            {...field}
                            placeholder="Cantidad"
                            onValueChange={(values) => field.onChange(values.floatValue)}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="reasonId"
                    render={({ field }) => (
                      <FormItem className="space-y-1">
                        <FormLabel>Motivo</FormLabel>
                        <FormControl>
                          <Select
                            value={field.value}
                            onValueChange={(value) => {
                              field.onChange(value)
                              const selected = inventoryAdjustmentReasons?.find(
                                (r) => r.id === value,
                              )
                              form.setValue('reasonLabel', selected?.label ?? null)
                            }}
                          >
                            <SelectTrigger className="w-full">
                              <SelectValue placeholder="Selecciona un motivo" />
                            </SelectTrigger>

                            <SelectContent>
                              {inventoryAdjustmentReasons?.map((reason) => (
                                <SelectItem key={reason.id} value={reason.id}>
                                  {reason.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <FormField
                  control={form.control}
                  name="observation"
                  render={({ field }) => (
                    <FormItem className="space-y-1">
                      <FormLabel>Observaciones</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Observaciones sobre la merma del ítem"
                          className="min-h-[80px]"
                          {...field}
                          value={field.value ?? undefined}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className="flex justify-end">
                <div className="flex flex-row gap-4">
                  <Button type="button" variant="secondary" onClick={handleOnChange}>
                    Cancelar
                  </Button>
                  <Button type="submit" variant="primary">
                    Agregar
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </form>
    </Form>
  )
}
