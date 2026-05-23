'use server';
// Séance 2 - Partie 4 : Authentification avec cookies

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

// ────────────────────────────────────────────────
// Login
// ────────────────────────────────────────────────
export async function login(prevState: any, formData: FormData) {
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;

  // Validation côté serveur — les credentials ne transitent jamais par le client
  if (email !== 'admin@taskflow.com' || password !== 'password123') {
    // On retourne l'erreur → useActionState la récupère dans state.error
    return { error: 'Email ou mot de passe incorrect' };
  }

  // Création du cookie de session
  const cookieStore = await cookies();
  cookieStore.set('session', JSON.stringify({
    email,
    name: 'Admin',
    role: 'admin',
  }), {
    httpOnly: true,  // ← INVISIBLE par JavaScript (document.cookie ne le voit pas)
    secure: false,   // true en production (HTTPS uniquement)
    maxAge: 3600,    // 1 heure
    path: '/',
    sameSite: 'lax',
  });

  /*
   * ➤ Q7 (Séance 2) : Le cookie 'session' dans F12 > Application > Cookies
   * Vous le voyez dans les DevTools MAIS dans la console :
   *   document.cookie → ne montre PAS 'session' (httpOnly: true)
   * C'est la protection anti-XSS : un script malveillant injecté dans la page
   * ne peut pas voler le cookie de session. C'est la protection ultime !
   *
   * ➤ Q12 (Séance 2) : Avantage sécurité vs React SPA
   * React SPA : JWT en mémoire ou localStorage → volable par XSS
   * Next.js : cookie HttpOnly → inaccessible au JS → résistant au XSS
   * Le middleware bloque AVANT génération du HTML → pas de flash de contenu privé
   *
   * ➤ Q14 (Séance 2) : Un script XSS peut-il voler le cookie HttpOnly ?
   * NON. C'est précisément le but de httpOnly: true.
   * document.cookie ne retourne pas les cookies HttpOnly.
   * Seul le serveur peut les lire (via cookies() de next/headers).
   */
  redirect('/dashboard');
}

// ────────────────────────────────────────────────
// Logout
// ────────────────────────────────────────────────
export async function logoutAction() {
  const cookieStore = await cookies();
  cookieStore.delete('session');
  redirect('/login');
}
