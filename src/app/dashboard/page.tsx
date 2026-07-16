'use client';
import { useEffect, useState } from 'react';
import { supabase } from '../../services/supabaseClient';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';

export default function DashboardPage() {
  const [pages, setPages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [userEmail, setUserEmail] = useState('');

  useEffect(() => {
    const fetchDashboardData = async () => {
      setLoading(true);
      
      // 1. Pegar os dados do usuário logado
      const { data: { user } } = await supabase.auth.getUser();

      if (user) {
        setUserEmail(user.email || '');
        
        // 2. Buscar as páginas vinculadas a este usuário específico
        const { data: pagesData, error } = await supabase
          .from('pages')
          .select('*')
          .eq('user_id', user.id)
          .order('created_at', { ascending: false });

        if (!error && pagesData) {
          setPages(pagesData);
        }
      }
      setLoading(false);
    };

    fetchDashboardData();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    // O middleware vai trancar a porta e mandar pro /login automaticamente
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* HEADER SUPERIOR */}
      <header className="border-b border-zinc-800 bg-zinc-900/50 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="font-bold text-xl tracking-tight text-white">FlowConvert</div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-zinc-400 hidden sm:block">{userEmail}</span>
            <Button onClick={handleLogout} variant="destructive" size="sm">
              Sair
            </Button>
          </div>
        </div>
      </header>

      {/* CONTEÚDO PRINCIPAL */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white">Meus Pressels</h1>
            <p className="text-zinc-400 mt-1">Gerencie suas páginas de pré-venda.</p>
          </div>
          <Button onClick={() => window.location.href = '/dashboard/criar'} className="bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow-md">
            + Novo Pressel
          </Button>
        </div>

        {/* CONTROLE DE ESTADOS (Carregando, Vazio ou Lista de Cards) */}
        {loading ? (
          <div className="flex justify-center py-20">
            <p className="text-zinc-500 animate-pulse font-medium">Buscando seus pressels...</p>
          </div>
        ) : pages.length === 0 ? (
          
          /* ESTADO VAZIO (EMPTY STATE) */
          <Card className="border-dashed border-2 border-zinc-800 bg-zinc-900/20 text-center py-16 shadow-none">
            <CardContent>
              <div className="text-6xl mb-6">📄</div>
              <CardTitle className="text-xl mb-2 text-zinc-200">Nenhum pressel criado</CardTitle>
              <CardDescription className="text-zinc-400 max-w-md mx-auto mb-6">
                Você ainda não construiu nenhuma página. Crie a sua primeira agora mesmo e comece a aumentar suas conversões.
              </CardDescription>
              <Button onClick={() => window.location.href = '/dashboard/criar'} className="bg-blue-600 hover:bg-blue-700 text-white">
                Criar meu primeiro Pressel
              </Button>
            </CardContent>
          </Card>

        ) : (

          /* LISTAGEM EM FORMATO DE CARDS */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pages.map((page) => (
              <Card key={page.id} className="bg-zinc-900 border-zinc-800 flex flex-col hover:border-zinc-700 transition-colors shadow-lg">
                <CardHeader>
                  <CardTitle className="text-lg truncate text-white">{page.title}</CardTitle>
                  <CardDescription className="truncate text-zinc-400">/{page.slug}</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                  <div className="flex items-center gap-2 text-sm">
                    <span className={`w-2 h-2 rounded-full ${page.published ? 'bg-green-500' : 'bg-yellow-500'}`}></span>
                    <span className="text-zinc-300">{page.published ? 'Publicado' : 'Rascunho'}</span>
                  </div>
                </CardContent>
                <div className="p-6 pt-0 border-t border-zinc-800 mt-4 flex gap-2">
                  <Button variant="outline" className="w-full bg-transparent border-zinc-700 text-zinc-300 hover:text-white hover:bg-zinc-800">
                    Editar
                  </Button>
                  <Button variant="outline" className="w-full bg-transparent border-zinc-700 text-zinc-300 hover:text-white hover:bg-zinc-800">
                    Ver
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}