'use client'; // Necessário para interatividade

import { useEffect, useState } from 'react';
import { notFound } from 'next/navigation';
import { supabase } from '@/services/supabaseClient';

export default function PageRenderer({ params }: { params: { slug: string } }) {
  const [page, setPage] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      const { data } = await supabase
        .from('pages')
        .select('*')
        .eq('slug', params.slug)
        .single();
      
      if (!data) {
        notFound();
      } else {
        setPage(data);
        setLoading(false);
      }
    }
    fetchData();
  }, [params.slug]);

  if (loading) return <div className="min-h-screen flex items-center justify-center">Carregando...</div>;

  const handleRedirect = () => {
    // AQUI você poderá disparar o evento do seu Pixel antes de sair
    console.log("Rastreando clique para:", page.pixel_id);
    
    // Redirecionamento blindado
    window.location.href = page.affiliate_url;
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Modal de Zero Fuga */}
      {page.is_zero_fuga && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white p-8 rounded-xl shadow-2xl text-center max-w-sm">
            <h2 className="text-xl font-bold mb-4">Deseja continuar?</h2>
            <p className="mb-6 text-slate-600">Para garantir o acesso à oferta, confirme sua preferência.</p>
            <button 
              onClick={() => setPage({ ...page, is_zero_fuga: false })}
              className="bg-blue-600 text-white px-8 py-3 rounded-full font-bold hover:bg-blue-700 transition-colors"
            >
              Confirmar
            </button>
          </div>
        </div>
      )}

      {/* Conteúdo */}
      <main className="max-w-4xl mx-auto p-8">
        <h1 className="text-4xl font-bold mb-6 text-slate-900">{page.title}</h1>
        <div className="prose prose-slate max-w-none">
          <p>Conteúdo da página: {page.slug}</p>
        </div>

        {/* Botão Blindado */}
        <div className="mt-12 text-center">
          <button 
            onClick={handleRedirect}
            className="bg-green-600 text-white px-10 py-5 rounded-lg font-bold text-xl hover:bg-green-700 transition-all shadow-lg hover:shadow-xl"
          >
            Quero aproveitar esta oferta agora!
          </button>
        </div>
      </main>
    </div>
  );
}