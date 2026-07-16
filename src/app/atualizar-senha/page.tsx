'use client';
import { useState, useEffect } from 'react';
import { supabase } from '../../services/supabaseClient';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export default function UpdatePasswordPage() {
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // ESSA É A MÁGICA: Executa assim que a página carrega
  useEffect(() => {
    const checkSession = async () => {
      const urlParams = new URLSearchParams(window.location.search);
      const code = urlParams.get('code');
      
      // Se tiver um código na URL, troca ele por uma sessão VIP
      if (code) {
        const { error } = await supabase.auth.exchangeCodeForSession(code);
        if (error) {
          setErrorMsg('O link de recuperação expirou ou é inválido. Gere um novo.');
        } else {
          // Limpa o '?code=...' da URL para ficar bonito e profissional
          window.history.replaceState({}, document.title, window.location.pathname);
        }
      }
    };
    checkSession();
  }, []);

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');
    setMessage('');

    // Agora o Supabase sabe quem você é, porque o useEffect já validou a sessão!
    const { error } = await supabase.auth.updateUser({
      password: password,
    });

    setLoading(false);

    if (error) {
      setErrorMsg(error.message);
    } else {
      setMessage('Senha atualizada com sucesso! Redirecionando...');
      setTimeout(() => {
        window.location.href = '/dashboard';
      }, 2000);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-950 p-4">
      <Card className="w-full max-w-sm border-zinc-800 bg-zinc-900/50 backdrop-blur-sm text-zinc-100 shadow-2xl">
        <CardHeader className="space-y-1 text-center">
          <CardTitle className="text-2xl font-bold">Nova Senha</CardTitle>
          <CardDescription className="text-zinc-400">
            Digite sua nova senha de acesso
          </CardDescription>
        </CardHeader>
        <CardContent>
          
          {errorMsg && (
            <div className="mb-4 p-3 rounded-md bg-red-500/10 border border-red-500/50 text-red-500 text-sm text-center">
              {errorMsg}
            </div>
          )}

          {message && (
            <div className="mb-4 p-3 rounded-md bg-green-500/10 border border-green-500/50 text-green-400 text-sm text-center">
              {message}
            </div>
          )}

          <form onSubmit={handleUpdate} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="password">Nova Senha</Label>
              <Input id="password" type="password" placeholder="Mínimo 6 caracteres" 
                className="bg-zinc-950 border-zinc-800"
                onChange={(e) => setPassword(e.target.value)} required minLength={6} />
            </div>
            
            <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold" disabled={loading}>
              {loading ? 'Atualizando...' : 'Atualizar Senha'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}