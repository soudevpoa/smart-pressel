'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '../../../services/supabaseClient';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch'; // Certifique-se que instalou: npx shadcn@latest add switch

export default function CriarPresselPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  // Novos estados
  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    affiliate_url: '',
    target_url: '',
    pixel_id: '',
    is_zero_fuga: false
  });

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const { data: { user } } = await supabase.auth.getUser();

    if (user) {
      const { error } = await supabase.from('pages').insert([
        {
          user_id: user.id,
          title: formData.title, // <--- Troquei 'name' por 'title' aqui, veja se é esse o nome no seu banco
          slug: formData.slug,
          affiliate_url: formData.affiliate_url,
          target_url: formData.target_url,
          pixel_id: formData.pixel_id,
          is_zero_fuga: formData.is_zero_fuga,
          status: 'rascunho',
          content: { blocks: [] }
        }
      ]);

      if (error) {
        alert('Erro ao criar: ' + error.message);
      } else {
        router.push('/dashboard');
      }
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-zinc-950 p-8">
      <div className="max-w-xl mx-auto">
        <Card className="bg-zinc-900 border-zinc-800">
          <CardHeader>
            <CardTitle className="text-white">Configurar Nova Página</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleCreate} className="space-y-4">
              <div className="space-y-2">
                <Label className="text-zinc-400">Nome da Página</Label>
                <Input className="bg-zinc-950 border-zinc-800" placeholder="Ex: Oferta Emagrecimento"
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })} required />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-zinc-400">Slug (URL)</Label>
                  <Input className="bg-zinc-950 border-zinc-800" placeholder="ex: oferta-1"
                    onChange={(e) => setFormData({ ...formData, slug: e.target.value })} required />
                </div>
                <div className="space-y-2">
                  <Label className="text-zinc-400">ID do Pixel</Label>
                  <Input className="bg-zinc-950 border-zinc-800" placeholder="Pixel ID"
                    onChange={(e) => setFormData({ ...formData, pixel_id: e.target.value })} />
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-zinc-400">Link de Afiliado</Label>
                <Input type="url" className="bg-zinc-950 border-zinc-800" placeholder="https://..."
                  onChange={(e) => setFormData({ ...formData, affiliate_url: e.target.value })} required />
              </div>

              <div className="space-y-2">
                <Label className="text-zinc-400">URL Original (Produtor)</Label>
                <Input type="url" className="bg-zinc-950 border-zinc-800" placeholder="https://..."
                  onChange={(e) => setFormData({ ...formData, target_url: e.target.value })} required />
              </div>

              <div className="flex items-center justify-between py-2">
                <Label className="text-zinc-400">Ativar Cookies Zero Fuga</Label>
                <Switch onCheckedChange={(checked) => setFormData({ ...formData, is_zero_fuga: checked })} />
              </div>

              <div className="flex gap-4 pt-4">
                <Button type="button" variant="outline" onClick={() => router.back()}>Cancelar</Button>
                <Button className="bg-blue-600 hover:bg-blue-700 flex-grow" disabled={loading}>
                  {loading ? 'Salvando...' : 'Criar Página Inteligente'}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}