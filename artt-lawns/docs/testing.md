# Testing and verification

Run checks from `artt-lawns` with Node.js 24.14 or later. Stop a running development server before producing a test build so both commands do not modify the same `.next` output.

## Automated checks

```powershell
npm run build
node scripts/test-database.mjs
node scripts/test-quotes.mjs
```

| Check | What it covers |
| --- | --- |
| Build | Production compilation, TypeScript checking and route generation |
| Database script | Legacy JSON import, duplicate prevention, reopened-database persistence, source-file preservation and integrity check |
| Quote script | Validation, consent, origin checks, spam field, SQLite storage, Bearer access, cookie sign-in, protected updates, status/notes persistence and logout |

The database script uses a temporary directory. The API script starts a production server on a random port from 3400 through 4399, creates an isolated database and random test credential, then stops its server and removes the temporary directory.

The API script requires an existing successful production build. It does not test the currently running development instance and does not seed the real database.

For lint checks:

```powershell
npm run lint
```

Lint is separate from the build and may report issues not covered by TypeScript. There is no `npm test`, browser automation suite or CI workflow configured.

## Manual acceptance checks

- Open the homepage, Services, Contact and Search routes. Confirm `/about` lands at the homepage introduction.
- Check navigation, mobile menu and form layout at phone and desktop widths.
- Use Before, After, Play and Pause on each gallery. Confirm reduced-motion preferences disable default autoplay.
- Submit a clearly labelled test enquiry and verify the success message. Remember this creates a real database record.
- Sign in at `/admin`, refresh, search for the test enquiry and change its status/notes.
- Reload the dashboard to check persistence, then sign out.
- Confirm keyboard focus, labels and error/success announcements are usable.
- Confirm the logo favicon appears after refreshing or reopening the browser tab.

Avoid real personal information in tests. The manual flow is not a substitute for configuring production storage, authentication and backups.

## Troubleshooting test failures

If the API server fails to start, rebuild, check the Node version and retry in case of a port collision. Firewall or sandbox restrictions may block localhost test connections. Do not repoint automated test storage to the production database.

See [troubleshooting](troubleshooting.md).
