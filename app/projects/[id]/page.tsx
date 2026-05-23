// app/projects/[id]/page.tsx
// Server Component avec route dynamique
// params est passé en PROP par le serveur (pas de useParams hook côté client)

interface Project {
  id: string;
  name: string;
  color: string;
}

interface Props {
  params: Promise<{ id: string }>;
}

export default async function ProjectPage({ params }: Props) {
  /*
   * ➤ Q3 (Séance 1) : En React, useParams() est un hook côté CLIENT.
   * En Next.js, params est passé par le SERVEUR en prop au composant.
   * Différence fondamentale : ici c'est du SSR, pas du CSR.
   * Le composant s'exécute sur le serveur, pas dans le navigateur.
   */
  const { id } = await params;

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_URL || 'http://localhost:3000'}/api/projects/${id}`,
    { cache: 'no-store' }
  );

  /*
   * Gestion d'erreur : si le projet n'existe pas (res.ok = false)
   * En React SPA, il fallait : useState(null) + useEffect + loading + error state
   * Ici : un simple if suffit !
   */
  if (!res.ok) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        <h2 style={{ color: '#e74c3c' }}>❌ Projet non trouvé</h2>
        <p style={{ color: '#666', margin: '1rem 0' }}>
          Le projet avec l&apos;id <strong>{id}</strong> n&apos;existe pas.
        </p>
        <a href="/dashboard" style={{
          display: 'inline-block',
          padding: '8px 16px',
          background: '#1B8C3E',
          color: 'white',
          borderRadius: 6,
        }}>
          ← Retour au Dashboard
        </a>
      </div>
    );
  }

  const project: Project = await res.json();

  return (
    <div style={{ padding: '2rem', maxWidth: 700, margin: '0 auto' }}>
      <a href="/dashboard" style={{ color: '#666', fontSize: 14 }}>
        ← Retour au Dashboard
      </a>

      <div style={{
        marginTop: '1.5rem',
        background: 'white',
        borderRadius: 12,
        padding: '2rem',
        boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
      }}>
        {/* En-tête du projet avec sa couleur */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: '1rem' }}>
          <span style={{
            width: 20,
            height: 20,
            borderRadius: '50%',
            background: project.color,
            display: 'inline-block',
            flexShrink: 0,
          }} />
          <h1 style={{ margin: 0, color: '#1B8C3E' }}>{project.name}</h1>
        </div>

        <p style={{ color: '#888', fontSize: 14 }}>ID : {project.id}</p>

        <div style={{
          marginTop: '1.5rem',
          padding: '1rem',
          background: '#f9fafb',
          borderRadius: 8,
          border: '1px solid #eee',
        }}>
          <p style={{ color: '#555', fontSize: 14 }}>
            📌 Page détail du projet — rendu côté serveur (SSR)
          </p>
          <p style={{ color: '#888', fontSize: 13, marginTop: 4 }}>
            Cette page a été générée par le serveur Next.js. Le HTML contient déjà
            les données du projet. Faites Ctrl+U pour le vérifier !
          </p>
        </div>
      </div>
    </div>
  );
}
