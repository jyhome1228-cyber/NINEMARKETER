# P30-01 — Beta deployment
Status: deployment preparation only. No production hosting account or Firebase credentials have been verified.

## Runtime
Use a Node.js 22-compatible Next.js host with server routes; static GitHub Pages cannot run the admin or Firebase server endpoints. No hosting provider is selected. From repository root, install dependencies with npm install, build with npm run build, and start with npm run start. The service requires HTTPS in production for clipboard and secure browser APIs.

## Environment
Copy .env.example to apps/web/.env.local for local use. Configure the five NEXT_PUBLIC_FIREBASE_* values at build time for the intended Firebase project. Set FIREBASE_SERVICE_ACCOUNT_JSON only in server secret storage, or use application default credentials with the appropriate IAM permissions. Never expose credentials to the browser. Set AI_EXTERNAL_ENABLED=false; no OpenAI key is necessary for the basic production path.

## Release gates
- CI regression, SVG Chromium and responsive smoke tests pass.
- Review dependency audit and remediate relevant high/critical production vulnerabilities.
- Select staging Firebase project explicitly, deploy firestore and storage rules, configure Auth and HTTPS origin/CORS, verify account isolation and upload/download.
- Assign administrator custom claims out of band; verify ordinary members receive 403 and unauthenticated requests receive 401.
- Verify server usage/error metrics and beta settings. Default web registration is closed; direct Firebase signup is not blocked by the UI setting.
- Review privacy/terms, retention and deletion policy, and administrator access.
- Test actual product photos, mobile editor, exports and Figma/Illustrator imports.
- Deploy to staging, verify GET /api/health (process liveness only), verify authenticated cloud paths separately, and select production domain after approval.
- Keep prior known-good release for rollback; do not change Firebase project or rules during rollback without review.

## Evidence
GitHub Actions #73 at 21b84c2097273449ada62d516223f756faf98c6c passed 19 regression tests, typecheck, build, real Chromium SVG fixture checks, 40 viewport/route conditions and local draft save/restore. No authenticated production or design-app tests have been performed.
