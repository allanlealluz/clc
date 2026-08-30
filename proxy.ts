// proxy.ts
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function proxy(request: NextRequest) {
  // Comentado temporariamente para você conseguir acessar o /admin enquanto desenvolve
  // const token = request.cookies.get('auth_token')?.value;
  // if (request.nextUrl.pathname.startsWith('/admin') && !token) {
  //   return NextResponse.redirect(new URL('/', request.url));
  // }

  return NextResponse.next();
}

// Exportação padrão obrigatória no Next.js
export default proxy;

export const config = {
  matcher: ['/admin/:path*'],
};