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

**UI:**

1. Open [Actions → Docker Build and Push](https://github.com/Maaz-Ahmed-Shaikh/acquisitions/actions/workflows/docker-build-and-push.yml)
2. Choose **Run workflow**
3. Select branch **`cursor/github-actions-ci-77b2`** (or `main` after merge), then **Run workflow**

If the workflow is not listed in the Actions sidebar yet (only on a non-default branch), use the CLI:

```bash
gh workflow run docker-build-and-push.yml --repo Maaz-Ahmed-Shaikh/acquisitions --ref cursor/github-actions-ci-77b2
```
