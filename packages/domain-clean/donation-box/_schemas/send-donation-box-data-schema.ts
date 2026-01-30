import { z } from 'zod'

const ProductSchema = z
  .object({
    Sku: z.string().min(1),
    GlosaProducto: z.string().min(1),
    Marca: z.string().min(1),
    UnidadMedida: z.string().min(1),
    ContenidoNeto: z.number().nonnegative(),
    Cantidad: z.number().int().positive(),
    ValorUnitario: z.number().nonnegative(),
  })
  .strict()

export const SendDonationBoxDataSchema = z
  .object({
    CajaNum: z.number().int().positive(),
    EmpresaCodigo: z.string().min(1),
    CajaCodigoInterno: z.number().int().positive(),
    FechaDonacion: z.string().regex(/^\d{8}$/, 'FechaDonacion tiene que estar en formato YYYYMMDD'),
    LocalNombre: z.string().min(1),
    LocalNum: z.number().int().positive(),
    Productos: z.array(ProductSchema).min(1),
  })
  .strict()

export type SendDonationBoxDataInput = z.infer<typeof SendDonationBoxDataSchema>
