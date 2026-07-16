// src/app/dashboard/page.tsx
'use client';
import { supabase } from '../../services/supabaseClient';
import { Button } from '@/components/ui/button';

export default function DashboardPage() {
  const handleLogout = async () => {
    await supabase.auth.signOut();
    // Como deslogou, recarregar a página fará o middleware te chutar pro /login
    window.location.reload(); 
  };

  return (
    <div className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center p-4">
      <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-xl max-w-md w-full text-center shadow-2xl">
        <h1 className="text-3xl font-bold text-white mb-4">Área Restrita 🔒</h1>
        <p className="text-zinc-400 mb-8">
          Se você está vendo isso, é porque você tem uma sessão ativa no Supabase!
        </p>
        <Button onClick={handleLogout} variant="destructive" className="w-full">
          Sair do Sistema
        </Button>
      </div>
    </div>
  );
}