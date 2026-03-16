# Initial Commit Breakdown

Use the following sequence to create a clean initial history.

## 1) Infra

Includes local runtime infrastructure and top-level runner automation.

```bash
cd /Users/johnrocha/projects/blog
git add infra/docker-compose.yml Makefile .gitignore
git commit -m "chore(infra): add mysql compose and dev make targets"
```

## 2) Backend

Includes Spring Boot app, auth, post CRUD, migrations, and integration tests.

```bash
cd /Users/johnrocha/projects/blog
git add backend
git commit -m "feat(backend): bootstrap api with jwt auth, post crud, and integration tests"
```

## 3) Frontend

Includes React + TypeScript app and blog/auth screens.

```bash
cd /Users/johnrocha/projects/blog
git add frontend
git commit -m "feat(frontend): bootstrap react app with auth and post flows"
```

## 4) Docs

Includes setup documentation and initialization notes.

```bash
cd /Users/johnrocha/projects/blog
git add README.md CopilotInit.md COMMIT_BREAKDOWN.md
git commit -m "docs: document setup, workflow, and project bootstrap"
```

## Optional: Verify Before Pushing

```bash
cd /Users/johnrocha/projects/blog
git --no-pager log --oneline --decorate -n 4
```

