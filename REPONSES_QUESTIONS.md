# Réponses aux questions — TaskFlow Next.js (Séances 1 & 2)

---

## Séance 1 — Du CSR au SSR

### Q1 : Différences de structure React (Vite) vs Next.js

| React (Vite) | Next.js |
|---|---|
| `src/` | `app/` |
| `main.tsx` (point d'entrée) | `layout.tsx` (layout global) |
| `App.tsx` (routeur central) | `page.tsx` (chaque dossier = route) |
| `react-router-dom` dans le code | Routing = structure des dossiers |
| `vite.config.ts` | `next.config.ts` |
| `index.html` | Pas d'index.html (généré côté serveur) |

**Différence fondamentale** : En React, le routing est **dans le code** (composants + `<Route>`). En Next.js, le routing est la **structure des dossiers** — créer un dossier `app/login/page.tsx` crée automatiquement la route `/login`.

---

### Q2 : Nombre de fichiers pour une route

- **Next.js** : 1 fichier (`app/login/page.tsx`). La route existe automatiquement.
- **React Router** : 3 étapes — créer le composant + ajouter `<Route path="/login">` dans `App.tsx` + l'importer.

---

### Q3 : Récupérer l'id en React vs Next.js

- **React (CSR)** : `const { id } = useParams()` — hook côté **client**, s'exécute dans le navigateur après le chargement.
- **Next.js** : `params` est passé en **prop** par le **serveur** au composant. Pas de hook, pas de JavaScript client.

**Différence fondamentale** : Next.js passe les paramètres dynamiques côté serveur. Le composant s'exécute sur le serveur, le HTML est déjà rendu avec les données.

---

### Q5 : Lignes de code pour charger les projets

**React SPA** (~10 lignes) :
```tsx
const [projects, setProjects] = useState([]);
const [loading, setLoading] = useState(true);

useEffect(() => {
  fetch('http://localhost:4000/projects')
    .then(r => r.json())
    .then(data => {
      setProjects(data);
      setLoading(false);
    });
}, []);

if (loading) return <p>Chargement...</p>;
```

**Next.js** (3 lignes) :
```tsx
const res = await fetch('http://localhost:4000/projects', { cache: 'no-store' });
const projects = await res.json();
```

Pas de `useState`, pas de `useEffect`, pas de `loading`. Le composant est `async`, le fetch s'exécute sur le **serveur**.

---

### Q6 : Requête GET visible dans F12 > Network ?

**NON.** La requête `GET /projects` est faite par le **serveur Next.js**, pas par le navigateur. Le client reçoit directement le HTML avec les projets déjà intégrés. C'est le principe du SSR (Server-Side Rendering).

---

### Q7 : Pourquoi 'use client' pour Login et pas pour Dashboard ?

- **Dashboard** = affichage pur de données → **Server Component**. Pas d'interactivité, pas de state.
- **Login** = interactivité (`useState`, `onChange`, `onSubmit`) → **Client Component** obligatoire. Les hooks React ne fonctionnent que côté client.

---

### Q8 : useNavigate() en React vs Next.js

- **React** : `useNavigate()` de `react-router-dom`
- **Next.js** : `useRouter()` de `next/navigation` → `router.push('/dashboard')`

---

### Q9 & Q10 : View Source — React SPA vs Next.js

- **React SPA** (`localhost:5173/dashboard`) : `Ctrl+U` → `<div id="root"></div>` + des `<script>`. **Zéro contenu**. Les projets ne sont pas dans le HTML source.
- **Next.js** (`localhost:3000/dashboard`) : `Ctrl+U` → le HTML contient **déjà les noms des projets**. C'est ça le SSR.

**Impact** : Google peut indexer le contenu. L'utilisateur voit la page instantanément (pas de flash blanc). Meilleur SEO et performance.

---

### Q11 : Header persistant en React Router

En React Router, on plaçait le `<Header>` dans le composant racine (`App.tsx`) **en dehors** des `<Routes>`, ou dans un layout commun qui wrappait toutes les routes. En Next.js, `layout.tsx` gère ça nativement.

---

### Q12 : Layout spécifique au Dashboard (avec Sidebar)

Créer `app/dashboard/layout.tsx`. Next.js applique les layouts de façon imbriquée : `app/layout.tsx` (global) → `app/dashboard/layout.tsx` (spécifique au dashboard).

---

### Q13 : Server Component et onClick

**NON.** Un Server Component ne peut pas utiliser `onClick`. Les gestionnaires d'événements (`onClick`, `onChange`, `onSubmit`) nécessitent JavaScript côté client. Un Server Component s'exécute sur le serveur, il n'a pas accès au DOM.

---

### Q14 : Transformer toute la page en Client Component pour un bouton ?

**NON.** Il suffit d'extraire le bouton dans un composant séparé marqué `'use client'` et de l'importer. La page Dashboard reste un Server Component. C'est le principe de la **composition** : on "descend" le `'use client'` le plus bas possible dans l'arbre.

---

### Q15 : Avantage sécurité — fetch côté serveur

Le navigateur ne voit jamais l'URL `:4000` de json-server. Avantages :
- **Sécurité** : l'URL interne du serveur de données n'est pas exposée au client.
- **CORS** : pas de problème de Cross-Origin, tout passe par le serveur Next.js.
- **Credentials** : les tokens/clés API pour accéder à la DB restent sur le serveur, jamais dans le bundle client.

---

## Séance 2 — Server Actions, API Routes & Auth

### Q1 : Différence pour voir le nouveau projet après POST

- **React SPA** : il fallait appeler `setProjects([...projects, newProject])` pour mettre à jour le state local manuellement.
- **Next.js** : `revalidatePath('/dashboard')` dans la Server Action invalide le cache. Next.js re-fetche automatiquement côté serveur. Aucun state à gérer !

---

### Q3 : Bouton supprimer = `<form>` avec `<input type="hidden">`, pourquoi pas onClick ?

Le Dashboard est un **Server Component**. Les Server Components ne peuvent pas avoir de gestionnaires d'événements JavaScript (`onClick`). Le formulaire HTML est la façon native d'envoyer des données au serveur. Bonus : ça fonctionne même avec JavaScript désactivé dans le navigateur.

---

### Q4 : `http://localhost:3000/api/projects` dans le navigateur

Vous voyez le **JSON des projets** directement dans le navigateur. C'est une vraie API REST, intégrée à votre projet Next.js, plus besoin de json-server.

---

### Q5 : Différence Server Action vs API Route

| | Server Action | API Route |
|---|---|---|
| **URL** | Pas d'URL publique | URL exposée (`/api/...`) |
| **Appel** | `<form action={...}>` | `fetch('/api/projects')` |
| **Clients** | Uniquement Next.js | N'importe quel client (mobile, Postman...) |
| **Accès** | `revalidatePath`, `cookies()`, `redirect()` directs | Doit retourner `NextResponse` manuellement |
| **Cas d'usage** | Mutations UI dans l'app | API publique pour clients externes |

---

### Q6 : useState en moins dans le Login Séance 2

**React SPA** : `useState` × 4 (email, password, error, loading)
**Next.js** : `useActionState` × 1 → **3 `useState` en moins**

`useActionState` remplace : l'état de l'erreur (retourné par la Server Action), le state `loading` (via `pending`), et les états `email`/`password` (gérés nativement par `<form>`).

---

### Q7 : Cookie 'session' dans F12 > Application > Cookies

- **Visible dans DevTools** : OUI (Application > Cookies > localhost:3000)
- **Lisible avec `document.cookie`** : **NON** car `httpOnly: true`

Un script XSS injecté dans la page ne peut pas accéder au cookie. C'est la protection anti-XSS ultime.

---

### Q8 : Flash de contenu — React SPA vs Middleware Next.js

- **React SPA** : `ProtectedRoute` chargeait d'abord le Dashboard, puis `useEffect` vérifiait l'auth et redirectait → **bref flash** du contenu privé visible.
- **Next.js** : le middleware intercepte la requête **AVANT** que le serveur génère le moindre HTML. La page Dashboard ne se charge même pas. **Zéro flash, zéro fuite.**

---

### Q9 : Pourquoi middleware.ts à la racine ?

Le middleware fait partie de l'infrastructure Next.js, pas du système de routing `app/`. Il doit être résolu par Next.js avant le traitement des routes. À la racine du projet, Next.js le reconnaît comme middleware global. Dans `app/`, il serait interprété comme une page/route normale.

---

### Q10 : Lire le user en Server Component vs React SPA

- **Next.js** : `cookies()` directement dans le Server Component. Zéro configuration.
- **React SPA** : il fallait un `Context` + `useReducer` ou `useAuth()` + passer le user à tous les composants. Plus de Provider, plus de hook, plus de state global.

---

### Q11 : Server Actions vs API Routes — lequel choisir ?

- **Formulaire dans l'app Next.js** → **Server Action**. Plus simple, plus intégré, `revalidatePath` automatique.
- **App mobile qui consomme la même API** → **API Route**. Une app mobile ne peut pas appeler des Server Actions. L'API Route expose une URL HTTP standard accessible par n'importe quel client.

---

### Q12 : Avantage sécurité cookies + middleware vs Context + JWT

| React SPA | Next.js |
|---|---|
| JWT en mémoire ou localStorage | Cookie HttpOnly |
| Volable par XSS (localStorage) | Inaccessible au JS (`httpOnly`) |
| ProtectedRoute = flash possible | Middleware = blocage avant HTML |
| Auth vérifiée côté client | Auth vérifiée côté serveur |

Next.js est fondamentalement plus sécurisé : les données privées ne quittent jamais le serveur si l'utilisateur n'est pas authentifié.

---

### Q13 : Les API Routes fonctionnent-elles sans json-server ?

**OUI.** Depuis la Partie 3, json-server n'est plus utilisé. Les API Routes lisent et écrivent directement dans `db.json` via `fs.readFileSync` / `fs.writeFileSync`. Next.js est à la fois le serveur web et le serveur d'API.

---

### Q14 : Un script XSS peut-il voler le cookie HttpOnly ?

**NON.** C'est précisément l'objectif de `httpOnly: true`. `document.cookie` ne retourne pas les cookies marqués HttpOnly. Seul le serveur peut les lire via l'API `cookies()` de Next.js. Un attaquant qui injecte du JavaScript dans la page ne peut pas exfiltrer le cookie de session.
