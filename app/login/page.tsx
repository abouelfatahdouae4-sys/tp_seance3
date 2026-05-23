'use client';
// Séance 2 : Login avec Server Action + useActionState
// Plus de useState pour email/password/error/loading → useActionState gère tout !
import { useActionState } from 'react';
import { login } from '../actions/auth';

export default function LoginPage() {
  // useActionState(action, initialState)
  // → [state, formAction, pending]
  // state   = ce que retourne la Server Action (ex: { error: '...' })
  // pending = true pendant l'envoi (remplace loading)
  const [state, formAction, pending] = useActionState(login, null);

  return (
    <div style={{
      padding: '2rem',
      maxWidth: 400,
      margin: '4rem auto',
      background: 'white',
      borderRadius: 12,
      boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
    }}>
      <h1 style={{ color: '#1B8C3E', marginBottom: 8 }}>🌿 TaskFlow</h1>
      <p style={{ color: '#666', marginBottom: '1.5rem' }}>
        Connectez-vous pour continuer
      </p>

      {/* Affichage de l'erreur retournée par la Server Action */}
      {state?.error && (
        <p style={{
          color: '#e74c3c',
          background: '#fdecea',
          padding: '8px 12px',
          borderRadius: 6,
          marginBottom: 12,
          fontSize: 14,
        }}>
          ⚠️ {state.error}
        </p>
      )}

      {/*
        form action={formAction} : Next.js relie le formulaire à la Server Action
        Pas de onSubmit, pas de preventDefault, pas de fetch ici !
      */}
      <form action={formAction} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <input
          name="email"
          type="email"
          placeholder="Email"
          defaultValue="admin@taskflow.com"
          required
          style={{ padding: 10, borderRadius: 6, border: '1px solid #ddd', fontSize: 14 }}
        />
        <input
          name="password"
          type="password"
          placeholder="Mot de passe"
          required
          style={{ padding: 10, borderRadius: 6, border: '1px solid #ddd', fontSize: 14 }}
        />
        <button
          type="submit"
          disabled={pending}
          style={{
            padding: 12,
            background: pending ? '#aaa' : '#1B8C3E',
            color: 'white',
            border: 'none',
            borderRadius: 6,
            cursor: pending ? 'not-allowed' : 'pointer',
            fontWeight: 600,
            fontSize: 15,
            transition: 'background 0.2s',
          }}
        >
          {pending ? '⏳ Connexion...' : 'Se connecter'}
        </button>
      </form>

      <p style={{ marginTop: 16, fontSize: 13, color: '#999', textAlign: 'center' }}>
        Identifiants : admin@taskflow.com / password123
      </p>
    </div>
  );
}

/*
 * ➤ Q6 (Séance 2) : Comparaison avec React SPA
 * React SPA Login avait : useState×4 (email, password, error, loading)
 * Next.js Login a : useActionState×1 → 3 useState en moins !
 * La Server Action gère la validation côté serveur et retourne { error } si besoin.
 *
 * ➤ Q7 (Séance 2) : Cookie 'session'
 * Ouvrez F12 > Application > Cookies > localhost:3000
 * Vous verrez le cookie 'session' avec HttpOnly = true
 * Dans la console : document.cookie → le cookie n'apparaît PAS (httpOnly protège contre XSS)
 */
