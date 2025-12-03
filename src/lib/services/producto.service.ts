import prisma from '@/lib/prisma';
import { Status, Prisma } from '@/generated/prisma/client';


type CreateProductoInput = {
    clienteId: string;
    codigo?: string; // Es opcional
    nombre: string;
    precioVenta: number;
    stock: number;
}

/**
 * Función de Servicio: Crea un producto para un cliente específico.
 * @param data Datos del producto (ya limpios y validados).
 * @returns El producto creado.
 */
export async function createProductoService(data: CreateProductoInput) {
    // 1. Ejecución de la consulta a la Base de Datos
    const nuevoProducto = await prisma.producto.create({
        data: {
            clienteId: data.clienteId,
            codigo: data.codigo || null,
            nombre: data.nombre,
            precioVenta: data.precioVenta,
            stock: data.stock,
        },
    });

    // 2. Aquí iría la lógica de negocio, ej:
    // Si stock < 10, notificar al dueño.

    return nuevoProducto;
}