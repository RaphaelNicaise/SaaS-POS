'use client'; 

import React, { useState, useTransition } from 'react';
// CORRECCIÓN: Usamos una ruta relativa para resolver el conflicto de alias '@/' en el entorno de compilación.
import { createCliente } from '../lib/actions/cliente.actions'; 

// Definimos la estructura de datos que esperamos de la respuesta del Action
type ClienteData = { id: string; nombre: string; email: string; status: 'ACTIVE' | 'FROZEN' | 'SUSPENDED' };

export default function ClienteForm() {
  // Hook para manejar el estado de carga del servidor
  const [isPending, startTransition] = useTransition();
  
  // Hook para manejar el feedback visual al usuario (éxito o error)
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);
  
  // Hook para guardar el ID del cliente recién creado
  const [newClienteId, setNewClienteId] = useState<string | null>(null);

  // Función que maneja el envío del formulario
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage(null); 
    setNewClienteId(null);
    
    // Recolectamos los datos del formulario directamente en FormData
    const formData = new FormData(event.currentTarget);
    
    // Guardamos referencia al formulario antes de la transición
    const form = event.currentTarget;
    
    // Ejecutamos el Server Action dentro de startTransition
    startTransition(async () => {
      // 👈 ¡Llamada directa al Server Action!
      const result = await createCliente(formData); 

      if (result.success) {
        const cliente = result.data as ClienteData;
        setMessage({ 
          type: 'success', 
          text: `Cliente "${cliente.nombre}" creado con éxito!`
        });
        setNewClienteId(cliente.id); // Guardamos el ID para mostrarlo
        
        // Limpia el formulario de forma segura
        if (form) {
          form.reset();
        }
      } else {
        setMessage({ type: 'error', text: result.error });
      }
    });
  };

  return (
    <div className="w-full max-w-lg mx-auto p-6 bg-white border border-gray-200 shadow-xl rounded-xl">
      <h2 className="text-3xl font-extrabold mb-6 text-gray-900">
        Registro de Nuevo Kiosco (Tenant)
      </h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Campo Nombre */}
        <div>
          <label htmlFor="nombre" className="block text-sm font-medium text-gray-700">Nombre del Kiosco / Razón Social</label>
          <input
            id="nombre"
            name="nombre"
            type="text"
            required
            placeholder="Ej: Kiosco Don Pedro"
            className="mt-1 block w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
          />
        </div>
        
        {/* Campo Email */}
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email del Dueño (Único)</label>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="dueno@ejemplo.com"
            className="mt-1 block w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
          />
        </div>
        
        {/* Mensajes de Feedback */}
        {message && (
          <div 
            className={`p-4 rounded-lg font-medium ${message.type === 'success' ? 'bg-green-100 text-green-700 border border-green-300' : 'bg-red-100 text-red-700 border border-red-300'}`}
          >
            {message.text}
          </div>
        )}

        {/* Mostrar ID del Cliente si fue exitoso */}
        {newClienteId && (
            <div className="p-4 bg-yellow-50 border border-yellow-300 rounded-lg text-sm text-gray-800">
                <p className="font-semibold">ID del Cliente Creado (Tenant ID):</p>
                <code className="block mt-1 p-2 bg-yellow-200 rounded text-yellow-800 break-all">{newClienteId}</code>
                <p className="mt-2 text-xs">Este ID es clave para asociar productos y ventas.</p>
            </div>
        )}

        {/* Botón de Submit */}
        <button
          type="submit"
          disabled={isPending} // Deshabilitado mientras está cargando
          className={`w-full py-3 px-4 border border-transparent rounded-lg shadow-md text-base font-semibold text-white transition duration-150 ease-in-out ${isPending ? 'bg-indigo-400 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700 transform hover:scale-[1.01]'}`}
        >
          {isPending ? 'Creando Cliente en Supabase...' : 'Crear Cliente SaaS'}
        </button>
      </form>
    </div>
  );
}