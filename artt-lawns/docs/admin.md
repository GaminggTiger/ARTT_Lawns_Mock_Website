# Admin user guide

## Sign in

Open `/admin` on the running site and enter the `ADMIN_QUOTE_TOKEN` configured by the site operator. There are no separate usernames or individual staff accounts.

On first setup, follow [setup](setup.md). The credential belongs in `artt-lawns/.env.local`, not the outer repository folder.

After successful sign-in, the input is cleared and an HTTP-only cookie keeps the session active for eight hours. Use **Sign out** when finished. The previous `/admin/quotes` address redirects to the dashboard.

## Review enquiries

The dashboard shows newest enquiries first, customer details, requested service and job description. Dates are displayed in the Australia/Sydney timezone.

- Click a count tile to filter by status.
- Search by name, email, phone, suburb, service or job description.
- Click **Refresh** to fetch new records.
- Use the email or phone link to contact the customer through your device's mail/calling application.
- Edit a status or private note, then click **Save changes**.

Search does not include private notes. Changes are not autosaved. Save your edits before refreshing, switching filters or leaving the page.

## Status workflow

| Status | Suggested use |
| --- | --- |
| New | Received and awaiting review |
| Contacted | Customer follow-up has started |
| Quoted | A prospective quote has been provided |
| Completed | The enquiry/work has been completed |
| Archived | No longer active or no longer needed |

All statuses can be selected directly; the system does not enforce a sequence. Archiving retains the record and personal details. There is no delete or bulk-edit action.

Private notes are visible to authorized admins and limited to 5,000 characters. They are not returned to visitors by the submission endpoint.

## Demo enquiries

Run `npm run db:seed` from the app directory to add six fictional samples to the configured database. They are labelled `[DEMO]`, use example.com email addresses and cover all statuses. Do not contact these records.

Rerunning the seed command preserves existing samples and admin edits. There is no built-in demo-removal command.

## What happens after submission

A successful homepage submission stores a lead. It does not send email notifications, generate a monetary quote, book a visit or process payment. Review enquiries and follow up manually.

## Access management

To rotate the shared key, update `ADMIN_QUOTE_TOKEN` and restart every running instance. Existing sessions signed with the old key become invalid.

The current prototype has no roles, password recovery, audit log or per-user access. Login throttling and session logout revocations are stored in process memory and reset on restart. Cookie security and production requirements are described in [deployment](deployment.md).
