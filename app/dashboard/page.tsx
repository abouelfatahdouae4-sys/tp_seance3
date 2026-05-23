// app/dashboard/page.tsx
// Server Component : fetch côté serveur, pas de useState, pas de useEffect !
import AddProjectForm from './AddProjectForm';
import { deleteProject } from '../actions/projects';

interface Project {
  id: string;
  name: string;
  color: string;
}

export default async function DashboardPage() {
  /*
   * fetch() dans un Server Component = s'exécute sur le SERVEUR Next.js
   * Le navigateur ne voit jamais la requête (pas visible dans F12 > Network)
   * cache: 'no-store' = pas de cache, toujours les données fraîches (SSR)
   *
   * Séance 2 : on pointe vers nos API Routes internes au lieu de json-server
   */
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_URL || 'http://localhost:3000'}/api/projects`,
    { cache: 'no-store' }
  );
  const projects: Project[] = await res.json();

  return (
    <div style={{ padding: '2rem', maxWidth: 800, margin: '0 auto' }}>
      <h1 style={{ marginBottom: 8, color: '#1B8C3E' }}>📋 Dashboard</h1>
      <p style={{ color: '#666', marginBottom: '1.5rem' }}>
        {projects.length} projet{projects.length !== 1 ? 's' : ''} en cours
      </p>

      {/* Formulaire d'ajout (Client Component imbriqué dans un Server Component) */}
      <AddProjectForm />

      {/* Liste des projets */}
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {projects.map((p: Project) => (
          <li
            key={p.id}
            style={{
              display: 'flex',
              gap: 12,
              alignItems: 'center',
              marginBottom: 10,
              padding: '12px 16px',
              background: 'white',
              borderRadius: 8,
              boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
            }}
          >
            {/* Indicateur couleur */}
            <span style={{
              width: 14,
              height: 14,
              borderRadius: '50%',
              background: p.color,
              display: 'inline-block',
              flexShrink: 0,
            }} />

            {/* Lien vers la page du projet */}
            <a
              href={`/projects/${p.id}`}
              style={{ flexGrow: 1, fontWeight: 500, color: '#333' }}
            >
              {p.name}
            </a>

            {/*
             * ➤ Q3 (Séance 2) : Bouton supprimer = <form> avec <input type="hidden">
             * Pourquoi pas onClick ?
             * → DashboardPage est un Server Component. Les Server Components
             *   n'ont pas de gestionnaires d'événements côté client.
             *   Le formulaire est la façon native d'envoyer des données au serveur
             *   SANS JavaScript côté client. Ça marche même avec JS désactivé !
             */}
            <form action={deleteProject} style={{ display: 'inline' }}>
              <input type="hidden" name="id" value={p.id} />
              <button
                type="submit"
                title="Supprimer le projet"
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: 16,
                  opacity: 0.6,
                  transition: 'opacity 0.2s',
                }}
              >
                🗑
              </button>
            </form>
          </li>
        ))}
      </ul>

      {projects.length === 0 && (
        <p style={{ color: '#999', textAlign: 'center', padding: '2rem' }}>
          Aucun projet. Créez-en un ci-dessus !
        </p>
      )}
    </div>
  );
}

/*
 * ➤ Q1 (Séance 2) : Différence avec React SPA après un POST
 * React SPA : il fallait appeler setProjects([...projects, newProject]) pour
 *             mettre à jour l'UI manuellement (state local).
 * Next.js : revalidatePath('/dashboard') dans la Server Action invalide le cache
 *           et Next.js re-fetche automatiquement les données côté serveur.
 *           Aucun état local à gérer !
 *
 * ➤ Q5 (Séance 1) : React SPA = ~10 lignes (useState, useEffect, fetch, .then, setProjects, loading)
 *                   Next.js   = 3 lignes (const res = await fetch..., const projects = await res.json())
 *
 * ➤ Q6 (Séance 1) : Dans F12 > Network, vous ne voyez PAS la requête GET /api/projects
 * car elle est faite par le SERVEUR Next.js, pas par le navigateur.
 * Le client reçoit le HTML déjà rendu avec les projets dedans.
 */
