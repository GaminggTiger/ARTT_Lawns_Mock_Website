# API reference

Routes live in `src/app/api`. Responses are JSON and use `Cache-Control: no-store`.

Private routes accept the admin session cookie or `Authorization: Bearer <configured-admin-key>`. Never expose the key in frontend code or a URL. The dashboard uses the HTTP-only cookie.

Mutating routes check `Origin` against the origin of `request.url`; use the same scheme, host and port. This also applies to authenticated server clients using the Bearer key.

## Submit an enquiry

`POST /api/quotes` is public, but submissions are disabled with 503 when the admin key is missing or shorter than 32 characters.

Example JSON:

```json
{
  "name": "Example Customer",
  "email": "customer@example.com",
  "phone": "0400000000",
  "suburb": "Example suburb",
  "service": "Garden maintenance",
  "message": "Please discuss maintenance for two garden beds.",
  "consent": true,
  "website": ""
}
```

| Field | Validation |
| --- | --- |
| name | Trimmed string, 2–100 characters |
| email | Trimmed string, basic email-pattern validation, maximum 254 characters |
| phone | Trimmed string, 6–30 characters; digits, spaces, plus, parentheses, dot and hyphen |
| suburb | Trimmed string, 2–100 characters |
| service | Lawn maintenance, Garden maintenance, or Other / not sure |
| message | Trimmed string, 10–2,000 characters |
| consent | Boolean true |
| website | Hidden spam field; leave blank or omit |

A truthy `website` returns 200 with a generic acknowledgement and does not save a record. Otherwise success returns **201** with `{ "id": "...", "message": "..." }`.

Errors use `{ "error": "..." }`: 400 invalid JSON/fields/consent, 403 wrong origin, 413 oversized request, 503 missing configuration or storage failure. The route rejects a declared content length above 16,000 and a decoded body over 16,000 characters.

Contact consent is required for acceptance but is not separately retained as an audit record in the current schema.

## List enquiries

`GET /api/quotes` requires authorization.

Success: 200, `{ "quotes": [ ... ] }`, ordered newest first. Each lead includes `id`, `createdAt`, `name`, `email`, `phone`, `suburb`, `service`, `message`, `status`, `notes` and `updatedAt`. Dates are ISO strings.

Errors: 401 unauthorized; 503 storage failure. This endpoint returns all records; there are no pagination or filter parameters.

## Admin session

| Method | Route | Request | Response |
| --- | --- | --- | --- |
| GET | `/api/admin/session` | Cookie or Bearer key | 200 authenticated true, or 401 authenticated false |
| POST | `/api/admin/session` | JSON `{ "key": "<private key>" }`, same-origin | 200 authenticated true plus session cookie |
| DELETE | `/api/admin/session` | Same-origin | 200 authenticated false and expired cookie |

Sign-in errors: 400 malformed/oversized payload, 401 incorrect or unconfigured key, 403 wrong origin, 429 after ten failed attempts in the process's one-minute window. The limit is shared across callers of that server process. The login decoded-body limit is 1,024 characters.

The cookie is `artt_admin`, HTTP-only, SameSite=Strict, Path=/, Max-Age=28,800. Secure is added when the server sees an HTTPS request URL. Logout revocation is process-local.

## Update an enquiry

`PATCH /api/admin/quotes/{id}` requires authorization and same-origin submission.

```json
{
  "status": "Contacted",
  "notes": "Customer prefers an afternoon call."
}
```

Both fields are required. Status must be New, Contacted, Quoted, Completed or Archived. Notes may be empty but must be a string of at most 5,000 characters. IDs must match the current 36-character hexadecimal/hyphen format. The decoded body limit is 12,000 characters.

Success: 200, `{ "quote": { "...": "updated lead fields" } }`.

Errors: 400 invalid ID/body/status/notes, 401 unauthorized, 403 wrong origin, 404 lead not found, 503 save failure. The API updates status, notes and `updatedAt`; it does not change customer details or send a quote email. Concurrent edits use the last successful write; there is no version-conflict check.

## Related references

See [architecture](architecture.md), [database](database.md) and [testing](testing.md).
