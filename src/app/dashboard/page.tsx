'use client';
import { useEffect, useState } from 'react';
import { supabase } from '../../services/supabaseClient';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function DashboardPage() {
  const [pages, setPages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [userEmail, setUserEmail] = useState('');

  useEffect(() => {
    const fetchDashboardData = async () => {
      setLoading(true);
      const { data: { user } } = await supabase.auth.getUser();

      if (user) {
        setUserEmail(user.email || '');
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
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* HEADER */}
      <header className="border-b border-slate-800 bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="font-bold text-xl text-white">Smart <span className="text-blue-500">Pressel</span></div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-slate-400">{userEmail}</span>
            <Button onClick={handleLogout} variant="outline" className="border-slate-700 bg-transparent hover:bg-slate-800">Sair</Button>
          </div>
        </div>
      </header>

      {/* CONTEÚDO */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white">Meus Pressels</h1>
            <p className="text-slate-400 mt-1">Gerencie suas páginas de pré-venda.</p>
          </div>
          <Button onClick={() => window.location.href = '/dashboard/criar'} className="bg-yellow-500 hover:bg-yellow-600 text-slate-950 font-bold">
            + Novo Pressel
          </Button>
        </div>

        {loading ? (
          <div className="text-center py-20 text-slate-500 animate-pulse">Carregando seus pressels...</div>
        ) : pages.length === 0 ? (
          <Card className="border-dashed border-2 border-slate-800 bg-slate-900/20 text-center py-16">
            <CardContent>
              <CardTitle className="text-slate-200 mb-2">Nenhum pressel criado</CardTitle>
              <Button onClick={() => window.location.href = '/dashboard/criar'} className="bg-blue-600 hover:bg-blue-700">Criar agora</Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pages.map((page) => (
              <Card key={page.id} className="bg-slate-900 border-slate-800 shadow-xl hover:border-slate-700 transition-colors">
                <CardHeader>
                  <CardTitle className="text-lg text-white">{page.title}</CardTitle>
                  <CardDescription className="text-slate-400">/{page.slug}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-2 text-sm text-yellow-400">
                    <span className="w-2 h-2 rounded-full bg-yellow-400"></span>
                    {page.published ? 'Publicado' : 'Rascunho'}
                  </div>
                  <div className="text-xs text-slate-400 space-y-2">
                    <p>Zero Fuga: <span className={page.is_zero_fuga ? "text-blue-400 font-bold" : "text-slate-600"}>
                      {page.is_zero_fuga ? 'ATIVO' : 'DESATIVADO'}
                    </span></p>
                    <p className="truncate">Link: {page.affiliate_url || 'Nenhum'}</p>
                  </div>
                  <div className="pt-4 flex gap-2">
                    <Button variant="outline" className="w-full border-slate-700 hover:bg-slate-800">Editar</Button>
                    <Button className="w-full bg-blue-600 hover:bg-blue-700">Ver</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}