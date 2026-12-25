# WorkWay Smart storage capacity and privacy plan

## Capacity target

The product target is **50 GB of cloud file storage** for candidate documents, CVs, and company images. This is a planning target, not a claim that 50 GB is currently provisioned.

The connected Supabase organization was checked on 2026-12-25 and is on the **Free** plan. The plan's actual project storage allowance must be checked in Supabase billing before promising or enforcing a 50 GB allocation. No paid plan upgrade is performed by this repository or its migrations.

## Storage buckets

| Bucket | Visibility | Purpose | Per-file limit |
|---|---|---|---:|
| `cvs` | Private | Candidate CVs and application CV copies | 20 MiB |
| `user-documents` | Private | Certificates and candidate supporting documents/images | 10 MiB |
| `company-assets` | Public | Employer logos and company marketing images only | 5 MiB |

Never store CVs, identity documents, visa documents, or candidate attachments in `company-assets`.

## Access rules

- Private CV and document paths start with the authenticated user's UUID.
- Candidates can read, replace, and delete only their own private documents.
- Employers can read a copied application CV only when the matching application belongs to one of their own jobs.
- Employer media uploads and mutations require an employer profile and a path beginning with that employer's UUID.
- Company public profile data is projected into a separate narrow table. Candidate profile fields and CV paths are not included in that public table.
- Public employer profile reads use an invoker RPC and row-level security.

## Production readiness still required

Before enabling a 50 GB service promise:
1. Confirm the paid storage allowance and project plan in Supabase billing.
2. Add an aggregate storage-usage dashboard and alert thresholds.
3. Add server-side upload validation and malware scanning/quarantine for untrusted files.
4. Add retention/deletion workflows and test account deletion against every bucket.
5. Load-test uploads, signed downloads, and concurrent applications.

The database bucket limits above are per-file limits. They do **not** increase the subscription's total storage quota.
