# AI Workspace

A build pipeline that assembles Markdown-based behavioral guidelines into installable steering packages for AI coding assistants.

Write your AI instructions once in `brain/` — the pipeline distributes them automatically to every AI assistant you use.

---

## Supported AI Assistants

| Assistant | How it receives the instructions |
|---|---|
| **Kiro** | `~/.kiro/steering/` |
| **Antigravity** | `~/.agents/brain/` |
| **GitHub Copilot** (VS Code) | `.github/copilot-instructions.md` in the open workspace |
| **Cursor** | `.github/copilot-instructions.md` in the open workspace |
| **WindSurf** | `.github/copilot-instructions.md` in the open workspace |

---

## Method 1 — One Double-Click Install (Recommended)

This is the easiest way. One file does everything automatically:
- Checks Node.js is installed
- Builds all packages
- Detects which AI assistants are on your machine
- Creates a backup of existing configurations
- Installs to every detected assistant
- Saves a log file

### Windows

> Double-click `install\setup.bat`

Or from a terminal:

```bat
cd path\to\ai-workspace
install\setup.bat
```

### Linux / macOS

```bash
cd path/to/ai-workspace
bash install/setup.sh
```

That's it. The script detects everything automatically and reports what it installed.

---

## Method 2 — Manual Step by Step

Use this if you want full control, or if you only want to install for one specific tool.

### Requirements

- [Node.js](https://nodejs.org) version 18 or higher
- [Git](https://git-scm.com)

### Step 1 — Clone

```bash
git clone https://github.com/shireff/ai-workspace.git
cd ai-workspace
```

### Step 2 — Build

```bash
npm run all
```

This generates everything in `dist/` and writes `.github/copilot-instructions.md`.

### Step 3 — Install per assistant

#### Kiro

**Windows:**
```bat
install\install-kiro.bat
```

**Linux / macOS:**
```bash
bash install/install-kiro.sh
```

Copies `brain/` → `~/.kiro/steering/`

Kiro reads every `.md` file in that folder as a steering rule — applied automatically to every session.

---

#### Antigravity

**Windows:**
```bat
install\install-antigravity.bat
```

**Linux / macOS:**
```bash
bash install/install-antigravity.sh
```

Copies `brain/` → `~/.agents/brain/`

---

#### GitHub Copilot (VS Code) / Cursor / WindSurf

No extra install step needed.

After `npm run all`, the file `.github/copilot-instructions.md` is written directly inside this repository. VS Code, Cursor, and WindSurf read it automatically when you open this folder.

**To verify it is working:**
1. Open VS Code (or Cursor or WindSurf) in this folder
2. Press `Ctrl+Shift+P` → **Reload Window**
3. Open Copilot Chat (`Ctrl+Shift+I`)
4. Ask: `What is your identity and primary stack?`

Expected answer: *React 19, Next.js 15, TypeScript, TanStack Query, Zustand, React Hook Form, Zod, Tailwind CSS*

If you get a generic answer, press `Ctrl+Shift+P` → **Reload Window** and try again.

---

## Updating

To pull the latest brain files and reinstall to all tools:

**Windows:**
```bat
install\update.bat
```

**Linux / macOS:**
```bash
bash install/update.sh
```

This runs `git pull` then syncs all detected targets.

---

## Build Scripts

| Command | Description |
|---|---|
| `npm run all` | Full build — clean + all packages |
| `npm run clean` | Remove `dist/` |
| `npm run brain` | Merge brain files → `dist/brain.md` |
| `npm run manifest` | Generate `dist/manifest.json` |
| `npm run kiro` | Build Kiro package → `dist/kiro/` |
| `npm run antigravity` | Build Antigravity package → `dist/antigravity/` |
| `npm run copilot` | Build Copilot package → `.github/` + `dist/copilot/` |
| `npm run installers` | Copy install scripts → `dist/install/` |
| `npm run release` | Same as `all` with step-by-step logging |
| `npm test` | Validate build output (31 tests) |

---

## Adding Brain Content

### Add a file to an existing section

```bash
echo "# My Rule" > brain/frontend/my-rule.md
npm run all
```

All assistants update on the next install.

### Add a new section

1. Create the folder and files:
   ```
   brain/testing/vitest.md
   ```

2. Register in `generators/config.cjs`:
   ```js
   const sections = ["core", "frontend", "backend", "json", "review", "thinking", "testing"];
   ```

3. Build and reinstall:
   ```bash
   npm run all
   install\setup.bat     # Windows
   bash install/setup.sh # Linux / macOS
   ```

---

## Folder Structure

```
├── brain/          ← Source of truth (26 Markdown files)
│   ├── core/       ← identity, mission, quality, workflow
│   ├── frontend/   ← React, Next.js, TypeScript, Zod, TanStack Query...
│   ├── backend/    ← Server Actions, API design, environment variables
│   ├── json/       ← JSON, OpenAPI, schemas
│   ├── review/     ← architecture, refactoring, code review
│   └── thinking/   ← planning, reasoning, ponytail
├── generators/     ← Build pipeline (Node.js)
├── install/        ← Deployment scripts (.bat + .sh)
│   ├── setup.bat   ← ONE-CLICK INSTALLER for Windows
│   └── setup.sh    ← ONE-CLICK INSTALLER for Linux/macOS
├── tests/          ← Build validation (31 tests)
├── .github/        ← Generated: copilot-instructions.md
└── dist/           ← Generated output (rebuilt by npm run all)
```

---

## Further Reading

- [ARCHITECTURE.md](../ARCHITECTURE.md) — System diagrams and data flow
- [CONTRIBUTING.md](CONTRIBUTING.md) — How to contribute and add sections
- [PROJECT_KNOWLEDGE.md](../PROJECT_KNOWLEDGE.md) — Deep technical reference
