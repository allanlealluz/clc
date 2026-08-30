'use client';

import React, { createContext, useContext } from 'react';
import { SessionProvider, useSession, signOut } from 'next-auth/react';

export interface Usuario {
  id: string;
  nome: string;
  email: string;
  avatar?: string;
}

interface AuthContextType {
  usuario: Usuario | null;
  carregando: boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

function AuthBridge({ children }: { children: React.ReactNode }) {
  const { data: session, status } = useSession();

  const usuario: Usuario | null = session?.user
    ? {
        id: session.user.id,
        nome: session.user.name ?? '',
        email: session.user.email ?? '',
        avatar: session.user.image ?? undefined,
      }
    : null;

  return (
    <AuthContext.Provider
      value={{ usuario, carregando: status === 'loading', logout: () => signOut({ callbackUrl: '/' }) }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <AuthBridge>{children}</AuthBridge>
    </SessionProvider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth deve ser usado dentro de AuthProvider');
  return context;
}