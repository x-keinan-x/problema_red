import { User, X } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { useForm } from 'react-hook-form'

import {
  Button,
  Card,
  CardContent,
  CardHeader,
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  H1,
  H2,
  P,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  useAlertContext,
} from 'ui'

import { assignSocialWorkerToVisitAction } from '../../_actions/assign-social-worker-to-visit.action'
import { useGetVisitWithAssignedUser } from '../../../_fetchers/use-get-visit-with-assigned-user.fetcher'

interface SocialWorkerFormData {
  assignedUserId: string
}

interface SocialWorkersDrawerProps {
  open?: boolean
  onOpenChange?: (open: boolean) => void
  supervisionVisitId: string
  socialWorkerUsers: { id: string; rut: string; fullName: string }[]
}

export const SocialWorkersDrawer = ({
  open,
  onOpenChange,
  supervisionVisitId,
  socialWorkerUsers, // se obtiene en padre desde un getUsersFetcher en el componente padre
}: SocialWorkersDrawerProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const router = useRouter()

  const { data: supervisionVisit, refetch } = useGetVisitWithAssignedUser(supervisionVisitId)

  const { showError, showSuccess } = useAlertContext()

  const form = useForm<SocialWorkerFormData>()

  const onClose = () => {
    form.reset()
  }

  const onSubmit = async (data: SocialWorkerFormData) => {
    setIsSubmitting(true)
    const result = await assignSocialWorkerToVisitAction({
      supervisionVisitId,
      assignedUserId: data.assignedUserId,
    })

    if (result.success) {
      showSuccess(result.message)
      onClose()
      router.refresh()
    } else {
      showError(result.message)
      onClose()
    }
    refetch()

    setIsSubmitting(false)
  }

  return (
    <Drawer direction="right" open={open} onOpenChange={onOpenChange}>
      <DrawerContent className="h-screen gap-4 overflow-y-auto overflow-x-hidden rounded-l-xl px-5 pb-14 pt-5">
        <DrawerHeader>
          <div className="flex flex-row justify-between">
            <div className="flex flex-row items-center gap-2">
              <User />
              <H1 className="text-lg font-semibold">Trabajadora social</H1>
            </div>
            <DrawerClose asChild>
              <Button variant="link">
                <X size={20} />
              </Button>
            </DrawerClose>
          </div>
        </DrawerHeader>
        <Card className="gap-5 p-5">
          <CardHeader className="p-0">
            <H2 className="text-base font-semibold">Asignar trabajadora social</H2>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form className="" onSubmit={form.handleSubmit(onSubmit)}>
                <div className="grid grid-cols-3 gap-5">
                  <FormField
                    control={form.control}
                    name={'assignedUserId'}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{'Trabajadora social'}</FormLabel>
                        <Select
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                          {...field}
                        >
                          <FormControl>
                            <SelectTrigger className="w-full">
                              <SelectValue placeholder={'Trabajadora social'} />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {socialWorkerUsers?.map((user) => (
                              <SelectItem key={user.id} value={user.id}>
                                {`${user.rut} - ${user.fullName}`}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </FormItem>
                    )}
                  />
                  <div className="flex justify-end">
                    <Button type="submit" variant="primary" loading={isSubmitting}>
                      Guardar
                    </Button>
                  </div>
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>
        <Card className="gap-5 p-5">
          <CardHeader className="p-0">
            <H2 className="text-base font-semibold">Información trabajadora social</H2>
          </CardHeader>
          <CardContent>
            <div className="flex flex-row items-center gap-3 py-4">
              <span className="w-1/5">
                <P className="font-semibold text-secondary-foreground">
                  {supervisionVisit?.assignedUser?.fullName}
                </P>
              </span>
            </div>
          </CardContent>
        </Card>
      </DrawerContent>
    </Drawer>
  )
}
