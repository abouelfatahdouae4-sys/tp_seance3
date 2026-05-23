'use server';
// 'use server' en haut du fichier = TOUTES les fonctions exportées s'exécutent
// sur le SERVEUR. Pas dans le navigateur. Le bundle client ne les contient pas.

import { revalidatePath } from 'next/cache';

const API_URL = process.env.NEXT_PUBLIC_URL || 'http://localhost:3000';

// ────────────────────────────────────────────────
// Séance 2 - Partie 1.1 : Ajouter un projet
// ────────────────────────────────────────────────
export async function addProject(formData: FormData) {
  const name = formData.get('name') as string;
  const color = formData.get('color') as string;

  await fetch(`${API_URL}/api/projects`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, color }),
  });

  // Invalide le cache de /dashboard → Next.js re-fetche les données
  // L'utilisateur voit le nouveau projet sans rafraîchir manuellement
  revalidatePath('/dashboard');
}

// ────────────────────────────────────────────────
// Séance 2 - Partie 2.1 : Renommer un projet (À VOUS)
// ────────────────────────────────────────────────
export async function renameProject(formData: FormData) {
  const id = formData.get('id') as string;
  const newName = formData.get('newName') as string;

  // D'abord on récupère le projet pour avoir sa couleur actuelle
  // (le PUT doit contenir TOUS les champs)
  const existing = await fetch(`${API_URL}/api/projects/${id}`);
  const project = await existing.json();

  await fetch(`${API_URL}/api/projects/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: newName, color: project.color }),
  });

  revalidatePath('/dashboard');
}

// ────────────────────────────────────────────────
// Séance 2 - Partie 2.2 : Supprimer un projet (À VOUS)
// ────────────────────────────────────────────────
export async function deleteProject(formData: FormData) {
  const id = formData.get('id') as string;

  await fetch(`${API_URL}/api/projects/${id}`, {
    method: 'DELETE',
  });

  revalidatePath('/dashboard');
}

/*
 * ➤ Q11 (Séance 2) : Server Actions vs API Routes — lequel utiliser ?
 *
 * Server Actions → pour les formulaires dans l'app Next.js elle-même.
 *   Avantages : pas de fetch manuel, intégration native avec <form>, revalidatePath,
 *   useFormStatus, useActionState. Parfait pour les mutations dans l'UI.
 *
 * API Routes → pour exposer une API consommée par des clients externes
 *   (app mobile, autre frontend, Postman...).
 *   Pour une app mobile qui consomme la même API : API Routes obligatoires,
 *   car une app mobile ne peut pas appeler des Server Actions directement.
 */
