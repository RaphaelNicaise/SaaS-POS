import prisma from '@/lib/prisma';
import { Status, Prisma } from '@/generated/prisma/client';

type CreateClienteInput = {
    nombre: string;
    email: string;
}

/**
 * Función de Servicio: Contiene la lógica central de creación y acceso a la DB.
 * Es agnóstica al frontend (no recibe FormData).
 * @param data Datos validados del cliente.
 * @returns El cliente creado.
 */
export async function createClienteService(data: CreateClienteInput) {
    // Aquí irían validaciones de negocio adicionales (ej. verificar formato email más allá de TypeScript)
    
    const nuevoCliente = await prisma.cliente.create({
        data: {
            nombre: data.nombre,
            email: data.email,
            status: Status.ACTIVE, // La lógica de estado reside en el servicio
        },
        select: {
            id: true,
            nombre: true,
            email: true,
            status: true,
        }
    });

    //Aquí podrías añadir lógica post-creación (ej. enviar email de bienvenida)

    return nuevoCliente;
}


