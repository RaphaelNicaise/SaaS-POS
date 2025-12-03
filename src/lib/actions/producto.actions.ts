`use server`;

import { createProductoService } from '@/lib/services/producto.service';

type ActionResponse<T> = { success: true; data: T } | { success: false; error: string };


/**
 * Server Action: Punto de entrada para CREAR un nuevo Producto.
 * En un caso real, aquí obtendrías el clienteId del usuario logueado.
 */
export async function createProducto(data: { clienteId: string; codigo: string; nombre: string; precioVenta: number; stock: number }): Promise<ActionResponse<any>> {
    
    // 1. Validación de la interfaz (datos de entrada)
    if (!data.clienteId || !data.nombre || data.precioVenta <= 0 || data.stock === undefined) {
        return { success: false, error: 'Datos de producto incompletos o inválidos.' };
    }

    try {
        const nuevoProducto = await createProductoService(data);

        console.log(`Producto ${nuevoProducto.nombre} creado.`);
        return { success: true, data: nuevoProducto };

    } catch (error) {
        console.error('Error en la Action [createProducto]:', error);
        
        if (error instanceof Error && 'code' in error && error.code === 'P2002') {
            return { success: false, error: 'Ya existe un producto con el mismo código de barras para este kiosco.' };
        }
        return { success: false, error: 'Error desconocido en el servidor.' };
    }
}