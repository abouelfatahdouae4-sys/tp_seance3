# TaskFlow Next.js — Séances 1 & 2

Projet Next.js 14 (App Router) avec TypeScript, Server Actions, API Routes et Auth par cookies.

## Structure complète

```
taskflow-next/
├── app/
│   ├── globals.css
│   ├── layout.tsx              # Header + cookies() + LogoutButton
│   ├── page.tsx                # route / (accueil)
│   ├── login/
│   │   └── page.tsx            # 'use client' + useActionState + login
│   ├── dashboard/
│   │   ├── page.tsx            # Server Component + fetch + AddProjectForm
│   │   └── AddProjectForm.tsx  # 'use client' + form action={addProject}
│   ├── projects/[id]/
│   │   └── page.tsx            # Server Component + fetch par id
│   ├── actions/
│   │   ├── projects.ts         # 'use server' : add, rename, delete
│   │   └── auth.ts             # 'use server' : login, logout
│   ├── api/projects/
│   │   ├── route.ts            # GET + POST
│   │   └── [id]/route.ts       # GET + PUT + DELETE
│   └── components/
│       └── LogoutButton.tsx    # 'use client' + form action={logout}
├── middleware.ts               # Protège /dashboard et /projects/*
├── db.json                     # Données (lu directement par les API Routes)
├── REPONSES_QUESTIONS.md       # Réponses à toutes les questions Q1-Q14
└── package.json
```

## Démarrage

```bash
npm install
npm run dev
```

Ouvrez http://localhost:3000

## Identifiants

- Email : `admin@taskflow.com`
- Mot de passe : `password123`

## Points clés

| Concept | Implémentation |
|---|---|
| **Server Component** | `app/dashboard/page.tsx` — fetch async sans hooks |
| **Client Component** | `AddProjectForm.tsx`, `LoginPage` — `'use client'` |
| **Server Action** | `app/actions/projects.ts` — `'use server'` |
| **API Routes** | `app/api/projects/route.ts` + `[id]/route.ts` |
| **Auth cookies** | `httpOnly` cookie + `middleware.ts` |
| **Middleware** | Protège `/dashboard` et `/projects/*` avant génération HTML |

## Notes

- Séance 1 utilisait `json-server` sur `:4000`. Depuis la Séance 2 (Partie 3), tout passe par les **API Routes internes** (`/api/projects`). Vous pouvez arrêter json-server.
- Le cookie de session est `httpOnly` → invisible à `document.cookie` (protection XSS).
- Le middleware bloque avant toute génération de HTML → zéro flash de contenu privé.
