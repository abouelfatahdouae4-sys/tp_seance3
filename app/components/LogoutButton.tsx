'use client';
// Séance 2 - Partie 6.1 : Bouton de déconnexion
// Client Component car il déclenche une Server Action via <form>
import { logoutAction } from '../actions/auth';

export default function LogoutButton() {
  return (
    <form action={logoutAction}>
      <button
        type="submit"
        style={{
          background: 'none',
          border: '1px solid rgba(255,255,255,0.7)',
          color: 'white',
          padding: '4px 14px',
          borderRadius: 6,
          cursor: 'pointer',
          fontSize: 14,
          fontWeight: 500,
          transition: 'background 0.2s',
        }}
        onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.15)')}
        onMouseLeave={e => (e.currentTarget.style.background = 'none')}
      >
        Déconnexion
      </button>
    </form>
  );
}
