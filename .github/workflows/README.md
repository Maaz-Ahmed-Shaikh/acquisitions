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
- `Dockerfile` with a `production` stage (present on `cursor/github-actions-ci-77b2`; also `npm start` for the image `CMD`)

**UI visibility (important):** GitHub’s Actions sidebar usually lists a `workflow_dispatch` workflow only after its YAML exists on the **default branch** (`main`). While the file lives only on PR #3 / `cursor/github-actions-ci-77b2`, **Docker Build and Push will not appear** in the Actions UI even though the file is in the branch. That is expected—not a missing secret or bad branch pick.

**After the workflow is on `main`:**

1. Open [Actions → Docker Build and Push](https://github.com/Maaz-Ahmed-Shaikh/acquisitions/actions/workflows/docker-build-and-push.yml)
2. Choose **Run workflow**
3. Select branch (`main`, or another branch that still has the file), then **Run workflow**

**Before merge (CLI only):**

```bash
gh workflow run docker-build-and-push.yml --repo Maaz-Ahmed-Shaikh/acquisitions --ref cursor/github-actions-ci-77b2
```

We are **not** adding a no-op `pull_request` trigger just to register the workflow in the UI.
