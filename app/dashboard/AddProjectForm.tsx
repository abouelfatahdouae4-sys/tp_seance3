'use client';
// Séance 2 - Partie 1.2 : Formulaire d'ajout de projet
// useFormStatus() DOIT être dans un composant ENFANT du <form>
import { useFormStatus } from 'react-dom';
import { addProject } from '../actions/projects';

// Composant enfant séparé pour useFormStatus
// ⚠️ Ne pas mettre useFormStatus() dans AddProjectForm directement !
function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      style={{
        padding: '8px 16px',
        background: pending ? '#aaa' : '#1B8C3E',
        color: 'white',
        border: 'none',
        borderRadius: 6,
        cursor: pending ? 'not-allowed' : 'pointer',
        fontWeight: 600,
        whiteSpace: 'nowrap',
        transition: 'background 0.2s',
      }}
    >
      {pending ? '⏳ Création...' : '+ Nouveau projet'}
    </button>
  );
}

export default function AddProjectForm() {
  return (
    /*
     * form action={addProject} : Next.js appelle la Server Action directement
     * Pas de fetch, pas de onSubmit, pas d'état !
     * La Server Action POST sur l'API puis appelle revalidatePath('/dashboard')
     * → la page se recharge automatiquement avec les nouvelles données
     */
    <form
      action={addProject}
      style={{
        display: 'flex',
        gap: 8,
        marginBottom: 20,
        flexWrap: 'wrap',
      }}
    >
      <input
        name="name"
        placeholder="Nom du projet"
        required
        style={{
          padding: '8px 12px',
          borderRadius: 6,
          border: '1px solid #ddd',
          fontSize: 14,
          flexGrow: 1,
          minWidth: 180,
        }}
      />
      <input
        name="color"
        type="color"
        defaultValue="#3498db"
        title="Couleur du projet"
        style={{ width: 44, height: 38, border: 'none', cursor: 'pointer', borderRadius: 4 }}
      />
      <SubmitButton />
    </form>
  );
}
