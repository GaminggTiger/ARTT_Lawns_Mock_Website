# ARTT Lawns application

A Next.js App Router application for ARTT Lawns and Garden Maintenance, built as a mock website with the business owner's permission.

## Features

- Responsive homepage with a short business introduction, services overview and before-and-after gallery.
- Services page and a homepage quote request form.
- SQLite lead storage, including status tracking and private admin notes.
- Admin sign-in, search, status filters and contact links.
- Business-logo favicon and redirects for the previous page addresses.

The Contact page remains a placeholder. Quote requests do not send email, calculate prices, take payments or confirm bookings.

## Local setup

Requires Node.js **24.14 or later** and npm. Run from this directory:

```powershell
npm ci
Copy-Item .env.example .env.local
```

On an existing checkout, preserve your current `.env.local` instead of copying over it. Set `ADMIN_QUOTE_TOKEN` to a private random key of at least 32 characters.

```powershell
npm run db:setup
npm run dev
```

Visit http://localhost:3000 and sign in at http://localhost:3000/admin using the configured key. See [setup](docs/setup.md) for environment variables and storage paths.

## Commands

| Command | Purpose |
| --- | --- |
| `npm ci` | Install the dependency versions in the lockfile |
| `npm run dev` | Start development with live reload |
| `npm run build` | Compile the production app and check TypeScript |
| `npm start` | Serve a completed production build |
| `npm run lint` | Run the configured ESLint checks |
| `npm run db:setup` | Initialize SQLite and run the legacy import |
| `npm run db:seed` | Add six labelled fictional enquiries without duplicates |
| `node scripts/test-database.mjs` | Test database migration and persistence |
| `node scripts/test-quotes.mjs` | Test quote/admin APIs against a production build |

Run `npm run build` before the API test. There is no `npm test` script.

## Documentation

Start at the [documentation index](docs/README.md). For the most common tasks:

- [Install and configure](docs/setup.md)
- [Edit pages, templates and styling](docs/development.md)
- [Use the admin dashboard](docs/admin.md)
- [Manage and back up the database](docs/database.md)
- [Deploy and operate the app](docs/deployment.md)
- [Fix common problems](docs/troubleshooting.md)

All application npm commands must run from `artt-lawns`, not its parent folder. Never commit real access keys, customer records, database backups, `node_modules` or `.next`.
