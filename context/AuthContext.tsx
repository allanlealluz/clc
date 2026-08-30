// context/AuthContext.tsx
'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export interface Usuario {
  id: string;
  nome: string;
  email: string;
  avatar?: string;
}

interface AuthContextType {
  usuario: Usuario | null;
  carregando: boolean;
  loginComGoogleSucesso: (dadosGoogle: { sub: string; name: string; email: string; picture: string }) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [usuario, setUsuario] = useState<Usuario | null>(null);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    try {
      const usuarioSalvo = localStorage.getItem('@clc:usuario');
      if (usuarioSalvo && usuarioSalvo !== 'undefined') {
        setUsuario(JSON.parse(usuarioSalvo));
      }
    } catch (e) {
      localStorage.removeItem('@clc:usuario');
    } finally {
      setCarregando(false);
    }
  }, []);

  const loginComGoogleSucesso = (dados: { sub: string; name: string; email: string; picture: string }) => {
    const usuarioAutenticado: Usuario = {
      id: dados.sub, // ID único fornecido pelo Google
      nome: dados.name,
      email: dados.email,
      avatar: dados.picture,
    };

    setUsuario(usuarioAutenticado);
    localStorage.setItem('@clc:usuario', JSON.stringify(usuarioAutenticado));
  };

  const logout = () => {
    setUsuario(null);
    localStorage.removeItem('@clc:usuario');
  };

  return (
    <AuthContext.Provider value={{ usuario, carregando, loginComGoogleSucesso, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth deve ser usado dentro de AuthProvider');
  return context;
}