# GitHub Actions workflows

| Workflow              | File                        | When it runs                                     |
| --------------------- | --------------------------- | ------------------------------------------------ |
| Lint and Format       | `lint-and-format.yml`       | Push / PR → `main`, `staging`                    |
| Tests                 | `tests.yml`                 | Push / PR → `main`, `staging`                    |
| Docker Build and Push | `docker-build-and-push.yml` | Push → `main`, or **manual** `workflow_dispatch` |

## Why Docker is missing from PR checks

`docker-build-and-push.yml` does **not** use `pull_request`. It only builds and pushes images on merge to `main` (or when someone runs it manually). That is intentional so PR CI does not push multi-arch images to Docker Hub.

On a PR you should only see **ESLint & Prettier** and **Jest**. The Docker workflow will not appear in the PR Checks tab.

## Run the Docker workflow manually

Prerequisites:

- Repo secrets `DOCKER_USERNAME` and `DOCKER_PASSWORD`
- A `Dockerfile` with a `production` stage (see Docker / Neon Local support on the sibling Docker PR if it is not on `main` yet)

**UI (after the workflow file exists on the default branch):**

1. Open [Actions → Docker Build and Push](https://github.com/Maaz-Ahmed-Shaikh/acquisitions/actions/workflows/docker-build-and-push.yml)
2. Choose **Run workflow**
3. Select the branch (usually `main`), then **Run workflow**

Until this file is merged to `main`, the Actions “Run workflow” dropdown may not list it from the default branch. Use the CLI against this branch instead:

```bash
gh workflow run docker-build-and-push.yml --repo Maaz-Ahmed-Shaikh/acquisitions --ref cursor/github-actions-ci-77b2
```

After merge, use `--ref main` (or pick `main` in the UI).
