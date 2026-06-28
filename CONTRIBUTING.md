# Contributing

---

## Branching Model

This project uses [Gitflow](https://nvie.com/posts/a-successful-git-branching-model/).

| Branch | Purpose | Merges into |
|---|---|---|
| `main` | Stable releases, always tagged | — |
| `develop` | Integration branch | `main` (via release) |
| `feature/*` | New brain content or generator features | `develop` |
| `bugfix/*` | Bug fixes | `develop` |
| `release/*` | Release preparation | `main` + `develop` |
| `hotfix/*` | Urgent production fixes | `main` + `develop` |

```bash
# Start a feature
git checkout develop
git checkout -b feature/add-testing-section

# Finish and merge
git checkout develop
git merge --no-ff feature/add-testing-section
git branch -d feature/add-testing-section
```

---

## Adding Brain Content

### New file in an existing section

1. Create the `.md` file in the correct `brain/` subfolder:
   ```
   brain/frontend/css-modules.md
   ```

2. Build and verify:
   ```bash
   npm run all
   npm test
   ```

### New section

1. Create the folder and at least one file:
   ```
   brain/testing/vitest.md
   ```

2. Register the section in `generators/config.cjs`:
   ```js
   const sections = [
     "core", "frontend", "backend",
     "json", "review", "thinking",
     "testing",   // ← add here
   ];
   ```

3. Build and verify:
   ```bash
   npm run all
   npm test
   ```

---

## Adding a New AI Target

1. Create `generators/build-{target}.cjs`.
   Follow the pattern from `build-kiro.cjs` — import `config.cjs` and `utils.cjs`.

2. Add to `package.json` scripts:
   ```json
   "mytarget": "node generators/build-mytarget.cjs"
   ```

3. Add `"npm run mytarget"` to the `commands` array in `build-release.cjs`.

4. Add `npm run mytarget` to the `all` script in `package.json`.

5. Create `install/install-{target}.bat` following the pattern from `install-kiro.bat`.

6. Add the new bat file to the `installers` array in `build-installers.cjs`.

7. Add a test assertion in `tests/build.test.cjs`.

---

## Generator Rules

Every generator script must:

- Import `config.cjs` for all paths
- Import `utils.cjs` for all file operations
- Wrap logic in `try/catch` with `process.exit(1)` on failure
- Log the output path and file count on success
- Never use `path.resolve("dist")` or hardcoded section names

---

## Commit Messages

```
type: short description

feat:     new brain section or generator feature
fix:      bug fix
chore:    build scripts, config, tooling
docs:     documentation changes
refactor: code improvement without behavior change
test:     test additions or fixes
```

---

## Before Opening a PR

```bash
npm run all    # full build must succeed
npm test       # all 14 tests must pass
```

Verify:
- No ghost files committed (`cd`, `tree`, `node`, `npm` at repo root)
- `dist/` is not staged (`git status` should show dist/ as untracked or ignored)
- Every new generator follows the config + utils pattern
- Every new brain file is non-empty
