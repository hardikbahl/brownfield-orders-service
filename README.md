# Brownfield Orders Service (Starting Input)

Sanitized brownfield service repository with an outdated GitHub Actions workflow:
- Triggers only on `push` to `main` (missing `pull_request` validation gates).
- Uses `npm install` without lockfile-keyed caching or `npm ci`.
- Executes tests against `dist/` without enforcing a clean rebuild or least-privilege `permissions`.
