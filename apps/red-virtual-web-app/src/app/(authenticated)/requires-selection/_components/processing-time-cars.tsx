'use client'

import { formatDateToDDMMYYYY } from 'dates'

import { Card, CardContent, H2, ReadOnlyField } from 'ui'

import { UpdateProcessingTimeFormSchema } from './forms/update-processing-time-form-schema'

interface ProcessingTimeCardProps {
  processingTimeValues?: Partial<UpdateProcessingTimeFormSchema>
}

export function ProcessingTimeCard({ processingTimeValues }: ProcessingTimeCardProps) {
  return (
    <Card>
      <CardContent>
        <div className="flex flex-col gap-5">
          <div className="flex flex-row items-center gap-2.5">
            <H2 className="text-base font-semibold">Inicio procesamiento</H2>
          </div>
          <div className="grid grid-cols-2 gap-40 px-5">
            <ReadOnlyField
              label="Fecha inicio procesamiento"
              value={
                processingTimeValues?.processStartDate
                  ? formatDateToDDMMYYYY(processingTimeValues?.processStartDate)
                  : '-'
              }
            />
            <ReadOnlyField
              label="Horario inicio procesamiento"
              value={processingTimeValues?.processStartTime ?? '-'}
            />
          </div>
          <div className="flex flex-row items-center gap-2.5">
            <H2 className="text-base font-semibold">Fin procesamiento</H2>
          </div>
          <div className="grid grid-cols-2 gap-40 px-5">
            <ReadOnlyField
              label="Fecha finalización procesamiento"
              value={
                processingTimeValues?.processFinishDate
                  ? formatDateToDDMMYYYY(processingTimeValues?.processFinishDate)
                  : '-'
              }
            />
            <ReadOnlyField
              label="Horario finalización procesamiento"
              value={processingTimeValues?.processFinishTime ?? '-'}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
