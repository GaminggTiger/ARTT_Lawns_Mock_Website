# Project documentation

These guides describe the current checked-in implementation. Example customer records and access keys in documentation are illustrative.

See the [AI assistance disclosure](../../README.md#ai-assistance-disclosure) for how AI contributed to development, content and documentation.

| Guide | Contents |
| --- | --- |
| [Setup](setup.md) | Requirements, installation, environment variables and first run |
| [Development](development.md) | File editing map, commands, content updates and contribution workflow |
| [Architecture](architecture.md) | Application structure, routes and data flow |
| [API reference](api.md) | Submission, authentication, retrieval and update contracts |
| [Database](database.md) | Schema, initialization, legacy import, demo data, backup and restore |
| [Admin guide](admin.md) | Sign-in, filtering, follow-ups, statuses and private notes |
| [Testing](testing.md) | Build checks, automated scripts and manual acceptance checks |
| [Deployment](deployment.md) | Runtime requirements, persistent storage and release operations |
| [Troubleshooting](troubleshooting.md) | Environment, sign-in, import, database and build problems |

## Current scope

The homepage combines the business introduction, services overview, project gallery and quote form. Services has a separate detailed page. About redirects to the homepage introduction. Contact remains unfinished.

The admin area manages enquiries; it is not a content editor, pricing engine, booking system or email service. Local SQLite and shared-key authentication are intended for the current prototype. See [deployment](deployment.md) for what must be addressed before broader production use.

Keep these guides synchronized when changing npm scripts, environment variables, API payloads, database fields, page routes or the admin workflow.
