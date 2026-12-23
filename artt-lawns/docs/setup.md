# Installation and configuration

## Requirements

- Node.js 24.14 or later, as specified in `package.json`.
- npm and a terminal such as PowerShell.
- A writable local disk for SQLite.

The database uses Node's built-in `node:sqlite`. On the project's Node 24 runtime it prints an experimental-feature warning. There is no separate database server or SQLite npm package to install.

## First installation

From the repository root:

```powershell
cd artt-lawns
npm ci
Copy-Item .env.example .env.local
```

Do not run the copy command if you already have a configured `.env.local`. Open the application copy and set a random private admin key of at least 32 characters. Generate it using a password manager; no actual key belongs in documentation or source control.

```dotenv
ADMIN_QUOTE_TOKEN=replace-with-your-private-random-key
LEADS_DATABASE_PATH=
QUOTE_STORAGE_DIR=
```

The value above is a placeholder. Do not use it as a real credential.

## Environment variables

| Variable | Required | Meaning |
| --- | --- | --- |
| `ADMIN_QUOTE_TOKEN` | Yes for sign-in and quote submissions | Shared admin access key, minimum 32 characters |
| `LEADS_DATABASE_PATH` | No | SQLite file; defaults to `data/leads.sqlite` under the app working directory |
| `QUOTE_STORAGE_DIR` | No | Legacy JSON import directory; defaults to `data/quotes` |

Keep these server-only. Do not add `NEXT_PUBLIC_` to their names. Blank optional values use the defaults. Absolute storage paths are easiest to understand when deploying.

Next.js reads `artt-lawns/.env.local`. A file in the repository's outer folder is not loaded when running the app normally. Existing shell environment variables can also affect configuration. Restart the server after changing values.

## Initialize and start

```powershell
npm run db:setup
npm run dev
```

Open http://localhost:3000. Next.js may select another port if 3000 is occupied; use the address printed in the terminal.

The setup command creates the schema, imports any eligible legacy records and prints a count without customer details. The app also initializes on its first database read/write.

## Optional demo data

```powershell
npm run db:seed
```

This inserts six fictional enquiries into the configured database. They are marked `[DEMO]` and cover all statuses. Rerunning does not duplicate records or replace admin edits. Use this only where you want demo leads.

Sign in at `/admin` and click **Refresh**. The key is the same value you configured in `.env.local`.

## Production build locally

```powershell
npm run build
npm start
```

Use a separate terminal/server instance carefully; development and production commands share build output. Stop development before validating a production release. See [testing](testing.md) and [deployment](deployment.md).
