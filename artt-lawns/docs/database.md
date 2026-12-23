# Database operations

## Location and initialization

SQLite is opened by `src/lib/leads-database.mjs`, using Node's `DatabaseSync`. The default file is `artt-lawns/data/leads.sqlite` when commands run from the app directory.

An optional `LEADS_DATABASE_PATH` overrides the file. Use an absolute path outside `public` and on persistent disk. Runtime data is not bundled into the application.

```powershell
npm run db:setup
```

This creates directories, tables and indexes, runs the one-time legacy import and prints a lead count. Initialization also happens on the first application database call. The shared connection is opened lazily.

SQLite uses WAL journaling and a five-second busy timeout. The configured database and its parent directory must be writable.

## Schema

The `leads` table is STRICT; its columns are TEXT.

| Column | Constraint/default | Purpose |
| --- | --- | --- |
| id | Primary key | Stable lead identifier; new submissions use UUIDs |
| createdAt | NOT NULL | ISO creation timestamp |
| name | NOT NULL | Customer name |
| email | NOT NULL | Customer email |
| phone | NOT NULL | Customer phone |
| suburb | NOT NULL | Location supplied on the form |
| service | NOT NULL | Requested service |
| message | NOT NULL | Job description |
| status | NOT NULL, default New, CHECK allowed statuses | Enquiry workflow |
| notes | NOT NULL, default empty string | Private admin notes |
| updatedAt | NOT NULL | ISO timestamp of last update |

Allowed statuses are New, Contacted, Quoted, Completed and Archived. Indexes cover creation date and status. A separate STRICT `migrations` table contains a primary-key `name` field.

The API validates fields; the schema itself does not enforce email/phone formatting or form length limits. Contact consent is checked on submission but not stored separately. There are no user accounts, quote amounts, attachments or audit-history tables.

## Legacy JSON import

On initialization, if `migrations` lacks `legacy-json-v1`, the application reads the configured `QUOTE_STORAGE_DIR` or `data/quotes`. Eligible filenames contain hexadecimal characters/hyphens and end in `.json`.

The import preserves IDs and customer fields; missing status/notes/update timestamp receive defaults. Required fields must be strings. Import runs in a transaction, skips duplicate IDs and leaves original files untouched. A failure rolls back the records and marker.

The marker is recorded even if there are no legacy files. Files added afterward are not automatically imported. Do not remove the marker casually: keep a backup and plan any further data import explicitly. There is no general versioned schema-migration framework yet.

## Sample records

```powershell
npm run db:seed
```

Adds six labelled fictional leads with stable IDs and varied statuses. Repeated runs preserve the existing sample records, including admin changes. It operates on the configured database; use a development database for demos.

## Back up

For the simplest offline backup:

1. Stop every app process or tool writing to the database.
2. Copy the database into a private backup directory outside the repository.
3. If `leads.sqlite-wal` and `leads.sqlite-shm` exist, preserve them alongside the main file with matching base names.
4. Record the backup date and application revision.

Do not copy only the main file while an app is running: committed data may still be in the WAL. A SQLite-aware online backup tool is an alternative. No automatic backup script or schedule is provided.

## Restore

1. Stop the application and back up the current database set.
2. Restore the selected backup to a separate private writable directory, preserving companion filenames.
3. Point `LEADS_DATABASE_PATH` at that restored file and restart.
4. Check the expected record count, representative statuses and notes in the admin dashboard.
5. Retain the previous database until recovery is confirmed.

Restoring to a separate location avoids mixing old and new WAL files. Customer data and backups are sensitive; restrict filesystem access. The SQLite file is not encrypted by this application.

## Database changes

Back up before schema changes. The current `CREATE TABLE IF NOT EXISTS` calls do not alter existing tables when definitions change. Implement and test an explicit migration for future schema changes.

See [testing](testing.md) for temporary-database checks and [deployment](deployment.md) for hosting restrictions.
