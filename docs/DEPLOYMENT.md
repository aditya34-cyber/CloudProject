# Deployment Guide

## 1. MongoDB Atlas
1. Create a free M0 cluster.
2. Add an IP allow-list entry for `0.0.0.0/0` (or the Render egress IPs).
3. Create a user and copy the SRV connection string.

## 2. API on Render
1. New → Web Service → "Deploy an existing image from a registry".
2. Image: `ghcr.io/<you>/collabflow/api:latest`.
3. Add environment variables from `.env.example`.
4. Health check path: `/healthz`.
5. Copy the **Deploy Hook URL** and store it as `RENDER_DEPLOY_HOOK` in GitHub repo secrets.

## 3. Web on Vercel
1. Import the GitHub repo, set root to `apps/web`.
2. Env var: `NEXT_PUBLIC_API_URL=https://<your-api>.onrender.com/api/v1`.
3. Deploy.

## 4. GitHub Actions
- `CI` runs on every PR.
- `CD` runs on `main`: builds + pushes images to GHCR, then fires the Render deploy hook.

Required secrets:
- `RENDER_DEPLOY_HOOK`

(GHCR login uses the automatically provided `GITHUB_TOKEN`.)
