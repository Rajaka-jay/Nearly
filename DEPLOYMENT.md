# Deploy Nearly

GitHub Pages remains the host. The root static application and Next.js static export share the exact case-sensitive `/Nearly/` path. Server logic lives in Supabase; do not introduce Next API routes/server actions into this static build.

## Workflow

`.github/workflows/pages.yml` installs Node 22 dependencies, runs root syntax/tests, Grove type checks and world/season tests, builds the Next export, copies root HTML/JS/CSS and assets plus `grove-app/out` to a combined Pages artifact, and deploys it. Set repository Pages source to **GitHub Actions**. The checked-in `grove/` export supports branch hosting too; regenerate it after Grove changes, never edit hashed chunks by hand.

For manual packaging after a successful build:

```sh
rm -rf grove
cp -r grove-app/out grove
```

Production: https://rajaka-jay.github.io/Nearly/

Auth Site URL and redirect allow list must use that URL. Use your own account through the existing sign-up/invite flow; no credentials are bundled in examples.

Each workflow attempt uses a unique artifact name and waits for its exact upload ID to appear in the artifact listing before deploying. This handles metadata propagation delays and prevents duplicate-name failures on reruns. Only Actions read permission is added for that check.

## Configuration

- Root public Supabase URL/publishable key: `config.js`.
- Next public Supabase configuration: `grove-app/lib/supabase.ts`, pointing to the same project. Existing public project settings are preserved; no new frontend secret environment variable is required.
- TURN provider configuration: server-managed secrets of the existing `nearly-call-ice` Edge Function. See VIDEO_CALLS.md. Provider credentials, database passwords and service-role keys never belong in browser source or Pages variables.
- Optional external media continues to obey official embedding, browser autoplay and DRM restrictions.

## Database rollout

Inspect live schema and backups, then apply only the new versioned migrations in `supabase/migrations` through Supabase migrations. Both release migrations are already recorded in the connected project. Do not rerun setup SQL, apply duplicate convenience copies, reset the database or delete existing tables/data. A future CLI push must first reconcile the existing migration history.

The new `chat-media` bucket is private. Existing Grove storage is unchanged. Realtime adds world revision invalidations; permission checks remain in the authenticated RPC and RLS.

## Rollback and release checks

Frontend rollback is a revert commit of this release followed by a Pages rebuild. Additive database tables/columns may remain during a frontend rollback; do not drop them or delete user content. Export/backup before any later destructive migration.

After Actions succeeds, open the production URL, refresh cached assets, check `/Nearly/grove/world/`, and execute the device checklist in TESTING.md. A successful Pages job proves build/artifact publication, not camera/TURN quality or browser graphics performance. Temporary preview routes and fixtures must not ship.
