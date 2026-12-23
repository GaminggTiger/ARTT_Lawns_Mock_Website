# Troubleshooting

## Admin key is not accepted

- Use `artt-lawns/.env.local`; the outer repository copy is not loaded by the app.
- Confirm `ADMIN_QUOTE_TOKEN` has at least 32 characters and no accidental surrounding whitespace.
- Restart the server after editing environment variables.
- Enter the same configured key at `/admin`.
- If login attempts are throttled, wait for the one-minute window to reset.
- If changing the file has no effect, check whether the host or shell already supplies the variable.

Do not paste the key into issue reports or commit it.

## Quote requests are unavailable

A missing/short admin key disables submission with 503. A database error also returns 503, using a save-failure message. Verify configuration, run `npm run db:setup`, and check disk permissions and space.

403 means the request origin did not match the app URL. Use the same hostname, protocol and port for the page and API. Reverse-proxy deployments must preserve the intended public origin as described in [deployment](deployment.md).

400 means fields or consent failed validation; see [API reference](api.md).

## No enquiries appear

Check search and status filters, then click **Refresh**. Verify that the setup/seed command and app process use the same working directory and `LEADS_DATABASE_PATH`. Relative paths depend on the working directory.

The database is not committed to Git, so another checkout/machine does not receive existing records. Run `npm run db:seed` for fictional examples if appropriate.

## SQLite is unavailable or reports an experimental warning

Check `node --version`. The project requires Node 24.14 or later. Node 24 may emit an experimental SQLite warning even when operations succeed. The warning alone does not indicate a failed query.

For permission errors, use a writable persistent local directory outside `public`. For lock errors, check other tools/processes holding write transactions. Do not delete the database or its WAL files to clear a lock.

## Legacy migration fails

The import is transactional; errors leave no partial batch. Preserve the original JSON files, inspect missing or invalid fields locally, correct the source and rerun `npm run db:setup`. The migration marker prevents re-import after successful initialization, including an initialization with no source files.

Do not share real customer JSON in a public issue. See [database](database.md).

## Module not found after an edit

Confirm the file exists under `src` and matches the import's spelling/case. The `@/*` alias maps to `src/*`.

Stop the development server, then restart from the app folder:

```powershell
npm run dev
```

If the issue persists, run `npm run build` with the dev server stopped to obtain a fresh compiler error. Restore missing dependencies with `npm ci` if necessary. Preserve local data and environment files.

## Cannot find package.json / command not found

Run commands from `artt-lawns`. Install Node/npm if unavailable, then reopen the terminal. Use the commands in [setup](setup.md).

## Browser shows old branding or markup

Refresh or reopen the tab; favicons can be cached independently. Check that the browser points to the current server/port and that you edited the live template, not the unused `AboutTemplate.tsx`.

## Carousel does not move

The current interval is one second. Manual Before/After clicks pause it. Reduced-motion settings suppress default autoplay; explicitly selecting Play resumes it. See `JobCarousel.tsx` for timing and controls.

## Test server fails

Run `npm run build` before `node scripts/test-quotes.mjs`. The test starts a production instance on a random local port; retry if that port is occupied. Check firewall/sandbox restrictions and use the required Node version.

## Reporting a problem

Include the command, Node version, route, status/error message and steps to reproduce. Omit environment values, cookies, admin credentials and customer records.
