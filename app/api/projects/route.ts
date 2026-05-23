// app/api/projects/route.ts
// Séance 2 - Partie 3.1 : API Routes GET + POST
// Plus besoin de json-server ! Next.js EST le serveur.
// Les API Routes lisent et écrivent directement dans db.json.

import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const DB_PATH = path.join(process.cwd(), 'db.json');

function readDB() {
  const data = JSON.parse(fs.readFileSync(DB_PATH, 'utf-8'));
  return data;
}

function writeDB(data: any) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
}

// GET /api/projects → retourne tous les projets
export async function GET() {
  const db = readDB();
  return NextResponse.json(db.projects);
}

// POST /api/projects → crée un nouveau projet
export async function POST(request: Request) {
  const body = await request.json();
  const db = readDB();

  const newProject = {
    id: String(Date.now()),
    name: body.name,
    color: body.color || '#3498db',
  };

  db.projects.push(newProject);
  writeDB(db);

  return NextResponse.json(newProject, { status: 201 });
}

/*
 * ➤ Q4 (Séance 2) : Testez http://localhost:3000/api/projects dans le navigateur
 * → Vous voyez le JSON des projets, directement servi par Next.js !
 * C'est une vraie API REST intégrée à votre projet Next.js.
 *
 * ➤ Q5 (Séance 2) : Différence Server Action vs API Route
 *
 * Server Action :
 *   - Appelée via <form action={...}> ou directement en JS
 *   - Pas d'URL publique exposée
 *   - Peut utiliser revalidatePath, cookies(), redirect() directement
 *   - Uniquement depuis Next.js (pas d'app mobile externe)
 *   - Idéale pour les mutations liées à l'UI
 *
 * API Route :
 *   - URL publique : GET/POST/PUT/DELETE /api/...
 *   - Consommable par n'importe quel client (mobile, Postman, autre frontend)
 *   - Retourne JSON, gère les headers HTTP manuellement
 *   - Idéale pour exposer une API à des clients externes
 *
 * ➤ Q13 (Séance 2) : Si vous arrêtez json-server, les API Routes fonctionnent-elles ?
 * OUI ! json-server n'est plus du tout utilisé depuis la Partie 3.
 * Les API Routes lisent directement db.json via fs.readFileSync.
 * Next.js est à la fois le serveur web ET le serveur d'API.
 */
