'use client'

import { SocialOrganizationContactData } from 'domain-clean/social-organization-contact/social-organization-contact.entity'
import { Pencil, Plus, X } from 'lucide-react'
import { useState } from 'react'

import {
  AccordionDataTable,
  Button,
  useAlertContext,
} from 'ui'

import { softDeleteSocialOrganizationContactAction } from '../_actions/soft-delete-social-organization-contact.action'
import { AddSocialOrganizationContactForm } from './add-social-organization-contact-form'
import { SocialOrganizationContactRowData, getSocialOrganizationContactsListColumns, getContactsAccordionData } from './social-organization-contacts-list.columns'

interface SocialOrganizationContactsTableProps {
  data: SocialOrganizationContactData[]
  loading?: boolean
  socialOrganizationId: string
  onContactsChange?: () => void
}

export function SocialOrganizationContactsTable({ 
  data, 
  loading, 
  socialOrganizationId,
  onContactsChange 
}: SocialOrganizationContactsTableProps) {
  const [isAddFormOpen, setIsAddFormOpen] = useState(false)
  const [editingContact, setEditingContact] = useState<SocialOrganizationContactRowData | null>(null)
  const { showSuccess, showError } = useAlertContext()
  
  const contacts: SocialOrganizationContactRowData[] = data?.map(contact => ({
    id: contact.id,
    rut: contact.rut || null,
    firstName: contact.firstName || null,
    fatherLastName: contact.fatherLastName || null,
    motherLastName: contact.motherLastName || null,
    fullName: `${contact.firstName || ''} ${contact.fatherLastName || ''} ${contact.motherLastName || ''}`.trim() || '',
    type: contact.type || null,
    role: contact.role || null,
    email: contact.email || null,
    phone: contact.phone || null,
    isActive: contact.isActive
  })) || []

  const handleDeleteContact = async (contact: SocialOrganizationContactRowData) => {
    try {
      const result = await softDeleteSocialOrganizationContactAction(contact.id)
      
      if (result) {
        showSuccess('Contacto eliminado', 'El contacto ya no está vigente')
        onContactsChange?.()
      } else {
        showError('Error al eliminar contacto', 'No se pudo eliminar el contacto')
      }
    } catch (error) {
      showError('Error al eliminar contacto', error instanceof Error ? error.message : 'No se pudo eliminar el contacto')
    }
  }

  const openEditForm = (contact: SocialOrganizationContactRowData) => {
    setEditingContact(contact)
    setIsAddFormOpen(true)
  }

  const closeForm = () => {
    setIsAddFormOpen(false)
    setEditingContact(null)
  }

  const columns = getSocialOrganizationContactsListColumns()

  return (
    <div className="space-y-4">
      <AddSocialOrganizationContactForm
        isOpen={isAddFormOpen}
        onClose={closeForm}
        onSubmit={() => onContactsChange?.()}
        editContact={editingContact}
        isEditMode={!!editingContact}
        socialOrganizationId={socialOrganizationId}
      />

        <div className="flex items-center justify-between">
          <h2 className="text-lg font-medium leading-none text-gray-900">Listado de Contactos</h2>
        {!isAddFormOpen && (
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
      <hr className="border-t border-gray-200" />
      <div className="rounded-lg border border-gray-200">
        <AccordionDataTable
          columns={columns}
          data={contacts}
          page={1}
          pageSize={10}
          total={contacts.length}
          loading={loading}
          hidePagination={true}
          getAccordionData={getContactsAccordionData}
          customActionButtons={(contact) => (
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
          )}
        />
      </div>
    </div>
  )
}
