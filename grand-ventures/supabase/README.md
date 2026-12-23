# Supabase reviews

## Setup

1. Apply the migration in `migrations/20261222000000_create_reviews.sql` to
   the Supabase project.
2. Set `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` in the server-side
   environment. Use `.env.example` as a variable-name reference. Do not expose
   the service-role key with a `NEXT_PUBLIC_` prefix or commit its value.
3. Restart or redeploy the application after setting the variables.

Without both variables, review reads return an empty list marked unavailable
and submissions show a temporary-unavailable message.

## Moderation

In the private Supabase dashboard, open **Table Editor → reviews** and filter
by `status = pending`. Review each submission, then change its status to
`approved` to publish it or `rejected` to keep it private. Only approved
reviews are returned by the public API. The public website has no status
update endpoint, and row-level security denies public reads and updates.
