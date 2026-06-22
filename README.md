# WorkLane

A freelance client portal where freelancers manage projects, share deliverables, and collect client approvals — without the email and WhatsApp chaos.

**Live demo:** [worklane-6bffc.web.app](https://worklane-6bffc.web.app)

---

## What it does

Freelancers create project workspaces, add deliverables, and attach file links (Google Drive, Dropbox, Figma, etc.) as versioned uploads. Each deliverable can be shared with a client through a scoped, token-based link — no account required on the client's side. The client opens the link, reviews the file, and either approves it or requests a revision with a written reason. Every status change is tracked, and access to client-facing data is enforced at the database permission layer, not just hidden in the UI.

## Core features

- **Role-based access** — freelancer and client see fundamentally different views of the same data
- **Scoped share links** — token-based, time-expiring links that give clients read-only access to a single deliverable, with zero ability to reach anything else in the system
- **Approval / revision flow** — deliverables move through defined states (draft → submitted → approved / revision requested), with revision requests requiring a written reason
- **File version history** — every new version is preserved, not overwritten, with version numbers and optional notes
- **Cascading deletes** — deleting a project removes its deliverables and version history in Firestore, with no orphaned data left behind
- **Firestore Security Rules** — access control enforced server-side, including public unauthenticated reads scoped strictly to valid, non-expired share tokens

## Tech stack

| Layer | Technology |
|---|---|
| Frontend | React (Vite) |
| State management | Redux Toolkit |
| Routing | React Router v6 |
| Backend / Auth | Firebase Authentication |
| Database | Firebase Firestore |
| Styling | Tailwind CSS |
| Hosting | Firebase Hosting |

## Architecture notes

- **Firestore Security Rules**, not just frontend route guards, enforce who can read and write each collection. Public client access to a deliverable is permitted only when a valid `shareToken` exists and `tokenExpiresAt` has not passed — checked server-side on every request, not assumed from the URL.
- **File storage uses external links** (Google Drive, Dropbox, Figma, etc.) rather than direct binary uploads to Firebase Storage, since Storage requires a paid Firebase plan. Version tracking, version numbers, and approval state are unaffected by this — only the underlying file transport differs from a Storage-based upload.
- **Redux Toolkit** manages auth, projects, deliverables, and version state with async thunks wrapping all Firestore calls, keeping components free of direct database logic.
- **Cascading deletes** are handled with Firestore batched writes — deleting a project also removes every deliverable and version document tied to it, rather than leaving orphaned records.

## Running locally

```bash
git clone https://github.com/techhandler14-code/worklane.git
cd worklane
npm install
```

Create a `.env` file in the project root with your own Firebase project credentials:

```
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
```

```bash
npm run dev
```

## Status

Actively built as a portfolio project. Core flows (auth, project/deliverable management, share links, revision requests, deletes) are complete and tested end-to-end.
