'use client';
import { useState } from 'react';
import { supabase } from '../../services/supabaseClient';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState(''); // Novo estado para o erro

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(''); // Limpa o erro anterior ao tentar de novo

    const { error } = isLogin 
      ? await supabase.auth.signInWithPassword({ email, password })
      : await supabase.auth.signUp({ email, password });
    
    setLoading(false);
    
    if (error) {
      setErrorMsg(error.message); // Salva o erro no estado em vez de usar alert()
    } else {
      window.location.href = '/dashboard';
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-950 p-4">
      <Card className="w-full max-w-sm border-zinc-800 bg-zinc-900/50 backdrop-blur-sm text-zinc-100 shadow-2xl">
        <CardHeader className="space-y-1 text-center">
          <CardTitle className="text-2xl font-bold">Smart Pressel</CardTitle>
          <CardDescription className="text-zinc-400">
            {isLogin ? 'Entre com sua conta' : 'Crie sua conta agora'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          
          {/* Caixa de erro bonitinha */}
          {errorMsg && (
            <div className="mb-4 p-3 rounded-md bg-red-500/10 border border-red-500/50 text-red-500 text-sm text-center">
              {errorMsg === 'Invalid login credentials' ? 'E-mail ou senha incorretos.' : errorMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="nome@empresa.com" 
                className="bg-zinc-950 border-zinc-800"
                onChange={(e) => setEmail(e.target.value)} required />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Senha</Label>
                {isLogin && (
                  <a href="/recuperar-senha" className="text-sm text-blue-400 hover:underline">
                    Esqueci minha senha
                  </a>
                )}
              </div>
              <Input id="password" type="password" 
                className="bg-zinc-950 border-zinc-800"
                onChange={(e) => setPassword(e.target.value)} required />
            </div>
            <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold" disabled={loading}>
              {loading ? 'Aguarde...' : (isLogin ? 'Entrar' : 'Cadastrar')}
            </Button>
          </form>
          
          <div className="mt-4 text-center text-sm">
            <button onClick={() => setIsLogin(!isLogin)} className="text-blue-400 hover:underline">
              {isLogin ? 'Não tem conta? Criar conta' : 'Já tem conta? Fazer login'}
            </button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}