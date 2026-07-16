'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '../../../services/supabaseClient';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function CriarPresselPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const { data: { user } } = await supabase.auth.getUser();

    if (user) {
      const { error } = await supabase.from('pages').insert([
        {
          user_id: user.id,
          title,
          slug,
          content: { blocks: [] }, // Começa com JSON vazio para o futuro construtor
          published: false
        }
      ]);

      if (error) {
        alert('Erro ao criar: ' + error.message);
      } else {
        router.push('/dashboard'); // Volta pro dashboard após criar
      }
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-zinc-950 p-8">
      <div className="max-w-xl mx-auto">
        <Card className="bg-zinc-900 border-zinc-800">
          <CardHeader>
            <CardTitle className="text-white">Criar novo Pressel</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleCreate} className="space-y-4">
              <div className="space-y-2">
                <Label className="text-zinc-400">Título da Página</Label>
                <Input className="bg-zinc-950 border-zinc-800" 
                  placeholder="Ex: Oferta Black Friday" 
                  onChange={(e) => setTitle(e.target.value)} required />
              </div>
              <div className="space-y-2">
                <Label className="text-zinc-400">Slug (URL)</Label>
                <Input className="bg-zinc-950 border-zinc-800" 
                  placeholder="ex: oferta-black-friday" 
                  onChange={(e) => setSlug(e.target.value)} required />
              </div>
              <div className="flex gap-4 pt-4">
                <Button type="button" variant="outline" onClick={() => router.back()}>Cancelar</Button>
                <Button className="bg-blue-600 hover:bg-blue-700 flex-grow" disabled={loading}>
                  {loading ? 'Criando...' : 'Criar e prosseguir'}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}