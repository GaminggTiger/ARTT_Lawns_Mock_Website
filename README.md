# ARTT Lawns and Garden Maintenance

A mock business website created with the owner's permission. The active application lives in [artt-lawns](artt-lawns/README.md).

It uses Next.js, React and TypeScript for the public website and admin dashboard, with SQLite for quote enquiries.

## Start here

Install Node.js 24.14 or later, then run these commands from the repository root:

```powershell
cd artt-lawns
npm ci
Copy-Item .env.example .env.local
```

Copy the environment example only on first setup: do not overwrite an existing `.env.local`. Set a private random `ADMIN_QUOTE_TOKEN` of at least 32 characters in that file, then run:

```powershell
npm run db:setup
npm run dev
```

Open http://localhost:3000. The admin dashboard is at http://localhost:3000/admin.

## Documentation

See the [documentation index](artt-lawns/docs/README.md) for setup, editing, architecture, APIs, database operations, admin instructions, testing, deployment and troubleshooting.

The repository-root `.env.local` is not the application's environment file. Use `artt-lawns/.env.local`.

This is a working prototype. The Contact page still needs business details, and production hosting needs persistent storage and the operational work described in the deployment guide. No license for redistribution of the business branding or photographs is specified.

## AI assistance disclosure

This project was developed with assistance from OpenAI's Codex. AI assistance included the migration to Next.js and TypeScript, page layouts and styling, draft website copy, quote and admin functionality, database setup, test scripts and project documentation.

The project developer directed the work and remains responsible for reviewing, testing and maintaining the resulting code and content. Passing automated checks does not establish that the application is ready for production.

The business logo and project photographs were supplied as existing assets. AI-assisted text and fictional demo enquiries are not verified business facts or customer testimonials. Business details should be confirmed with the owner before publication.

This disclosure concerns the development process. The current website does not integrate an AI service to process customer enquiries or generate quotes.
