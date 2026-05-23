// app/page.tsx — Route /
// Server Component (par défaut, pas de 'use client')
export default function Home() {
  return (
    <div style={{
      padding: '4rem 2rem',
      textAlign: 'center',
      maxWidth: 600,
      margin: '0 auto',
    }}>
      <h1 style={{ fontSize: '2.5rem', color: '#1B8C3E', marginBottom: '1rem' }}>
        🌿 Bienvenue sur TaskFlow
      </h1>
      <p style={{ fontSize: '1.1rem', color: '#666', marginBottom: '2rem' }}>
        Gestion de projets collaboratifs — version Next.js 14
      </p>
      <a
        href="/login"
        style={{
          display: 'inline-block',
          padding: '12px 28px',
          background: '#1B8C3E',
          color: 'white',
          borderRadius: 8,
          fontWeight: 600,
          fontSize: '1rem',
        }}
      >
        Se connecter →
      </a>
    </div>
  );
}
