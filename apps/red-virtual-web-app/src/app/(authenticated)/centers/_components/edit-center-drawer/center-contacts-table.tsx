'use client'

import { CenterWithRelations } from 'domain-clean/center/center.entity'
import { Pencil, Plus, X } from 'lucide-react'
import { useState } from 'react'

import {
  AccordionDataTable,
  Button,
  Card,
  CardContent,
  CardHeader,
  H2,
  KeyValuePair,
  useAlertContext,
} from 'ui'

import { deleteCenterContactAction } from '../../../os/_actions/delete-center-contact.action'
import { AddContactForm } from './add-contact-form'
import { CenterContactData, getCenterContactsListColumns } from './center-contacts-list.columns'
import { DrawerMode } from './edit-center-drawer'

interface CenterContactsTableProps {
  data: CenterWithRelations
  loading?: boolean
  mode?: DrawerMode
  onCenterInfoChange?: () => void
}

const getContactsAccordionData = (contact: CenterContactData): KeyValuePair[] => [
  { label: 'RUT', value: contact.rut ?? '-' },
  { label: 'Nombre', value: contact.fullName ?? '-' },
  { label: 'Tipo', value: contact.type ?? '-' },
  { label: 'Cargo', value: contact.role ?? '-' },
  { label: 'Email', value: contact.email ?? '-' },
  { label: 'Teléfono', value: contact.phone ?? '-' },
  { label: 'Vigente', value: contact.isActive ? 'Sí' : 'No' },
]

export function CenterContactsTable({ data, loading, mode, onCenterInfoChange }: CenterContactsTableProps) {
  const [isAddFormOpen, setIsAddFormOpen] = useState(false)
  const [editingContact, setEditingContact] = useState<CenterContactData | null>(null)
  const [isEditMode, setIsEditMode] = useState(false)
  const { showSuccess, showError } = useAlertContext()
  const contacts: CenterContactData[] = data?.centerContacts?.map(contact => ({
    id: contact.id,
    rut: contact.rut || '',
    fullName: contact.fullName || '',
    type: contact.type || '',
    role: contact.role || '',
    email: contact.email || '',
    phone: contact.phone || '',
    isActive: contact.isActive
  })) || []

  const handleDeleteContact = async (contact: CenterContactData) => {
    try {
      const result = await deleteCenterContactAction(contact.id)
      
      if (result.success) {
        showSuccess('Contacto eliminado', 'El contacto ya no está vigente')
        onCenterInfoChange?.()
      } else {
        showError('Error al eliminar contacto', result.message)
      }
    } catch {
      showError('Error al eliminar contacto', 'No se pudo eliminar el contacto')
    }
  }

  const openEditForm = (contact: CenterContactData) => {
    setEditingContact(contact)
    setIsEditMode(true)
    setIsAddFormOpen(true)
  }

  const closeForm = () => {
    setIsAddFormOpen(false)
    setEditingContact(null)
    setIsEditMode(false)
  }

  const columns = getCenterContactsListColumns({
    mode,
    onEditContact: openEditForm,
    onDeleteContact: handleDeleteContact,
  })

  return (
    <div className="space-y-4">
      <AddContactForm
        isOpen={isAddFormOpen}
        onClose={closeForm}
        onSubmit={() => onCenterInfoChange?.()}
        editContact={editingContact}
        isEditMode={isEditMode}
        centerId={data.id}
      />

      <Card className="gap-5 p-5">
        <CardHeader className="p-0">
          <div className="flex items-center justify-between">
            <H2 className="text-base font-semibold">Listado de Contactos del centro</H2>
            {mode !== 'view' && !isAddFormOpen && (
              <Button
                onClick={() => setIsAddFormOpen(true)}
                icon={<Plus size={16} />}
                variant="primary"
                size="sm"
              >
                Agregar
              </Button>
            )}
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <AccordionDataTable
            columns={columns}
            data={contacts}
            page={1}
            pageSize={10}
            total={contacts.length}
            loading={loading}
            hidePagination={true}
            getAccordionData={getContactsAccordionData}
            customActionButtons={(contact) => {
              if (mode === 'view') {
                return null
              }
              
              return (
                <div className="flex gap-1">
                  <Button
                    variant="secondary"
                    icon={<Pencil size={16} />}
                    className="px-2"
                    onClick={() => openEditForm(contact)}
                  />
                  <Button
                    variant="secondary"
                    icon={<X size={16} />}
                    className="px-2"
                    onClick={() => handleDeleteContact(contact)}
                  />
                </div>
              )
            }}
          />
        </CardContent>
      </Card>
    </div>
  )
}
