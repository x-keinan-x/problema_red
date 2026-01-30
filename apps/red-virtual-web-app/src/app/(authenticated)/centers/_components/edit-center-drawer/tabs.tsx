import { CenterWithRelations } from 'domain-clean/center/center.entity'

import { BeneficiariesTable } from './beneficiaries-table'
import { CenterContactsTable } from './center-contacts-table'
import { CenterInventoryTable } from './center-inventory-table'
import { CenterUsersTable } from './center-users-table'
import { DrawerMode } from './edit-center-drawer'
import { GeneralInformationTable } from './general-information-table'
import { NonFoodTable } from './non-food-table'

export const getEditCenterTabs = (
  data: CenterWithRelations,
  loading?: boolean,
  mode?: DrawerMode,
  onCenterInfoChange?: () => void,
) => [
  {
    value: 'information',
    label: 'Información General',
    content: <GeneralInformationTable data={data} loading={loading} mode={mode} onCenterInfoChange={onCenterInfoChange} />,
  },
  {
    value: 'beneficiaries',
    label: 'Beneficiarios / Raciones',
    content: <BeneficiariesTable data={data} loading={loading} mode={mode} onCenterInfoChange={onCenterInfoChange} />,
  },
  {
    value: 'contacts',
    label: 'Contactos',
    content: <CenterContactsTable data={data} loading={loading} mode={mode} onCenterInfoChange={onCenterInfoChange} />,
  },
  {
    value: 'users',
    label: 'Usuarios',
    content: <CenterUsersTable data={data} loading={loading} mode={mode} onCenterInfoChange={onCenterInfoChange} />,
  },
  {
    value: 'no-food',
    label: 'No alimentos',
    content: <NonFoodTable data={data} loading={loading} mode={mode} onCenterInfoChange={onCenterInfoChange} />,
  },
  {
    value: 'inventory',
    label: 'Inventario',
    content: <CenterInventoryTable data={data} loading={loading} mode={mode} onCenterInfoChange={onCenterInfoChange} />,
  },
]
