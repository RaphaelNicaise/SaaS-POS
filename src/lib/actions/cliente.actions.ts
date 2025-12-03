'use server';

import { createClienteService } from '@/lib/services/cliente.service';

type ActionResponse<T> = { success: true; data: T } | { success: false; error: string };

/**
 * Server Action: Punto de entrada para CREAR un nuevo Cliente (Tenant).
 * Encargado de: 1) Extraer datos, 2) Validar interfaz, 3) Manejar errores de DB.
 */
export async function createCliente(formData: FormData): Promise<ActionResponse<any>> {
    const nombre = formData.get('nombre') as string;
    const email = formData.get('email') as string;

    if (!nombre || !email) {
        return { success: false, error: 'El nombre y el email son obligatorios.' };
    }

    try {
        const nuevoCliente = await createClienteService({ nombre, email });

        console.log(`Cliente creado: ${nuevoCliente.nombre} (${nuevoCliente.id})`);
        return { success: true, data: nuevoCliente };

    } catch (error) {
        console.error('Error en la Action [createCliente]:', error);
        
        if (error instanceof Error && 'code' in error && error.code === 'P2002') {
            return { success: false, error: 'El email ya está registrado para otro cliente (duplicado).' };
        }
        return { success: false, error: 'Error desconocido en el servidor.' };
    }
}

