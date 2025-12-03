import ClienteForm from '../components/ClienteForm';

// Este componente es un Server Component por defecto, lo que es eficiente.
export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 bg-gray-50">
      <div className="z-10 w-full max-w-4xl items-center justify-between font-mono text-sm lg:flex mb-8">
        <h1 className="text-4xl font-black text-gray-800">POS SaaS Admin</h1>
      </div>

      <div className="w-full">
        <ClienteForm /> 
      </div>
      
      <p className="mt-8 text-sm text-gray-500">
        Prueba de Conexión: La creación de clientes se realiza con una Server Action, 
        que conecta de forma segura a la base de datos de Supabase.
      </p>
    </main>
  );
}