# Nexora

Nexora is a collaborative workspace for designing software systems. Describe an architecture in plain English, refine it with your team on a shared canvas, and download a Markdown specification of the result.

## Design a system

1. Create a project and start with a blank canvas or a starter template.
2. Open **AI Architect** and try a prompt like “Design an order service with a queue, a worker, and a PostgreSQL database.”
3. Invite collaborators with **Share**. Move and resize nodes, edit labels, and connect services while your teammates follow along with live cursors and chat.
4. Open **Specs**, choose **Generate Spec**, then preview or download the Markdown document.

## Run locally

Use Node.js 24 and npm. You’ll need a PostgreSQL development database, a private Vercel Blob store, and accounts for Clerk, Liveblocks, Trigger.dev, and Google AI Studio.

```bash
git clone https://github.com/Jisukumarmishra/Nexora.git
cd Nexora
npm ci
```

The install script generates the Prisma client. Create a local `.env` file in the repository root and fill in the blank values. Keep this file out of Git.

```dotenv
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up

DATABASE_URL=
BLOB_READ_WRITE_TOKEN=
LIVEBLOCKS_SECRET_KEY=

TRIGGER_PROJECT_REF=
TRIGGER_SECRET_KEY=
GOOGLE_AI_API_KEY=
```

Use the development secret key and project reference from the same Trigger.dev project. Make sure the worker can access the same database, Blob store, Liveblocks project, and Google AI key as the app.

Apply the included migrations to the development database and start Next.js.

```bash
npx prisma migrate deploy
npm run dev
```

In a second terminal, start the worker from the Nexora directory.

```bash
npx trigger.dev@4.9.7 dev
```

Open [localhost:3000](http://localhost:3000) and sign in. The worker handles diagram changes and spec generation.

## How it works

| Area | Implementation |
| --- | --- |
| Interface | Next.js, React, TypeScript, Tailwind CSS, and shadcn/ui |
| Authentication | Clerk sign-in and project access checks in Next.js route handlers |
| Canvas | React Flow for diagrams and Liveblocks for shared edits, presence, and chat |
| AI tasks | Trigger.dev runs [the design agent](trigger/design-agent.ts) and [the spec generator](trigger/generate-spec.ts) with Google Gemini |
| Storage | PostgreSQL and Prisma store project metadata and access records. Private Vercel Blob storage holds canvas snapshots and Markdown files. |

Run `npm run lint` for ESLint, `npm run build` for a production build, and `npm start` to serve that build.

## Upstream attribution

Nexora is based on [Ghost AI](https://github.com/adrianhajdin/ghost-ai) by Adrian Hajdin (JavaScript Mastery) and its contributors. See [ATTRIBUTION.md](ATTRIBUTION.md) for the source revision, original copyright notice, and licensing context.

JavaScript Mastery provides the [original tutorial](https://youtu.be/14RP8liACqo) and [project assets](https://jsmastery.com/video-kit/f94dd75a-4d9c-4c7c-af39-6e4668389421).
