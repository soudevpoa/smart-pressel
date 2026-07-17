import { supabase } from '@/services/supabaseClient';
import { notFound } from 'next/navigation';

export default async function PageRenderer({ params }: { params: { slug: string } }) {
  // 1. Busca a página pelo slug no banco de dados
  const { data: page, error } = await supabase
    .from('pages')
    .select('*')
    .eq('slug', params.slug)
    .single();

  // 2. Se não encontrar, mostra a página de 404
  if (error || !page) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Aqui é onde a mágica da Zero Fuga vai acontecer */}
      
      {/* 1. Modal de Cookies (Será um componente futuramente) */}
      {page.is_zero_fuga && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-white p-8 rounded-lg shadow-xl text-center max-w-sm">
            <h2 className="text-xl font-bold mb-4">Aceite os cookies</h2>
            <p className="mb-6 text-slate-600">Para continuar, aceite nossa política de cookies.</p>
            <button className="bg-blue-600 text-white px-6 py-2 rounded-full font-bold">
              Aceitar e Continuar
            </button>
          </div>
        </div>
      )}

      {/* 2. Conteúdo da Página */}
      <main className="max-w-4xl mx-auto p-4">
        <h1 className="text-4xl font-bold mb-4">{page.title}</h1>
        <div className="prose">
          {/* Aqui injetaremos o conteúdo gerado pela IA */}
          <p>Conteúdo da página carregado com sucesso para o slug: {page.slug}</p>
        </div>

        {/* 3. Botão de Conversão (o que leva para o seu link de afiliado) */}
        <div className="mt-12 text-center">
          <a 
            href={page.affiliate_url} 
            className="bg-green-600 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-green-700 transition-all"
          >
            Quero aproveitar esta oferta agora!
          </a>
        </div>
      </main>
    </div>
  );
}