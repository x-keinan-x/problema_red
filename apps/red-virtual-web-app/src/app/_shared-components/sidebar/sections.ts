import { Permission } from 'domain-clean/enums'
import {
  Home,
  Users,
  Paperclip,
  Box,
  Search,
  Building2,
  Building,
  Truck,
  Clock,
  User,
  Inbox,
  Warehouse,
  Tag,
  PackageSearch,
  Clipboard,
  FileCog2,
  FileText,
  Store,
  BellRing,
  FilePenLine,
} from 'lucide-react'
import type { LucideProps } from 'lucide-react'

type SectionItem = { title: string; url: string; requiredPermission?: Permission }

export type SidebarSection = {
  key: string
  label: string
  icon: React.ComponentType<LucideProps>
  items?: SectionItem[]
  url: string
  requiredPermission?: Permission
}

export const primarySections: SidebarSection[] = [
  {
    key: 'home',
    label: 'Inicio',
    icon: Home,
    url: '/home',
    requiredPermission: Permission.HOME_ROUTE,
  },
  {
    key: 'os',
    label: 'Org. Sociales',
    icon: Users,
    url: '/os',
    items: [
      { title: 'Listado', url: '/os', requiredPermission: Permission.OS_ROUTE },
      { title: 'Solicitudes', url: '/os/requests' },
      { title: 'Centros', url: '/centers' },
    ],
    requiredPermission: Permission.OS_ROUTE,
  },
  {
    key: 'offerors',
    label: 'Oferentes',
    icon: Building2,
    url: '/offerors',
    items: [
      { title: 'Administrar Oferentes', url: '/offerors' },
      { title: 'Locales Indeterminados', url: '/indeterminate-stores' },
      { title: 'Transportes', url: '/offerors/carriers' },
    ],
    requiredPermission: Permission.OFFEROR_ROUTE,
  },
  {
    key: 'products',
    label: 'Productos',
    icon: Box,
    url: '/products',
    items: [
      { title: 'Productos', url: '/products' },
      { title: 'Familias', url: '/families' },
      { title: 'Grupos Sustitutos', url: '/substitute-groups' },
      { title: 'Grupos Complementarios', url: '/complementary-groups' },
      { title: 'Sellos', url: '/seals' },
      { title: 'Tasas de recuperación', url: '/recovery-rates' },
      { title: 'Excepción de Tasas de Recuperación', url: '/recovery-rates/exemption' },
      { title: 'Categorías', url: '/categories' },
    ],
    requiredPermission: Permission.PRODUCT_ROUTE,
  },
  {
    key: 'adjustments',
    label: 'Ajustes',
    icon: FileCog2,
    url: '/adjustments',
    items: [
      { title: 'Ajustes Positivos', url: '/adjustments/positive' },
      { title: 'Ajustes Negativos', url: '/adjustments/negative' },
    ],
    requiredPermission: Permission.WAREHOUSE_ROUTE,
  },
  {
    key: 'warehouse',
    label: 'Bodega',
    icon: Warehouse,
    url: '/inventory',
    items: [
      { title: 'Inventario', url: '/inventory' },
      { title: 'Ubicaciones', url: '/warehouse-locations' },
    ],
    requiredPermission: Permission.WAREHOUSE_ROUTE,
  },
  {
    key: 'picking',
    label: 'Picking',
    icon: PackageSearch,
    url: '/picking',
    items: [
      { title: 'Pre picking', url: '/pre-picking' },
      { title: 'Impresión picking', url: '/picking' },
    ],
  },
  {
    key: 'internal-sku',
    label: 'SKU Internos',
    icon: Tag,
    url: '/internal-skus',
    items: [
      { title: 'SKU Internos', url: '/internal-skus' },
      { title: 'SKU Indeterminados', url: '/incoming-skus' },
    ],
  },
  {
    key: 'assignment',
    label: 'Asignación',
    icon: Clipboard,
    url: '/center-groups',
    items: [
      { title: 'Agrupador de Centros', url: '/center-groups' },
      { title: 'Simulaciones', url: '/simulations' },
    ],
  },
  {
    key: 'docs',
    label: 'Documentos',
    icon: Paperclip,
    url: '/docs',
    items: [
      { title: 'Guías', url: '/docs/guias' },
      { title: 'Facturas', url: '/docs/facturas' },
    ],
    requiredPermission: Permission.DOCUMENT_ROUTE,
  },
  {
    key: 'os/settings',
    label: 'Mis datos',
    icon: User,
    url: '/os/settings',
    requiredPermission: Permission.OS_SETTINGS_ROUTE,
  },
  {
    key: 'os/rdt-boxes',
    label: 'Cajas disponibles RDT',
    icon: Building,
    url: '/os/rdt-boxes',
    requiredPermission: Permission.OS_RDT_BOXES_ROUTE,
  },
  {
    key: 'os/channel-boxes',
    label: 'Cajas disponibles bodega',
    icon: Box,
    url: '/os/channel-boxes',
    requiredPermission: Permission.OS_CHANNEL_BOXES_ROUTE,
  },
  {
    key: 'os/pending-boxes',
    label: 'Cajas pendiente de retiro',
    icon: Truck,
    url: '/os/pending-retrieval-boxes',
    requiredPermission: Permission.OS_PENDING_BOXES_ROUTE,
  },
  {
    key: 'os/historical-boxes',
    label: 'Cajas históricas',
    icon: Clock,
    url: '/os/historical-boxes',
    requiredPermission: Permission.OS_HISTORICAL_BOXES_ROUTE,
  },
  {
    key: 'supervisions/planning',
    label: 'Supervisión',
    icon: BellRing,
    url: '/supervisions/planning',
    requiredPermission: Permission.SUPERVISIONS_ROUTE,
  },
  {
    key: 'supervisions/visit-registry',
    label: 'Registro de visitas',
    icon: FilePenLine,
    url: '/supervisions/visit-registry',
    requiredPermission: Permission.SUPERVISIONS_ROUTE,
  },
  {
    key: 'supervisions/historical-visits',
    label: 'Visitas históricas',
    icon: Clock,
    url: '/supervisions/historical-visits',
    requiredPermission: Permission.SUPERVISIONS_ROUTE,
  },
  {
    key: 'reception',
    label: 'Recepción',
    icon: Inbox,
    url: '/entry-dispatch-guides',
    items: [
      { title: 'Guías de despacho', url: '/entry-dispatch-guides' },
      {
        title: 'Validar guías de despacho',
        url: '/entry-dispatch-guides/validate',
      },
      {
        title: 'Administrar palletizado',
        url: '/items-groups',
      },
      {
        title: 'Requiere selección',
        url: '/requires-selection',
      },
    ],
    requiredPermission: Permission.RECEPTION_ROUTE,
  },
  {
    key: 'certificates',
    label: 'Certificados',
    icon: FileText,
    url: '/certificates',
    items: [
      {
        title: 'Guías pendientes de certificado',
        url: '/pending-certificates',
      },
      {
        title: 'Certificados emitidos',
        url: '/certificates',
      },
    ],
  },
  {
    key: 'rdt',
    label: 'Retiro Directo en Tiendas',
    icon: Store,
    url: '/certificates',
    items: [
      {
        title: 'Mantenedor de modelo recursivo',
        url: '/recursive-models',
      },
    ],
  },
]

export const secondarySections: SidebarSection[] = [
  {
    key: 'search',
    label: 'Personas',
    icon: Search,
    url: '/users',
    requiredPermission: Permission.USER_ROUTE,
  },
]
