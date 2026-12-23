# Application architecture

## Stack

The application uses Next.js App Router, React, TypeScript, CSS and Node's SQLite module. Exact dependency versions are declared in `package.json` and locked in `package-lock.json`.

There is one Next.js application: it serves both pages and backend route handlers. The database is a local SQLite file.

## Directory map

```text
artt-lawns/
  src/
    app/                  Next.js routes, metadata, global CSS and icon
      api/                Backend endpoints
      admin/              Admin dashboard entry and old-route redirect
    templates/            Shared document, homepage and Services markup
    components/           Interactive UI and shared navigation/footer
    lib/                  Server authentication and lead storage
  public/images/          Business logo and original project photographs
  scripts/                Database setup, seeds and automated checks
  docs/                   Project documentation
  data/                   Local runtime data, ignored by Git
```

## Pages and redirects

| Route | Behavior |
| --- | --- |
| `/` | Homepage rendered through `HomeTemplate` |
| `/services` | Service descriptions rendered through `ServicesTemplate` |
| `/contact` | Contact placeholder |
| `/search?query=...` | Client-side search of a small static page index |
| `/about` | Permanent redirect to `/#about` |
| `/admin` | Sign-in screen and enquiry dashboard |
| `/admin/quotes` | Redirect to `/admin` |
| `/icon.svg` | Logo-derived favicon |

`next.config.ts` redirects `/index.php` to `/` and the old About, Contact, Services and Search PHP paths to their matching routes. About then redirects to the homepage. The original PHP source is no longer present in the current checkout; earlier revisions are in Git history.

## Rendering

`src/app/layout.tsx` owns global metadata and stylesheet imports. It delegates the HTML document to `SiteTemplate.tsx`, which supplies navigation, the main content container and footer. Route files select the page template.

TSX is the editable HTML-like markup. There is no separate static HTML source file. Server Components render page content; client components handle navigation state, galleries, search, form submission and the dashboard.

`AboutTemplate.tsx` remains an unused draft with editable business placeholders; the live introduction is in `HomeTemplate.tsx`.

## Enquiry flow

```mermaid
flowchart LR
  Visitor[Homepage quote form] --> Submit[POST /api/quotes]
  Submit --> Validate[Validate fields and contact consent]
  Validate --> Store[SQLite leads table]
  Admin[Admin dashboard] --> Session[Admin session endpoint]
  Admin --> Read[GET /api/quotes]
  Read --> Store
  Admin --> Update[PATCH /api/admin/quotes/id]
  Update --> Store
```

`quotes.ts` is the server-only storage interface. `leads-database.mjs` opens SQLite lazily, initializes tables and handles the legacy import. Records have stable IDs; public submission always creates a New lead with blank notes.

The dashboard fetches all leads after authentication and filters them in browser memory. There is no pagination, realtime subscription or full-text database search.

## Authentication boundary

The admin page shell is publicly reachable, but retrieving or updating customer information requires authorization at the API. Sign-in issues a signed eight-hour HTTP-only cookie. The existing Bearer-key API remains supported.

Authentication configuration, limitations and operating instructions are in [admin](admin.md) and [deployment](deployment.md).
