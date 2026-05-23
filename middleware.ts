// middleware.ts — À la RACINE du projet (PAS dans app/)
// Séance 2 - Partie 5 : Middleware de protection des routes
//
// Le middleware s'exécute AVANT que le serveur génère le HTML.
// Si pas de session → redirect vers /login IMMÉDIATEMENT.
// Aucun contenu privé n'est jamais envoyé au navigateur.

import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const session = request.cookies.get('session');

  // Si pas de cookie de session et route protégée → redirect vers login
  if (!session) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  // Cookie présent → on laisse passer la requête
  return NextResponse.next();
}

// Quelles routes protéger
// /dashboard et tout ce qui est en dessous (/dashboard/xxx)
// /projects et tout ce qui est en dessous (/projects/42)
export const config = {
  matcher: ['/dashboard/:path*', '/projects/:path*'],
};

/*
 * ➤ Q8 (Séance 2) : Flash de contenu en React SPA vs Next.js
 * React SPA : ProtectedRoute chargeait d'abord le Dashboard, puis useEffect
 *             vérifiait l'auth et redirectait → bref flash du contenu privé.
 * Next.js : le middleware intercepte la requête AVANT que le serveur génère
 *           le moindre HTML. La page Dashboard ne se charge MÊME PAS.
 *           Zéro flash, zéro fuite de contenu privé.
 *
 * ➤ Q9 (Séance 2) : Pourquoi middleware.ts est à la racine, pas dans app/ ?
 * Le middleware fait partie de l'infrastructure Next.js, pas du routing app/.
 * Il doit être résolu par Next.js avant même le traitement des routes app/.
 * Mis dans app/, il serait traité comme une page/route, pas comme un middleware.
 * La racine du projet est la seule position reconnue par Next.js pour ce fichier.
 */
