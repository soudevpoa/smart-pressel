'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '../../../services/supabaseClient';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';

export default function CriarPresselPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  // Estado isolado para o switch para garantir sincronia imediata
  const [isZeroFuga, setIsZeroFuga] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    affiliate_url: '',
    target_url: '',
    pixel_id: ''
  });

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const { data: { user } } = await supabase.auth.getUser();

    if (user) {
      // Criamos o objeto de inserção explicitamente aqui
      const payload = {
        user_id: user.id,
        title: formData.title,
        slug: formData.slug,
        affiliate_url: formData.affiliate_url,
        target_url: formData.target_url,
        pixel_id: formData.pixel_id,
        is_zero_fuga: isZeroFuga, // Usando a variável isolada do estado
        status: 'rascunho',
        content: { blocks: [] }
      };

      console.log("Enviando para o Supabase:", payload);

      const { error } = await supabase.from('pages').insert([payload]);

      if (error) {
        if (error.code === '23505') {
          alert('Erro: Já existe uma página com este Slug.');
        } else {
          alert('Erro ao criar: ' + error.message);
        }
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
                <Input className="bg-zinc-950 border-zinc-800 text-white" placeholder="Ex: Oferta Emagrecimento"
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })} required />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-zinc-400">Slug (URL)</Label>
                  <Input className="bg-zinc-950 border-zinc-800 text-white" placeholder="ex: oferta-1"
                    onChange={(e) => setFormData({ ...formData, slug: e.target.value })} required />
                </div>
                <div className="space-y-2">
                  <Label className="text-zinc-400">ID do Pixel</Label>
                  <Input className="bg-zinc-950 border-zinc-800 text-white" placeholder="Pixel ID"
                    onChange={(e) => setFormData({ ...formData, pixel_id: e.target.value })} />
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-zinc-400">Link de Afiliado</Label>
                <Input type="url" className="bg-zinc-950 border-zinc-800 text-white" placeholder="https://..."
                  onChange={(e) => setFormData({ ...formData, affiliate_url: e.target.value })} required />
              </div>

              <div className="space-y-2">
                <Label className="text-zinc-400">URL Original (Produtor)</Label>
                <Input type="url" className="bg-zinc-950 border-zinc-800 text-white" placeholder="https://..."
                  onChange={(e) => setFormData({ ...formData, target_url: e.target.value })} required />
              </div>

              {/* Box de Ativação do Switch 100% Blindado */}
              <div className="flex items-center justify-between border border-zinc-800 p-4 rounded-md bg-zinc-950/40">
                <Label htmlFor="zero-fuga" className="text-zinc-300 font-medium cursor-pointer">
                  Ativar Cookies Zero Fuga
                </Label>
                <Switch
                  id="zero-fuga"
                  type="button"
                  checked={isZeroFuga}
                  onCheckedChange={(checked) => {
                    console.log("Switch mudou para:", checked);
                    setIsZeroFuga(checked);
                  }}
                  className="data-[state=checked]:bg-blue-600 data-[state=unchecked]:bg-zinc-700"
                />
              </div>

              <div className="flex gap-4 pt-4">
                <Button type="button" variant="outline" className="text-zinc-300 border-zinc-800 hover:bg-zinc-800" onClick={() => router.back()}>
                  Cancelar
                </Button>
                <Button type="submit" className="bg-blue-600 hover:bg-blue-700 flex-grow text-white font-semibold" disabled={loading}>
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