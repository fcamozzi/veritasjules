
"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { signInWithEmailAndPassword } from '@/firebase/config';
import { auth } from '@/firebase/config';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Loader2, ShieldCheck, Eye, EyeOff } from 'lucide-react';

const GoogleIcon = () => <svg className="h-5 w-5" viewBox="0 0 24 24"><path fill="currentColor" d="M21.35,11.1H12.18V13.83H18.69C18.36,17.64 15.19,19.27 12.19,19.27C8.36,19.27 5,16.25 5,12C5,7.9 8.2,4.73 12.19,4.73C15.29,4.73 17.1,6.7 17.1,6.7L19,4.72C19,4.72 16.56,2 12.19,2C6.42,2 2.03,6.8 2.03,12C2.03,17.05 6.16,22 12.19,22C17.6,22 21.5,18.33 21.5,12.33C21.5,11.76 21.45,11.41 21.35,11.1Z"></path></svg>;
const MicrosoftIcon = () => <svg className="h-5 w-5" viewBox="0 0 24 24"><path fill="currentColor" d="M11.5,11.5H2V2H11.5V11.5M11.5,22H2V12.5H11.5V22M22,11.5H12.5V2H22V11.5M22,22H12.5V12.5H22V22Z"></path></svg>;
const AppleIcon = () => <svg className="h-5 w-5" viewBox="0 0 24 24"><path fill="currentColor" d="M17.2,20.5C16.2,21.5 15,22 13.7,22C12.3,22 11.5,21.5 10.2,20.5C9,19.5 8,18.1 8,16.3C8.1,14.6 8.8,13.5 10.2,12.5C11.5,11.5 12.6,11 14,11C14.1,11 14.2,11 14.3,11C15,11 15.7,11.1 16.4,11.4C16.5,11.4 16.5,11.4 16.6,11.5C16.1,11.7 15.6,12.1 15.3,12.6C14.9,13.2 14.7,13.9 14.7,14.7C14.7,15.7 15,16.7 15.8,17.4C16.5,18.2 17.5,18.5 18.6,18.5C19.1,18.5 19.6,18.4 20,18.2C20.5,18 21,17.7 21.4,17.4C21.4,17.4 21.3,17.4 21.3,17.4C20,18.8 18.5,20.5 17.2,20.5M14.7,2C15.8,2.1 16.8,2.6 17.6,3.4C17.7,3.5 17.8,3.6 17.8,3.7C17.9,3.7 17.9,3.7 18,3.8C18.1,3.7 18.3,3.6 18.5,3.5C19.3,3.2 20.1,3 21,3C21,3 21,2 21,2C20,2 19.1,2.2 18.3,2.6C17.5,3 16.9,3.6 16.3,4.3C15.7,3.5 15.1,3.1 14.4,2.9C14.4,2.9 14.5,2.4 14.7,2Z"></path></svg>;
const LinkedInIcon = () => <svg className="h-5 w-5" viewBox="0 0 24 24"><path fill="currentColor" d="M19,3A2,2 0 0,1 21,5V19A2,2 0 0,1 19,21H5A2,2 0 0,1 3,19V5A2,2 0 0,1 5,3H19M18.5,18.5V13.2A3.26,3.26 0 0,0 15.24,9.94C14.39,9.94 13.4,10.43 13,11.1V10.13H10.13V18.5H13V13.57C13,12.8 13.69,12.1 14.5,12.1A1.5,1.5 0 0,1 16,13.6V18.5H18.5M6.88,8.56A1.68,1.68 0 0,0 8.56,6.88C8.56,6 8,5.19 6.88,5.19C5.76,5.19 5.19,6 5.19,6.88A1.68,1.68 0 0,0 6.88,8.56M8.27,18.5V10.13H5.5V18.5H8.27Z"></path></svg>;

export default function LoginPage() {
  const [email, setEmail] = useState('john@doe');
  const [password, setPassword] = useState('johndoe123');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    document.body.classList.add('login-page-background');
    return () => {
      document.body.classList.remove('login-page-background');
    };
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
        toast({
            variant: "destructive",
            title: "Campos obrigatórios",
            description: "Por favor, preencha o login e a senha.",
        });
        return;
    }
    setLoading(true);

    try {
      await signInWithEmailAndPassword(auth, email, password);
      router.push('/dashboard');
    } catch (error: unknown) {
      let errorMessage = 'Ocorreu um erro ao tentar fazer login. Por favor, tente novamente.';
      if (error instanceof Error && 'code' in error) {
        const firebaseError = error as { code: string; message: string };
        console.error('Erro no login:', firebaseError.code, firebaseError.message);
        switch (firebaseError.code) {
          case 'auth/user-not-found':
          case 'auth/wrong-password':
          case 'auth/invalid-credential':
            errorMessage = 'Login ou senha inválidos. Por favor, tente novamente.';
            break;
          case 'auth/invalid-email':
            errorMessage = 'Formato de login inválido.';
            break;
          case 'auth/too-many-requests':
            errorMessage = 'Muitas tentativas de login falhas. Por favor, tente novamente mais tarde.';
            break;
        }
      } else {
        console.error('Erro no login:', error);
      }
      toast({
        variant: 'destructive',
        title: 'Erro no Login',
        description: errorMessage,
      });
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4">
      <div className="z-10 text-center mb-8">
            <h1 className="text-5xl font-bold text-gray-300 tracking-wider flex items-center justify-center gap-3">
                <ShieldCheck className="h-12 w-12 text-primary" />
                <span className="text-primary">VERITAS</span><sup className="text-2xl -top-3 text-primary">™</sup>
            </h1>
            <p className="text-gray-300 mt-2 max-w-md">Bem-vindo à sua plataforma integrada de Governança, Risco e Compliance.</p>
        </div>
      <Card className="w-full max-w-sm shadow-lg bg-card backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-2xl">Acesse sua Conta</CardTitle>
          <CardDescription>
            Insira suas credenciais para continuar.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="email">Login</Label>
              <Input
                id="email"
                type="email"
                placeholder="john@doe"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="rounded-lg"
              />
            </div>
            <div className="grid gap-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Senha</Label>
                <a href="#" className="text-sm text-primary hover:underline transition-colors">
                  Esqueceu sua senha?
                </a>
              </div>
              <div className="relative">
                <Input 
                  id="password" 
                  type={showPassword ? 'text' : 'password'}
                  required
                  placeholder="johndoe123"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="rounded-lg pr-10"
                />
                <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7 text-muted-foreground"
                    onClick={() => setShowPassword(!showPassword)}
                >
                    {showPassword ? <EyeOff /> : <Eye />}
                </Button>
              </div>
            </div>
            <Button type="submit" className="w-full mt-2 rounded-lg" disabled={loading}>
              {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : 'Entrar'}
            </Button>
             <div className="relative my-4">
              <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t"></span>
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-card px-2 text-foreground"></span>
              </div>
            </div>
          </form>
            <div className="grid grid-cols-2 gap-2">
                <Button variant="outline" className="w-full justify-center gap-2 text-gray-700 bg-white hover:bg-gray-50 border-gray-300">
                    <GoogleIcon /> Google
                </Button>
                 <Button variant="outline" className="w-full justify-center gap-2 text-gray-700 bg-white hover:bg-gray-50 border-gray-300">
                    <MicrosoftIcon /> Microsoft
                </Button>
                 <Button variant="outline" className="w-full justify-center gap-2 text-white bg-black hover:bg-gray-800">
                    <AppleIcon /> Apple
                </Button>
                 <Button variant="outline" className="w-full justify-center gap-2 text-white bg-[#0A66C2] hover:bg-[#0A66C2]/90">
                    <LinkedInIcon /> LinkedIn
                </Button>
            </div>

            <div className="mt-4 text-center text-sm">
              Não tem uma conta?{' '}
              <a href="#" className="text-primary hover:underline font-semibold transition-colors">
                Cadastre-se aqui!
              </a>
            </div>
        </CardContent>
        <CardFooter className="flex flex-col items-center justify-center text-xs text-gray-400 pt-4">
            <p className="font-semibold text-foreground">Uma Aplicação <span className="text-primary font-semibold">VERITAS</span><sup className="text-xxs -top-1 text-primary">™</sup></p>
            <p className="font-semibold text-foreground">Est. 2025</p>
        </CardFooter>
      </Card>
    </div>
  );
}
