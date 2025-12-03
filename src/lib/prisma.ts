// src/lib/prisma.ts
import { PrismaClient } from '@/generated/prisma/client';

// 1. Definición de la función para crear el cliente Prisma
const prismaClientSingleton = () => {
  // Configuración base de un nuevo cliente Prisma
  return new PrismaClient();
};

// 2. Extensión del objeto global (para evitar múltiples instancias en desarrollo)
// Esto es importante para el hot-reloading de Next.js.
declare global {
  // eslint-disable-next-line no-var
  var prisma: undefined | ReturnType<typeof prismaClientSingleton>;
}

// 3. Inicialización de la instancia de Prisma
// Si ya existe en el objeto global, la reutiliza. Si no, crea una nueva.
const prisma = globalThis.prisma ?? prismaClientSingleton();

export default prisma;

// 4. Mantiene la instancia en el objeto global solo en desarrollo
// Esto evita que Next.js cree nuevas instancias en cada recarga de código.
if (process.env.NODE_ENV !== 'production') globalThis.prisma = prisma;