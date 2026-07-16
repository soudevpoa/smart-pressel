'use client';
import { useState } from 'react';
import { supabase } from '../../services/supabaseClient';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export default function RecoverPasswordPage() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleRecover = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');
    setMessage('');

    // Dispara o e-mail de recuperação e diz para onde voltar depois do clique
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/atualizar-senha`,
    });

    setLoading(false);

    if (error) {
      setErrorMsg(error.message);
    } else {
      setMessage('E-mail de recuperação enviado! Verifique sua caixa de entrada ou spam.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-950 p-4">
      <Card className="w-full max-w-sm border-zinc-800 bg-zinc-900/50 backdrop-blur-sm text-zinc-100 shadow-2xl">
        <CardHeader className="space-y-1 text-center">
          <CardTitle className="text-2xl font-bold">Recuperar Senha</CardTitle>
          <CardDescription className="text-zinc-400">
            Digite seu e-mail para receber um link de redefinição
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

          <form onSubmit={handleRecover} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="nome@empresa.com" 
                className="bg-zinc-950 border-zinc-800"
                onChange={(e) => setEmail(e.target.value)} required />
            </div>
            
            <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold" disabled={loading}>
              {loading ? 'Enviando...' : 'Enviar link de recuperação'}
            </Button>
          </form>
          
          <div className="mt-4 text-center text-sm">
            <a href="/login" className="text-blue-400 hover:underline">
              Voltar para o Login
            </a>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}