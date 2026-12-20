import { cert, getApps, initializeApp, type App } from 'firebase-admin/app';
import { getFirestore, type Firestore } from 'firebase-admin/firestore';

let cachedDb: Firestore | null | undefined;

function criarApp(): App | null {
  const projectId = process.env.FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  // No painel da Vercel a chave é colada com "\n" literais; localmente pode vir com quebras reais.
  const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n');

  if (!projectId || !clientEmail || !privateKey) return null;

  const existente = getApps()[0];
  if (existente) return existente;

  return initializeApp({ credential: cert({ projectId, clientEmail, privateKey }) });
}

/**
 * Retorna o Firestore, ou null quando as credenciais não estão configuradas.
 * Quem chama deve negar a operação (falha fechada) quando o retorno for null.
 */
export function getDb(): Firestore | null {
  if (cachedDb !== undefined) return cachedDb;
  const app = criarApp();
  cachedDb = app ? getFirestore(app) : null;
  return cachedDb;
}
