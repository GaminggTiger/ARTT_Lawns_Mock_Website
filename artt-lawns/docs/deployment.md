# Deployment and operations

## Supported shape

The current app needs a full Node.js runtime, built-in SQLite support and a persistent writable disk. Use Node.js 24.14 or later and run from the application directory.

A static export cannot support the quote/admin APIs. Ephemeral serverless filesystems and multiple independent app servers cannot safely share the current local database design. Moving to that hosting model requires a shared database and shared session/rate-limit infrastructure.

## Release procedure

1. Review and test the release with the commands in [testing](testing.md).
2. Install locked dependencies with `npm ci`.
3. Set environment variables on the server; never publish the local environment file.
4. Put `LEADS_DATABASE_PATH` on a persistent private disk outside the release directory and `public`.
5. Back up an existing database before applying code/schema changes.
6. Run `npm run db:setup`, then `npm run build` and `npm start`.
7. Run the application under the hosting platform's process manager and expose it through HTTPS.
8. Verify the public pages and, using a labelled test enquiry, submission, admin retrieval and updates.

The setup npm script optionally loads `.env.local`; production environment variables can be supplied directly by the host. Do not run demo seeds against a live customer database.

## Authentication and request handling

Current access is a single shared secret, with eight-hour signed cookies. Cookies are HTTP-only and SameSite=Strict; Secure is set only when `request.url` uses HTTPS.

Mutation origin checks compare the incoming Origin header to `request.url`. Configure a reverse proxy so the server sees the correct external origin/scheme, and verify sign-in, quote submission and cookie attributes through the deployed URL.

Login throttling and logout revocations are process-local. Restarting resets these records, although unexpired signed sessions remain valid unless the admin key changes. There are no staff roles, account recovery, durable audit trails or distributed throttling. Replace these prototype controls with established account/session management before wider production use.

Public quote submissions have field validation and a hidden spam field, but no dedicated rate limiter or CAPTCHA. Add appropriate traffic controls for a public launch.

## Data operations

- Keep database storage separate from application releases so redeployments do not remove enquiries.
- Schedule and test backups using the procedure in [database](database.md).
- Restrict read/write access to customer data and backups.
- Monitor process failures, storage errors and disk space without logging keys or unnecessary customer details.
- Rotate the admin key by updating all instances and restarting them.

No deployment pipeline, monitoring service, backup scheduler or host integration is configured by this repository.

## Business content before launch

Finish the Contact page and confirm service inclusions, service area, contact details and ownership of imagery/branding. Remove unused draft content from any page you expose. Decide and communicate how customer details are retained and used; form consent is currently required but not separately recorded.

This site does not send enquiry notifications or quote emails. Arrange a manual review process or implement a notification service before relying on it for customer follow-up.

## Rollback

Retain the previous release and its configuration. Restore compatible code after stopping the current instance, preserving the persistent database. If a future release changes schema, plan a compatible database restore/migration; reverting code alone may not be sufficient.
