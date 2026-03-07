# Azure + GoDaddy CI/CD Runbook

## Objective
1. PRs must pass CI before merge.
2. Deploy only from `main`.
3. Production deploy must require manual approval.
4. Domain should point from GoDaddy to Azure apps.
5. PR auto-review should run with Codex/OpenAI.

## GitHub Setup

## 1. Branch Protection (Repository Settings)
Set protection for `main`:
- Require pull request before merge
- Require status checks to pass:
  - `pr-branch-policy`
  - `frontend-ci`
  - `backend-ci`
- Require at least 1 approving review
- Restrict pushes to `main` (optional but recommended)

## 2. GitHub Environment Approval
Create environment: `production`
- Add `Required reviewers` (you/team lead)
- Add environment variable:
  - `PRODUCTION_URL=https://yourdomain.com`

This makes deploy jobs pause until you approve.

## 3. GitHub Secrets
Add repository secrets:
- `AZURE_BACKEND_WEBAPP_NAME`
- `AZURE_BACKEND_PUBLISH_PROFILE`
- `AZURE_FRONTEND_WEBAPP_NAME`
- `AZURE_FRONTEND_PUBLISH_PROFILE`
- `OPENAI_API_KEY` (for PR auto review)

Optional repository variable:
- `OPENAI_MODEL` (default in workflow is `gpt-4.1-mini`)

## Azure Setup

## 1. Create App Services
- Backend: Azure App Service (Node.js)
- Frontend: Azure App Service (static hosting strategy) or Static Web App

If using App Service for static frontend, configure startup command:
- `pm2 serve /home/site/wwwroot --no-daemon --spa`

## 2. Backend App Settings
In Azure backend app configuration, set:
- `PORT=5000`
- `DATABASE_URL=...`
- `WHATSAPP_NUMBER=...`
- `FRONTEND_URL=https://yourdomain.com`

## 3. Publish Profiles
Download publish profiles for both apps and store in GitHub secrets:
- backend profile -> `AZURE_BACKEND_PUBLISH_PROFILE`
- frontend profile -> `AZURE_FRONTEND_PUBLISH_PROFILE`

## GoDaddy Domain Connection

## 1. Frontend DNS (root domain)
- Use Azure-provided A record target IP or CNAME target.
- Add record in GoDaddy:
  - `@` -> A -> `<azure-ip>` (if root mapping via A record)
  - `www` -> CNAME -> `<your-frontend-app>.azurewebsites.net`

## 2. Backend DNS (subdomain)
- Add CNAME:
  - `api` -> `<your-backend-app>.azurewebsites.net`

## 3. Verify and Bind in Azure
- Add custom domains in both Azure apps.
- Validate ownership using DNS records.
- Enable HTTPS certificate binding in Azure.

## CI/CD Workflow Summary
- `.github/workflows/ci-pr.yml`
  - PR checks + feature branch naming enforcement
- `.github/workflows/pr-auto-review.yml`
  - Automatic Codex/OpenAI review comment on PRs
- `.github/workflows/deploy-azure.yml`
  - Deploy on `main` with `production` manual approval gate

## Team Workflow Rule
1. Create branch from latest `main`:
   - `feature/<short-name>`
2. Open PR to `main`.
3. Wait for CI + auto review comment.
4. Merge PR.
5. Deploy workflow triggers and waits for your approval in `production` environment.
