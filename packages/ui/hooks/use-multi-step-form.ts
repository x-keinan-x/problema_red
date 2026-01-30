'use client'

import { useState } from 'react'
import { FieldValues, Path, UseFormReturn } from 'react-hook-form'

interface StepConfig<T extends FieldValues> {
  fields: Path<T>[]
  onNext?: (form: UseFormReturn<T>) => void | Promise<void>
}

interface UseMultiStepFormOptions<T extends FieldValues> {
  totalSteps: number
  stepConfigs: StepConfig<T>[]
  form: UseFormReturn<T>
}

export function useMultiStepForm<T extends FieldValues>({
  totalSteps,
  stepConfigs,
  form,
}: UseMultiStepFormOptions<T>) {
  const [step, setStep] = useState(1)

  const nextStep = async () => {
    const currentStepIndex = step - 1
    const stepConfig = stepConfigs[currentStepIndex]

    if (!stepConfig) {
      return
    }

    const valid = await form.trigger(stepConfig.fields, {
      shouldFocus: true,
    })

    if (valid) {
      if (stepConfig.onNext) {
        await stepConfig.onNext(form)
      }
      setStep((s) => s + 1)
    }
  }

  const prevStep = () => {
    if (step > 1) {
      setStep((s) => s - 1)
    }
  }

  const goToStep = (targetStep: number) => {
    if (targetStep >= 1 && targetStep <= totalSteps) {
      setStep(targetStep)
    }
  }

  const reset = () => {
    setStep(1)
  }

  return {
    step,
    totalSteps,
    nextStep,
    prevStep,
    goToStep,
    reset,
    isFirstStep: step === 1,
    isLastStep: step === totalSteps,
  }
}
