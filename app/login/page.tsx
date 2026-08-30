// app/login/page.tsx
'use client';

import { GoogleLogin } from '@react-oauth/google';
import { jwtDecode } from 'jwt-decode';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';

interface GoogleTokenPayload {
  sub: string;
  name: string;
  email: string;
  picture: string;
}

export default function LoginPage() {
  const { loginComGoogleSucesso } = useAuth();
  const router = useRouter();

  return (
    <div className="max-w-md mx-auto my-16 p-8 bg-white border border-slate-200 rounded-2xl shadow-sm text-center space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Acesse sua Conta</h1>
        <p className="text-xs text-slate-500 mt-1">
          Conecte-se com sua conta Google para continuar
        </p>
      </div>

      {/* Botão Oficial do Google */}
      <div className="flex justify-center my-6">
        <GoogleLogin
          onSuccess={(credentialResponse) => {
            if (credentialResponse.credential) {
              // Decodifica o Token JWT seguro enviado pelo Google
              const dadosUsuario = jwtDecode<GoogleTokenPayload>(credentialResponse.credential);
              
              // Registra o usuário no estado da aplicação
              loginComGoogleSucesso(dadosUsuario);
              
              // Redireciona para o checkout ou loja
              router.push('/checkout');
            }
          }}
          onError={() => {
            alert('Falha ao autenticar com o Google. Tente novamente.');
          }}
          useOneTap // Habilita o "One Tap" (aquela caixinha discreta no canto superior da tela)
          shape="pill"
          theme="outline"
          locale="pt_BR"
        />
      </div>
    </div>
  );
}