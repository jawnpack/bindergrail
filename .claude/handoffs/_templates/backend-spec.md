---
id: YYYY-MM-DD-<topic>.backend-spec
kind: backend-spec
status: ready
from: backend-developer
to: main-session
created: YYYY-MM-DD
inputs: []
---

# Backend spec: <topic>

**Goal:**
**Data model:** tables, columns, RLS policy per operation, indexes
**Migration file:** `supabase/migrations/<timestamp>_<name>.sql` (WRITTEN, NOT APPLIED)
**Types updated:** `packages/database/src/types.ts` yes/no
**Routes / actions:** method, path, auth, input validation, errors
**Security review:** RLS, service role use, secrets, abuse cases
**For Jonathan to run (exact steps):**
1. Open Supabase dashboard, SQL editor.
2. Paste the migration. Run.
3. Expected result: ...
**Verification:** commands + results; what only prod can prove.
