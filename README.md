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

- Node.js 22 (the project is developed on v22)
- npm (or pnpm / yarn, use the one that matches the lockfile)
- Docker 24+ and Docker Compose v2 (for container workflows)

## Getting started

```bash
git clone https://github.com/ZalevskiPavel/usarb-website-frontend.git
cd usarb-website-frontend
npm install
npm run dev
```

The app is available at http://localhost:3000. The root URL redirects to `/ro` or `/en` depending on the routing config.

Production build without Docker:

```bash
npm run build
npm run start
```

## Project structure

```text
src/
  app/
    api/health/route.ts        # health check endpoint (used by the Kubernetes readiness probe)
    globals.css                # Tailwind and global styles
    [locale]/                  # all localized pages (ro, en)
      layout.tsx               # root layout: html, header, footer, providers
      page.tsx                 # home page
      about/                   # about page
      contacts/                # contacts page
      faculties/
        page.tsx               # faculties overview
        [faculty]/page.tsx     # single faculty page (unknown slug returns 404)
      news/
        page.tsx               # news list
        [slug]/page.tsx        # single news article (MDX)
        not-found.tsx
        opengraph-image.tsx    # Open Graph images for the list and for articles
      research/                # research section
      studies/                 # studies section
  blog/content/                # news articles written in MDX
  components/
    ui/                        # shadcn/ui primitives (accordion, button, card, ...)
    layout/header/             # header, top bar, locale switcher, burger menu, dropdown panel
    layout/footer/             # footer and copyright
    faculties/                 # faculty-specific components and selector
    DocLayout.tsx              # documentation-style page layout with sticky table of contents
    TableOfContents.tsx        # desktop table of contents
    MobileTableOfContents.tsx  # mobile table of contents
    ...                        # shared sections: Hero, Partners, Gallery, Stats, BlogCard, etc.
  config/                      # static site data: contacts, links, partners, gallery, header/nav
  hooks/header/                # header behaviour hooks (dropdown state, element width, nav shift)
  i18n/                        # next-intl: routing, navigation helpers, request config
  lib/                         # helpers: authors, faculties list, MDX source, utils
  mdx-components.ts            # MDX component mapping
  proxy.ts                     # Next.js 16 proxy (replaces middleware), handles locale routing
messages/
  ro.json                      # Romanian translations
  en.json                      # English translations
```

## Localization

- Supported locales: `ro`, `en`.
- Translations live in `messages/ro.json` and `messages/en.json`. Both files must contain the same keys.
- In server components use `getTranslations` from `next-intl/server`, in client components use `useTranslations`.
- Async server components cannot use hooks, so always use `getTranslations` there.
- Faculty pages read their content from `Faculties.<slug>` in the message files. To add a faculty:
  1. Add its slug to `FACULTIES` in `src/lib/faculties.ts`.
  2. Add a `Faculties.<slug>` block to **both** message files.
- News articles in `src/blog/content/*.mdx` are rendered through `src/lib/source.ts` and `src/mdx-components.ts`.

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

To use a prebuilt image instead of building locally, replace `build:` with `image: ghcr.io/zalevskipavel/usarb-website-frontend:<tag>` in the compose file and run:

```bash
docker compose pull
docker compose up -d
```

## Release and CI/CD

The "Build and release" GitHub Actions workflow runs on every pushed tag matching `v*.*.*`. It:

1. Builds the Docker image with Buildx (using the GitHub Actions cache).
2. Pushes it to `ghcr.io/<owner>/<repo>` with these tags:
   - the semantic version, e.g. `1.2.3` (the `v` prefix is removed)
   - the commit SHA
3. Creates a GitHub Release with auto-generated release notes.

To publish a release:

```bash
git tag v1.2.3
git push origin v1.2.3
```

Notes:

- `latest` is not produced by the workflow as written. If you deploy `:latest`, add `type=raw,value=latest` to the `tags:` list of the `docker/metadata-action` step, or deploy a specific version tag.
- `NEXT_PUBLIC_*` variables are baked into the bundle at build time. Pass them through the commented `build-args` block in the workflow and declare them as `ARG` in the Dockerfile.

## Deploying to Kubernetes

The manifest defines a `Deployment` (1 replica, port 3000, readiness probe on `/api/health`) and a `Service` exposing it on port 80.

```bash
kubectl apply -f k8s/frontend.yaml
kubectl rollout status deployment/frontend
kubectl get pods -l app=frontend
```

Before applying, check the following:

- **Image name must be lowercase**: `ghcr.io/zalevskipavel/usarb-website-frontend:<tag>`. Docker rejects uppercase letters in repository names.
- **Field name**: it must be `imagePullPolicy: Always`, not `PullPolicy`. Kubernetes rejects the unknown field.
- **Private images**: create a pull secret and uncomment `imagePullSecrets` in the manifest:
  ```bash
  kubectl create secret docker-registry ghcr \
    --docker-server=ghcr.io \
    --docker-username=<github-username> \
    --docker-password=<token-with-read:packages>
  ```
- **Health endpoint**: the readiness probe calls `/api/health`, implemented in `src/app/api/health/route.ts`.
- `HOSTNAME=0.0.0.0` is required so the standalone Next.js server listens on all interfaces inside the container.

Roll out a new release:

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

- **`MISSING_MESSAGE` error**: a translation key is used in code but missing from `messages/<locale>.json`. Add it to both locales.
- **404 on a faculty page**: the slug is not listed in `FACULTIES` (`src/lib/faculties.ts`).
- **"Invalid hook call" in a page**: the component is `async`. Use `getTranslations` instead of `useTranslations`.
- **Sticky sidebar not moving**: an ancestor has `overflow: hidden` or `auto`. Use `overflow-x: clip` instead.
- **Container starts but is unreachable**: make sure `HOSTNAME=0.0.0.0` is set and the port is published (`-p 3000:3000`).
