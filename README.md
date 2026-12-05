# USARB Website Frontend

Frontend of the Alecu Russo Balti State University website, built with [Next.js](https://nextjs.org) (App Router, Turbopack), [next-intl](https://next-intl.dev) (Romanian and English), Tailwind CSS and shadcn/ui.

## Table of contents

- [Requirements](#requirements)
- [Getting started](#getting-started)
- [Project structure](#project-structure)
- [Localization](#localization)
- [Running with Docker](#running-with-docker)
- [Running with Docker Compose (nginx)](#running-with-docker-compose-nginx)
- [Release and CI/CD](#release-and-cicd)
- [Deploying to Kubernetes](#deploying-to-kubernetes)
- [Environment variables](#environment-variables)
- [Troubleshooting](#troubleshooting)

## Requirements

- Node.js 20 or newer
- npm (or pnpm / yarn, use the one that matches the lockfile)
- Docker 24+ and Docker Compose v2 (for container workflows)

## Getting started

```bash
git clone https://github.com/ZalevskiPavel/usarb-website-frontend.git
cd usarb-website-frontend
npm install
npm run dev
```

The app is available at http://localhost:3000. The default locale redirects to `/ro` or `/en` depending on the routing config.

Production build without Docker:

```bash
npm run build
npm run start
```

## Project structure

```text
src/
  app/
    [locale]/              # all localized pages
      layout.tsx           # root layout (html, header, footer, providers)
      page.tsx             # home page
      faculties/
        [faculty]/page.tsx # faculty pages (slugs are validated, unknown slug returns 404)
  components/              # shared UI (Header, Footer, DocLayout, Breadcrumbs, ...)
  i18n/                    # next-intl routing and request config
  lib/                     # helpers and constants (e.g. list of faculties)
messages/
  ro.json                  # Romanian translations
  en.json                  # English translations
```

## Localization

- Supported locales: `ro`, `en`.
- Translations live in `messages/ro.json` and `messages/en.json`. Both files must contain the same keys.
- In server components use `getTranslations` from `next-intl/server`, in client components use `useTranslations`.
- Faculty pages read their content from `Faculties.<slug>` in the message files. To add a faculty:
  1. Add its slug to `FACULTIES` in `src/lib/faculties.ts`.
  2. Add a `Faculties.<slug>` block to **both** message files.

## Running with Docker

Build and run the image directly:

```bash
docker build -t usarb-frontend .
docker run --rm -p 3000:3000 -e HOSTNAME=0.0.0.0 usarb-frontend
```

Open http://localhost:3000.

Run a published image from GitHub Container Registry:

```bash
docker pull ghcr.io/zalevskipavel/usarb-website-frontend:latest
docker run --rm -p 3000:3000 -e HOSTNAME=0.0.0.0 ghcr.io/zalevskipavel/usarb-website-frontend:latest
```

If the package is private, log in first:

```bash
echo "$GITHUB_PAT" | docker login ghcr.io -u <github-username> --password-stdin
```

The token needs the `read:packages` scope.

## Running with Docker Compose (nginx)

Compose starts the Next.js container and puts nginx in front of it as a reverse proxy.

```bash
# build and start in the background
docker compose up -d --build

# follow logs
docker compose logs -f

# stop and remove containers
docker compose down
```

The site is served through nginx (see the published port in `docker-compose.yml`). The Next.js container itself listens on port 3000 inside the Docker network.

To pull a prebuilt image instead of building locally, replace `build:` with `image: ghcr.io/zalevskipavel/usarb-website-frontend:<tag>` in the compose file and run `docker compose pull && docker compose up -d`.

## Release and CI/CD

The workflow `.github/workflows/<file>.yml` ("Build and release") runs on every pushed tag matching `v*.*.*`. It:

1. Builds the Docker image with Buildx (with GitHub Actions cache).
2. Pushes it to `ghcr.io/<owner>/<repo>` with these tags:
   - the semantic version, e.g. `1.2.3` (the `v` prefix is removed)
   - the commit SHA
3. Creates a GitHub Release with auto-generated release notes.

To publish a release:

```bash
git tag v1.2.3
git push origin v1.2.3
```

Note: `latest` is not produced by the workflow as written. If you deploy `:latest`, add `type=raw,value=latest` to the `tags:` list of the `docker/metadata-action` step, or deploy a specific version tag.

Build-time variables (any `NEXT_PUBLIC_*` value is baked into the bundle) are passed through the commented `build-args` block in the workflow and must be declared as `ARG` in the Dockerfile.

## Deploying to Kubernetes

The `k8s` manifest defines a `Deployment` (1 replica, port 3000, readiness probe on `/api/health`) and a `Service` exposing it on port 80.

```bash
kubectl apply -f k8s/frontend.yaml
kubectl rollout status deployment/frontend
kubectl get pods -l app=frontend
```

Before applying, check the following:

- **Image name must be lowercase**: `ghcr.io/zalevskipavel/usarb-website-frontend:<tag>`. Docker rejects uppercase letters in repository names.
- **Field name**: it must be `imagePullPolicy: Always`, not `PullPolicy`. Kubernetes rejects the unknown field.
- **Private images**: create a pull secret and uncomment `imagePullSecrets`:
  ```bash
  kubectl create secret docker-registry ghcr \
    --docker-server=ghcr.io \
    --docker-username=<github-username> \
    --docker-password=<token-with-read:packages>
  ```
- **Health endpoint**: the readiness probe requires a route at `src/app/api/health/route.ts`:
  ```ts
  export function GET() {
    return Response.json({ status: "ok" });
  }
  ```
- `HOSTNAME=0.0.0.0` is required so the standalone Next.js server listens on all interfaces inside the container.

Update to a new release:

```bash
kubectl set image deployment/frontend frontend=ghcr.io/zalevskipavel/usarb-website-frontend:1.2.3
```

## Environment variables

| Variable | Where | Description |
| --- | --- | --- |
| `HOSTNAME` | runtime | Set to `0.0.0.0` in containers |
| `PORT` | runtime | Server port, default `3000` |
| `NEXT_PUBLIC_*` | build time | Public values baked into the bundle, pass as Docker build args |

## Troubleshooting

- **`MISSING_MESSAGE` error**: a translation key exists in code but not in `messages/<locale>.json`. Add it to both locales.
- **404 on a faculty page**: the slug is not listed in `FACULTIES` (`src/lib/faculties.ts`).
- **Sticky sidebar not moving**: an ancestor has `overflow: hidden`/`auto`. Use `overflow-x: clip` instead.
- **Container starts but is unreachable**: make sure `HOSTNAME=0.0.0.0` is set and the port is published (`-p 3000:3000`).
