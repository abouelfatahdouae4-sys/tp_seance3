// app/api/projects/[id]/route.ts
// Séance 2 - Partie 3.3 : API Route dynamique (À VOUS)
// Gère GET /api/projects/:id, PUT /api/projects/:id, DELETE /api/projects/:id

import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const DB_PATH = path.join(process.cwd(), 'db.json');

function readDB() {
  return JSON.parse(fs.readFileSync(DB_PATH, 'utf-8'));
}

function writeDB(data: any) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
}

// GET /api/projects/:id → retourne un projet par son id (ou 404)
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const db = readDB();
  const project = db.projects.find((p: any) => p.id === id);

  if (!project) {
    return NextResponse.json({ error: 'Projet non trouvé' }, { status: 404 });
  }

  return NextResponse.json(project);
}

// PUT /api/projects/:id → modifie le nom (et la couleur) du projet
export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await request.json();
  const db = readDB();

  const index = db.projects.findIndex((p: any) => p.id === id);

  if (index === -1) {
    return NextResponse.json({ error: 'Projet non trouvé' }, { status: 404 });
  }

  // Mise à jour du projet (on conserve l'id)
  db.projects[index] = {
    ...db.projects[index],
    name: body.name ?? db.projects[index].name,
    color: body.color ?? db.projects[index].color,
  };

  writeDB(db);
  return NextResponse.json(db.projects[index]);
}

// DELETE /api/projects/:id → supprime le projet du tableau
export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const db = readDB();

  const index = db.projects.findIndex((p: any) => p.id === id);

  if (index === -1) {
    return NextResponse.json({ error: 'Projet non trouvé' }, { status: 404 });
  }

  db.projects.splice(index, 1);
  writeDB(db);

  return NextResponse.json({ success: true, deleted: id });
}
