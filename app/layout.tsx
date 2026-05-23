import type { Metadata } from 'next';
import { cookies } from 'next/headers';
import './globals.css';
import LogoutButton from './components/LogoutButton';

export const metadata: Metadata = {
  title: 'TaskFlow',
  description: 'Gestion de projets collaboratifs',
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Lecture du cookie session côté serveur (Server Component)
  const cookieStore = await cookies();
  const session = cookieStore.get('session');
  const user = session ? JSON.parse(session.value) : null;

  return (
    <html lang="fr">
      <body>
        <header style={{
          background: '#1B8C3E',
          color: 'white',
          padding: '1rem 2rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
        }}>
          <h2 style={{ margin: 0, fontWeight: 700, letterSpacing: '-0.5px' }}>
            🌿 TaskFlow
          </h2>
          <nav style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <a href="/dashboard" style={{ color: 'white', opacity: 0.9 }}>Dashboard</a>
            {user && <span style={{ opacity: 0.8, fontSize: 14 }}>👤 {user.name}</span>}
            {user && <LogoutButton />}
            {!user && <a href="/login" style={{ color: 'white' }}>Login</a>}
          </nav>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
